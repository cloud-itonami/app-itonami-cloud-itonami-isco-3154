export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3154" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-315-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.atcadministrativesupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3154" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Traffic Control Administrative Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for back-office ATC administrative workflows including shift handover, training records, equipment anomaly flagging, and facility maintenance coordination under ISCO-08 3154." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/atc-administrative-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiftHandoverRecord": "handoverId",
  "ControllerTrainingRecord": "trainingRecordId",
  "EquipmentAnomalyFlag": "anomalyFlagId",
  "FacilityMaintenanceOrder": "maintenanceOrderId",
  "AtcSupportGovernorPolicy": "policyId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-shift-handover": {
    "objectType": "ShiftHandoverRecord",
    "primaryKey": "handoverId"
  },
  "record-training-completion": {
    "objectType": "ControllerTrainingRecord",
    "primaryKey": "trainingRecordId"
  },
  "flag-equipment-anomaly": {
    "objectType": "EquipmentAnomalyFlag",
    "primaryKey": "anomalyFlagId"
  },
  "issue-maintenance-order": {
    "objectType": "FacilityMaintenanceOrder",
    "primaryKey": "maintenanceOrderId"
  },
  "approve-governor-policy": {
    "objectType": "AtcSupportGovernorPolicy",
    "primaryKey": "policyId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
