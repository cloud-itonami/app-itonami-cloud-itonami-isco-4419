import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4419 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objClericalRecord = defineObject({
  apiName: "ClericalRecord",
  displayName: "Clerical Record",
  pluralDisplayName: "Clerical Records",
  description: "A managed administrative record subject to retention-floor and clearance-ordinal invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordTitle: str(),
    retentionExpiryDay: int(),
    asOfDay: int(),
    isArchived: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccessRequest = defineObject({
  apiName: "AccessRequest",
  displayName: "Access Request",
  pluralDisplayName: "Access Requests",
  description: "A proposed access to a clerical record, evaluated against the requester's clearance ordinal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterClearanceLevel: int(),
    targetRecordId: str(),
    justification: str(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClericalWorkflow = defineObject({
  apiName: "ClericalWorkflow",
  displayName: "Clerical Workflow",
  pluralDisplayName: "Clerical Workflows",
  description: "A langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold) orchestrating clerical support tasks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowState: str(),
    requiresHumanApproval: bool(),
    startedAt: ts(),
    completedAt: ts(),
    priority: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceEngagement = defineObject({
  apiName: "ServiceEngagement",
  displayName: "Service Engagement",
  pluralDisplayName: "Service Engagements",
  description: "A community-facing service interaction (small-business support, local-jobs, service-access) under the ISCO-08 4419 taxonomy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementType: str(),
    participantName: str(),
    outcomeScore: dbl(),
    openedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit entry recording a governance decision or state transition in the clerical pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionPerformed: str(),
    actorIdentity: str(),
    decisionRationale: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiProbe = defineObject({
  apiName: "PhysicalAiProbe",
  displayName: "Physical AI Probe",
  pluralDisplayName: "Physical AI Probes",
  description: "A measurement probe from the kotoba.robotics process-physics solvers used to validate clerical workflow execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeType: str(),
    measurementValue: dbl(),
    toleranceBand: dbl(),
    capturedAt: ts(),
    isWithinTolerance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRecordHasAccessRequest = defineLink({
  apiName: "recordHasAccessRequest",
  one: {
    object: objClericalRecord,
    metadata: {
      apiName: "accessRequests",
      displayName: "accessRequests",
      pluralDisplayName: "accessRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccessRequest,
    metadata: {
      apiName: "targetRecord",
      displayName: "targetRecord",
      pluralDisplayName: "targetRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowTouchesRecord = defineLink({
  apiName: "workflowTouchesRecord",
  one: {
    object: objClericalWorkflow,
    metadata: {
      apiName: "touchedRecords",
      displayName: "touchedRecords",
      pluralDisplayName: "touchedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClericalRecord,
    metadata: {
      apiName: "governingWorkflow",
      displayName: "governingWorkflow",
      pluralDisplayName: "governingWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementTriggersWorkflow = defineLink({
  apiName: "engagementTriggersWorkflow",
  one: {
    object: objServiceEngagement,
    metadata: {
      apiName: "triggeredWorkflows",
      displayName: "triggeredWorkflows",
      pluralDisplayName: "triggeredWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClericalWorkflow,
    metadata: {
      apiName: "originatingEngagement",
      displayName: "originatingEngagement",
      pluralDisplayName: "originatingEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowProducesLedgerEntry = defineLink({
  apiName: "workflowProducesLedgerEntry",
  one: {
    object: objClericalWorkflow,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceWorkflow",
      displayName: "sourceWorkflow",
      pluralDisplayName: "sourceWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProbeValidatesWorkflow = defineLink({
  apiName: "probeValidatesWorkflow",
  one: {
    object: objPhysicalAiProbe,
    metadata: {
      apiName: "validatingProbes",
      displayName: "validatingProbes",
      pluralDisplayName: "validatingProbes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClericalWorkflow,
    metadata: {
      apiName: "validatedWorkflow",
      displayName: "validatedWorkflow",
      pluralDisplayName: "validatedWorkflow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeRecordDestruction = defineCreateObjectAction({
  objectType: objClericalRecord,
  apiName: "propose-record-destruction",
  displayName: "Propose Record Destruction",
  description: "Initiates a destruction proposal for a clerical record, enforcing the retention-floor invariant (as-of day ≥ retention-expiry-day).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordTitle: reqStr(),
    retentionExpiryDay: reqInt(),
    asOfDay: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitAccessRequest = defineCreateObjectAction({
  objectType: objAccessRequest,
  apiName: "submit-access-request",
  displayName: "Submit Access Request",
  description: "Creates a new access request against a clerical record, evaluated against the requester's clearance ordinal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterClearanceLevel: reqInt(),
    targetRecordId: reqStr(),
    justification: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceWorkflowState = defineCreateObjectAction({
  objectType: objClericalWorkflow,
  apiName: "advance-workflow-state",
  displayName: "Advance Workflow State",
  description: "Transitions the workflow to the next StateGraph node (intake → advise → govern → decide → commit/hold).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowState: reqStr(),
    requiresHumanApproval: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenServiceEngagement = defineCreateObjectAction({
  objectType: objServiceEngagement,
  apiName: "open-service-engagement",
  displayName: "Open Service Engagement",
  description: "Opens a new community service engagement under one of the ISCO-08 4419 social-impact categories.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementType: reqStr(),
    participantName: reqStr(),
    outcomeScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionPerformed: reqStr(),
    actorIdentity: reqStr(),
    decisionRationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicalAiProbe = defineCreateObjectAction({
  objectType: objPhysicalAiProbe,
  apiName: "run-physical-ai-probe",
  displayName: "Run Physical AI Probe",
  description: "Executes a measurement probe via the kotoba.robotics process-physics solvers against a running workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeType: reqStr(),
    measurementValue: reqDbl(),
    toleranceBand: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
