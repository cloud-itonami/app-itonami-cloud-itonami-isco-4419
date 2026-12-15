export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4419" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clericalsupportisco4419" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4419" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Clerical Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 4419 (Clerical Support Workers Not Elsewhere Classified) ontology governing record retention, access clearance, and clerical workflow orchestration for community-facing administrative services" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/clerical-support-isco-4419-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ClericalRecord": "entityId",
  "AccessRequest": "entityId",
  "ClericalWorkflow": "entityId",
  "ServiceEngagement": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhysicalAiProbe": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-record-destruction": {
    "objectType": "ClericalRecord",
    "primaryKey": "entityId"
  },
  "submit-access-request": {
    "objectType": "AccessRequest",
    "primaryKey": "entityId"
  },
  "advance-workflow-state": {
    "objectType": "ClericalWorkflow",
    "primaryKey": "entityId"
  },
  "open-service-engagement": {
    "objectType": "ServiceEngagement",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "run-physical-ai-probe": {
    "objectType": "PhysicalAiProbe",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
