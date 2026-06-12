export const JEGA_APPLICATION_UNIVERSAL_IDENTIFIER =
  '33c348c0-075c-4b5c-8a83-22cccbae1f50';

export const JEGA_DEFAULT_ROLE_UNIVERSAL_IDENTIFIER =
  '88b05b0b-8761-4a55-8538-7a4af8e87b20';

export const JEGA_OBJECT_UNIVERSAL_IDENTIFIERS = {
  gateCard: '5369d9a7-4b5d-4ae0-85bd-9c9f88b5fcff',
  supportRequest: '397660b0-ea74-4b0f-8493-f59aeedb9ab1',
  usageSnapshot: '84c79287-0241-424c-a976-5afdb04a5bd1',
} as const;

export const JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS = {
  supportRequestsBatchUpsert: 'c9f4e4d6-05d7-435a-b962-5fbeffe5c698',
  usageSnapshotsBatchUpsert: 'a1c0fd3e-01e5-4e37-bb80-ba27367bc594',
  gateCardsBatchUpsert: '8c0159c0-c530-4ce6-9134-025746ba6bd2',
  demoSeed: '928d4425-2cd1-4d3f-9f6f-21de40da9678',
} as const;

export const JEGA_FIELD_UNIVERSAL_IDENTIFIERS = {
  company: {
    jegaCustomerId: '282e1b60-04ab-4acb-9f37-0f44d7b27a37',
    jegaLifecycleStage: '83d03627-044f-4773-b2ae-6037b3f6d482',
    jegaActiveStatus: '51796885-a7df-4b8b-a8bb-61852a903151',
    jegaCareStatus: 'ca21632f-b4b5-49ea-8ecc-9f2c6a3431ff',
    jegaCurrentPicName: 'd9bf09f5-01c0-4f5f-808a-71cf9a34273f',
    jegaSaleOwnerName: '028ac2e8-952a-486c-ab04-933659b641f1',
    jegaHealthScore: 'c318c8e0-0ef2-4f8f-97ff-2c454981beda',
    jegaRenewalRisk: 'e49a764f-2e7e-4013-9927-91c25eea0d75',
    jegaNextAction: '6443fe1b-970e-4bf4-8916-0fb3e35a8d4f',
    jegaNextActionDeadline: 'b86e5d47-9aba-446b-8e81-6d9e52a50053',
    jegaBlockingGate: '53bf70ae-6cf6-439d-b9c5-944d1de076c0',
    jegaEligibleForPassiveCare: '128f3c14-4450-46f7-9c6f-7801781240f3',
    jegaLastSupportAt: '08e0ac5a-4498-433b-ae3b-1b659edf4bc5',
    jegaHasOpenIssue: '780ab6fd-ba93-4afe-b5cd-4535bd3786dc',
    jegaGateCards: 'e16d4477-437a-4980-897f-008e2d6ab39b',
    jegaSupportRequests: '184f0a0d-49f4-4854-8daf-6a7ac3d9022c',
    jegaUsageSnapshots: 'e681de0d-c452-4f37-935d-3021508a0628',
  },
  task: {
    jegaTaskType: 'd6264637-63c5-4eb7-8a11-80b8de2efcd5',
    jegaSourceObject: 'f257923d-b023-4cd9-9f91-7ee01d88b31d',
    jegaSourceExternalId: '2711cd5f-da7b-470f-a20e-30604d97b93c',
  },
  gateCard: {
    name: '00bca345-a1f0-4bba-ac36-9d8b3ed22cc5',
    externalId: '7860f759-2b38-42ab-b982-62eaaaea38e1',
    company: 'f1a08cf1-245b-4ec8-89fe-6281f9bf0052',
    customerExternalId: '5b6e8cb6-0ad3-4cfa-9442-0447421f40cc',
    monthNumber: '8a08e3a3-d1e7-49ec-95ea-dcbff6a90787',
    criteria: '6bb8f24d-adb5-4c78-9b2a-cb69bea78d23',
    picName: '6c855a73-5cf6-45cf-93e0-66ecee4dcaf6',
    deadline: '6f334006-f6be-430d-a7c6-b003963ecb71',
    status: '50bae2a6-b6d0-4046-b03a-74944179dfa2',
    result: '4f4fe9d9-1510-4005-b5c0-44bcd0f00076',
    note: '808ed6c9-91e3-4f0f-a4df-dbbe12f106d3',
    failureReason: 'ad73402d-368b-4810-9459-2a6710d936d0',
    nextAction: '240eee30-c44b-4db8-8605-440c4263b097',
    nextActionOwnerName: '3f01a656-3ad9-4cb5-8896-3e9ef57d3a3f',
    nextActionDeadline: '0a4aff01-556e-40fb-bda8-77816bd58c97',
  },
  supportRequest: {
    name: 'dc76f106-b895-4596-9cd1-5fea2cfc6017',
    requestId: 'a401a827-53df-4d0f-82f7-ab41e12fbe32',
    company: '669f2c82-1830-4b0c-8db9-4aa534fb5249',
    customerExternalId: '3776745f-2f8c-4746-b230-31ae5d2667ea',
    occurredAt: 'e8b2ebb1-7be8-451c-8756-87cb18d25b60',
    channel: 'e0402641-34ab-4e06-b3b4-bc1ecbf15585',
    content: 'b68df8b5-a7db-4464-b4c0-f9f6ffd29e91',
    responseContent: '9048878d-84a0-4f36-add9-2475567f3cac',
    responderName: '852d79e3-fcee-4e06-872d-465c7aba01db',
    status: '39d582be-148e-4f79-8fcd-58b48c077ed6',
    issueCategory: 'ce4a098c-14b8-4c79-a7f8-4230987fb632',
    starRating: 'e4bc9085-be71-4605-a08d-021a0e905872',
    note: '930983ef-28e6-4900-9f21-cdb3e4863e4d',
    needsFollowUp: '9be30544-c788-4ed0-bc45-77437e87a8d6',
    followUpDeadline: '81d0c081-73f6-436e-8e34-2c8553dbaef2',
  },
  usageSnapshot: {
    name: 'd648397c-9cc8-459a-86d5-c9740b2df51d',
    snapshotId: '55473153-b865-4565-8b83-409e43a95c5a',
    company: 'c2448446-945c-4eee-9cbe-f070c13cd2ae',
    customerExternalId: '5ce8e4d6-03f2-4bb6-960a-1b5ae5ad3263',
    source: '1cf90c4b-3e05-4465-a8de-78c9190a204b',
    period: '240d40cb-1c94-48c5-b9ca-1381fb3e4047',
    measuredAt: 'a3f4c1d2-18a8-49da-b7bd-ad27e6bc3c46',
    activeStatus: '10de7f87-29c6-4d13-9705-d0d3d3c7ee63',
    openCount: '3bd2413f-eedb-41a6-aad7-4b315b33f06d',
    createdDrawingCount: 'dd138041-a192-472d-8823-80ea93b5e4bc',
    updatedDrawingCount: '978102a7-885c-4b44-9983-d811c3917c99',
    renderCount: 'f84ddd0c-50dc-4365-8b5a-967be3427c92',
    activeScore: '7cddfc2d-f736-4632-b067-b59e3e8ac48c',
    rawSummary: '00351dbb-3bd5-4724-ac78-80c4281d843b',
  },
} as const;

