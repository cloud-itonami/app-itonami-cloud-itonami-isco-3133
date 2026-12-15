export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3133" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-313-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemicalplantopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3133" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemical Processing Plant Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of chemical processing plant operations, covering telemetry monitoring, maintenance scheduling, anomaly flagging, and governor-gated actor oversight under ISCO-08" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chemical-plant-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessUnit": "entityId",
  "TelemetryReading": "entityId",
  "MaintenanceSchedule": "entityId",
  "AnomalyFlag": "entityId",
  "GovernorPolicy": "entityId",
  "OperatorLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomalous-reading": {
    "objectType": "AnomalyFlag",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "acknowledge-anomaly": {
    "objectType": "AnomalyFlag",
    "primaryKey": "entityId"
  },
  "complete-maintenance-task": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-operator-action": {
    "objectType": "OperatorLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
