const SHEET_CONFIGS = [
  {
    sheetName: 'support_requests',
    endpoint: '/s/jega/support-requests/batch-upsert',
    idColumn: 'request_id',
  },
  {
    sheetName: 'usage_snapshots',
    endpoint: '/s/jega/usage-snapshots/batch-upsert',
    idColumn: 'snapshot_id',
  },
  {
    sheetName: 'gate_cards',
    endpoint: '/s/jega/gate-cards/batch-upsert',
    idColumn: 'external_id',
  },
];

const SYNC_COLUMNS = {
  status: 'sync_status',
  error: 'sync_error',
  pushedAt: 'pushed_at',
  twentyRecordId: 'twenty_record_id',
};

function syncJegaSheets() {
  SHEET_CONFIGS.forEach(syncJegaSheet_);
}

function syncJegaSheet_(config) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(
    config.sheetName,
  );

  if (!sheet) {
    return;
  }

  ensureSyncColumns_(sheet);

  const table = readTable_(sheet);
  const pendingRows = table.rows.filter((row) => row.sync_status !== 'SYNCED');

  if (pendingRows.length === 0) {
    return;
  }

  const response = postToTwenty_(config.endpoint, pendingRows);
  const resultByExternalId = new Map();

  (response.results || []).forEach((result) => {
    if (result.externalId) {
      resultByExternalId.set(String(result.externalId), result);
    }
  });

  pendingRows.forEach((row) => {
    const externalId = row[config.idColumn] || row.external_id;
    const result = resultByExternalId.get(String(externalId));

    if (!result || result.error) {
      writeSyncResult_(sheet, table.headerMap, row.__rowNumber, {
        status: 'ERROR',
        error: result ? result.error : 'Missing row result from Twenty',
      });
      return;
    }

    writeSyncResult_(sheet, table.headerMap, row.__rowNumber, {
      status: 'SYNCED',
      error: '',
      twentyRecordId: result.twentyRecordId || '',
    });
  });
}

function onJegaSheetEdit(e) {
  const sheet = e && e.range && e.range.getSheet ? e.range.getSheet() : null;

  if (!sheet) {
    return;
  }

  const config = SHEET_CONFIGS.find(
    (candidate) => candidate.sheetName === sheet.getName(),
  );

  if (!config) {
    return;
  }

  syncJegaSheet_(config);
}

function postToTwenty_(endpoint, records) {
  const properties = PropertiesService.getScriptProperties();
  const baseUrl = properties.getProperty('TWENTY_BASE_URL');
  const token = properties.getProperty('JEGA_SYNC_TOKEN');

  if (!baseUrl || !token) {
    throw new Error('Missing TWENTY_BASE_URL or JEGA_SYNC_TOKEN script property');
  }

  const response = UrlFetchApp.fetch(`${baseUrl}${endpoint}`, {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    payload: JSON.stringify({ records }),
    muteHttpExceptions: true,
  });
  const statusCode = response.getResponseCode();
  const text = response.getContentText();
  const payload = text ? JSON.parse(text) : {};

  if (statusCode < 200 || statusCode >= 300) {
    throw new Error(`Twenty sync failed (${statusCode}): ${text}`);
  }

  return payload;
}

function readTable_(sheet) {
  const values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    return { headerMap: new Map(), rows: [] };
  }

  const headers = values[0].map((value) => String(value).trim());
  const headerMap = new Map();

  headers.forEach((header, index) => headerMap.set(header, index + 1));

  const rows = values.slice(1).map((valuesRow, rowIndex) => {
    const row = { __rowNumber: rowIndex + 2 };

    headers.forEach((header, index) => {
      row[header] = valuesRow[index];
    });

    return row;
  });

  return { headerMap, rows };
}

function ensureSyncColumns_(sheet) {
  const values = sheet.getDataRange().getValues();
  const headers = values.length > 0 ? values[0].map(String) : [];

  Object.values(SYNC_COLUMNS).forEach((columnName) => {
    if (!headers.includes(columnName)) {
      sheet.getRange(1, headers.length + 1).setValue(columnName);
      headers.push(columnName);
    }
  });
}

function writeSyncResult_(sheet, headerMap, rowNumber, result) {
  const now = new Date();

  sheet
    .getRange(rowNumber, headerMap.get(SYNC_COLUMNS.status))
    .setValue(result.status);
  sheet
    .getRange(rowNumber, headerMap.get(SYNC_COLUMNS.error))
    .setValue(result.error || '');
  sheet
    .getRange(rowNumber, headerMap.get(SYNC_COLUMNS.pushedAt))
    .setValue(now);
  sheet
    .getRange(rowNumber, headerMap.get(SYNC_COLUMNS.twentyRecordId))
    .setValue(result.twentyRecordId || '');
}
