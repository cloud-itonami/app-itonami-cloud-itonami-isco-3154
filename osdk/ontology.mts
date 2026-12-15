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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3154 under ADR-2608130100 and ADR-0093.",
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

export const objShiftHandoverRecord = defineObject({
  apiName: "ShiftHandoverRecord",
  displayName: "Shift Handover Record",
  pluralDisplayName: "Shift Handover Records",
  description: "Administrative documentation of shift transitions between ATC support personnel, capturing operational notes and pending items without touching real-time control.",
  primaryKeyPropertyApiName: "handoverId",
  titlePropertyApiName: "handoverId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handoverId: str(),
    outgoingOfficerId: str(),
    incomingOfficerId: str(),
    handoverTimestamp: ts(),
    operationalNotes: str(),
    pendingItemsCount: int(),
    isGovernorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objControllerTrainingRecord = defineObject({
  apiName: "ControllerTrainingRecord",
  displayName: "Controller Training Record",
  pluralDisplayName: "Controller Training Records",
  description: "Administrative record of training completion, certification status, and competency assessments for ATC support personnel.",
  primaryKeyPropertyApiName: "trainingRecordId",
  titlePropertyApiName: "trainingRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trainingRecordId: str(),
    personnelId: str(),
    courseCode: str(),
    completionDate: ts(),
    assessmentScore: dbl(),
    isCertified: bool(),
    expiryDate: ts(),
    handoverId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAnomalyFlag = defineObject({
  apiName: "EquipmentAnomalyFlag",
  displayName: "Equipment Anomaly Flag",
  pluralDisplayName: "Equipment Anomaly Flags",
  description: "Administrative flag raised when equipment anomalies are detected in ATC support infrastructure, routed for maintenance without operational impact.",
  primaryKeyPropertyApiName: "anomalyFlagId",
  titlePropertyApiName: "anomalyFlagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anomalyFlagId: str(),
    equipmentId: str(),
    facilityId: str(),
    severityLevel: int(),
    reportedTimestamp: ts(),
    description: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityMaintenanceOrder = defineObject({
  apiName: "FacilityMaintenanceOrder",
  displayName: "Facility Maintenance Order",
  pluralDisplayName: "Facility Maintenance Orders",
  description: "Administrative work order for facility maintenance coordination, tracking equipment servicing and infrastructure upkeep.",
  primaryKeyPropertyApiName: "maintenanceOrderId",
  titlePropertyApiName: "maintenanceOrderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceOrderId: str(),
    facilityId: str(),
    assignedTechnicianId: str(),
    scheduledDate: ts(),
    estimatedDurationHours: dbl(),
    isCompleted: bool(),
    governorApprovalStatus: str(),
    anomalyFlagId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtcSupportGovernorPolicy = defineObject({
  apiName: "AtcSupportGovernorPolicy",
  displayName: "ATC Support Governor Policy",
  pluralDisplayName: "ATC Support Governor Policys",
  description: "Policy record defining the scope boundaries and governance rules enforced by the ATC Support Governor to prevent safety-critical operations.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyVersion: str(),
    scopeExclusions: str(),
    enforcementLevel: int(),
    lastUpdated: ts(),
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
  description: "Immutable audit record capturing every governor-gated action within the ATC administrative support domain.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    actionType: str(),
    targetObjectType: str(),
    timestamp: ts(),
    governorDecision: str(),
    isImmutable: bool(),
    policyId: str(),
    trainingRecordId: str(),
    maintenanceOrderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShiftHandoverToTrainingRecord = defineLink({
  apiName: "shiftHandoverToTrainingRecord",
  one: {
    object: objShiftHandoverRecord,
    metadata: {
      apiName: "trainingRecords",
      displayName: "trainingRecords",
      pluralDisplayName: "trainingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objControllerTrainingRecord,
    metadata: {
      apiName: "handoverRecords",
      displayName: "handoverRecords",
      pluralDisplayName: "handoverRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "handoverId",
});

export const linkEquipmentAnomalyToMaintenanceOrder = defineLink({
  apiName: "equipmentAnomalyToMaintenanceOrder",
  one: {
    object: objEquipmentAnomalyFlag,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityMaintenanceOrder,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "anomalyFlagId",
});

export const linkGovernorPolicyToAuditEntry = defineLink({
  apiName: "governorPolicyToAuditEntry",
  one: {
    object: objAtcSupportGovernorPolicy,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkTrainingRecordToAuditEntry = defineLink({
  apiName: "trainingRecordToAuditEntry",
  one: {
    object: objControllerTrainingRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "trainingRecords",
      displayName: "trainingRecords",
      pluralDisplayName: "trainingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "trainingRecordId",
});

export const linkMaintenanceOrderToAuditEntry = defineLink({
  apiName: "maintenanceOrderToAuditEntry",
  one: {
    object: objFacilityMaintenanceOrder,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "maintenanceOrderId",
});

export const actionSubmitShiftHandover = defineCreateObjectAction({
  objectType: objShiftHandoverRecord,
  apiName: "submit-shift-handover",
  displayName: "Submit Shift Handover",
  description: "Creates a new shift handover record and routes it to the ATC Support Governor for approval. The governor verifies that no safety-critical operational content is included.",
  status: "active",
  parameterConfiguration: {
    handoverId: reqStr(),
    outgoingOfficerId: reqStr(),
    incomingOfficerId: reqStr(),
    handoverTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTrainingCompletion = defineCreateObjectAction({
  objectType: objControllerTrainingRecord,
  apiName: "record-training-completion",
  displayName: "Record Training Completion",
  description: "Logs a training completion event with assessment score and certification status. Triggers an audit ledger entry for traceability.",
  status: "active",
  parameterConfiguration: {
    trainingRecordId: reqStr(),
    personnelId: reqStr(),
    courseCode: reqStr(),
    completionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEquipmentAnomaly = defineCreateObjectAction({
  objectType: objEquipmentAnomalyFlag,
  apiName: "flag-equipment-anomaly",
  displayName: "Flag Equipment Anomaly",
  description: "Raises an administrative anomaly flag on equipment. The governor validates that the flag does not reference real-time operational data.",
  status: "active",
  parameterConfiguration: {
    anomalyFlagId: reqStr(),
    equipmentId: reqStr(),
    facilityId: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaintenanceOrder = defineCreateObjectAction({
  objectType: objFacilityMaintenanceOrder,
  apiName: "issue-maintenance-order",
  displayName: "Issue Maintenance Order",
  description: "Creates a facility maintenance work order linked to an equipment anomaly flag. Requires governor approval before assignment.",
  status: "active",
  parameterConfiguration: {
    maintenanceOrderId: reqStr(),
    facilityId: reqStr(),
    assignedTechnicianId: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorPolicy = defineCreateObjectAction({
  objectType: objAtcSupportGovernorPolicy,
  apiName: "approve-governor-policy",
  displayName: "Approve Governor Policy",
  description: "Activates a new version of the ATC Support Governor policy, updating scope exclusions and enforcement rules.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyVersion: reqStr(),
    scopeExclusions: reqStr(),
    enforcementLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit ledger entry as immutable, preventing any further modification and ensuring the integrity of the governance trail.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorId: reqStr(),
    actionType: reqStr(),
    targetObjectType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