export const JEGA_INDEX_UNIVERSAL_IDENTIFIERS = {
  companyCustomerId: 'd9e02bca-246f-4b6f-97a3-cbb87d404277',
  gateCardExternalId: '8a50c7a5-5468-4652-b21a-ef10a7dd13af',
  supportRequestId: 'a83019d3-2e33-4702-a93a-f40717ee8e88',
  usageSnapshotId: '622b73a5-8b8e-466e-8daf-71db8d4b55bd',
} as const;

export const JEGA_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIERS = {
  dashboard: 'ad55fd7d-2b48-470d-9ca9-41c049b533c5',
  gateCards: 'c4bf15b2-52d6-4dad-ba5a-7561b42e56d9',
  supportRequests: '5f974a86-02ee-475e-b6bc-fdb41f5a5005',
  usageSnapshots: '54157f1f-cdb2-46dc-bcdc-1ff6aa8c6493',
} as const;

export const JEGA_VIEW_UNIVERSAL_IDENTIFIERS = {
  companyOverview: '96cc2513-8560-42d8-bd22-784178eed036',
  gateCardsBoard: '48a87352-c737-4eb3-93d7-423193ab0aa6',
  gateCardsBlocked: '6108c032-956d-428f-bf6a-716a5ea98f3a',
  gateCardsOverdue: '9d2273e7-8b42-4853-84d8-9715a43d3fe9',
  supportRequestsOpen: 'f2ff6426-b821-4bb2-8b80-6ddee3368b93',
  supportRequestsLowRating: '3029daad-a801-4cfa-b1f9-2cf9afaad972',
  usageSnapshotsInactive: '4a4d5fcf-6e3c-4382-b807-7ea34094a770',
} as const;

export const JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS = {
  dashboard: '52ff8a2c-18de-48e2-9dd7-6723f48ea1e4',
  companyRecord: 'f667ca48-8ea7-44e7-87ce-7668ba32af56',
  gateCardRecord: '6e7c613c-2b52-4d5b-a0f8-d0168d8422cc',
  supportRequestRecord: 'fe929026-2db3-47a8-bd23-0d28878bee8a',
  usageSnapshotRecord: '2d0098e5-4742-4aaf-adeb-8283d3b4ee08',
} as const;
