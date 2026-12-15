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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3133 under ADR-2608130100 and ADR-0093.",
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

export const objProcessUnit = defineObject({
  apiName: "ProcessUnit",
  displayName: "Process Unit",
  pluralDisplayName: "Process Units",
  description: "A monitored chemical processing unit or reactor within the plant, tracked for operational status and telemetry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unitCode: str(),
    unitName: str(),
    operationalStatus: str(),
    lastTelemetryTimestamp: ts(),
    isMonitored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A single sensor measurement captured from a process unit, used for anomaly detection and operational logging.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sensorId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isAnomalous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceSchedule = defineObject({
  apiName: "MaintenanceSchedule",
  displayName: "Maintenance Schedule",
  pluralDisplayName: "Maintenance Schedules",
  description: "A scheduled maintenance task for a process unit, tracked through its lifecycle from creation to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    priority: int(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyFlag = defineObject({
  apiName: "AnomalyFlag",
  displayName: "Anomaly Flag",
  pluralDisplayName: "Anomaly Flags",
  description: "A flag raised by the coordination system when telemetry deviates from expected operating parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagReason: str(),
    severityLevel: int(),
    raisedAt: ts(),
    isAcknowledged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A governance policy that gates actor actions, ensuring the coordination system operates within defined safety and operational boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    isActive: bool(),
    enforcedSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorLog = defineObject({
  apiName: "OperatorLog",
  displayName: "Operator Log",
  pluralDisplayName: "Operator Logs",
  description: "An immutable audit log entry recording actions taken by the coordination system or a plant operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    actorIdentity: str(),
    loggedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkUnitHasTelemetry = defineLink({
  apiName: "unitHasTelemetry",
  one: {
    object: objProcessUnit,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "sourceUnit",
      displayName: "sourceUnit",
      pluralDisplayName: "sourceUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUnitHasMaintenance = defineLink({
  apiName: "unitHasMaintenance",
  one: {
    object: objProcessUnit,
    metadata: {
      apiName: "maintenanceSchedules",
      displayName: "maintenanceSchedules",
      pluralDisplayName: "maintenanceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceSchedule,
    metadata: {
      apiName: "targetUnit",
      displayName: "targetUnit",
      pluralDisplayName: "targetUnit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTelemetryTriggeredAnomaly = defineLink({
  apiName: "telemetryTriggeredAnomaly",
  one: {
    object: objTelemetryReading,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "triggeringReading",
      displayName: "triggeringReading",
      pluralDisplayName: "triggeringReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorEnforcesPolicy = defineLink({
  apiName: "governorEnforcesPolicy",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "governedLogs",
      displayName: "governedLogs",
      pluralDisplayName: "governedLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorLog,
    metadata: {
      apiName: "enforcingPolicy",
      displayName: "enforcingPolicy",
      pluralDisplayName: "enforcingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnomalyRecordedInLog = defineLink({
  apiName: "anomalyRecordedInLog",
  one: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "relatedLogs",
      displayName: "relatedLogs",
      pluralDisplayName: "relatedLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorLog,
    metadata: {
      apiName: "sourceAnomaly",
      displayName: "sourceAnomaly",
      pluralDisplayName: "sourceAnomaly",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFlagAnomalousReading = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "flag-anomalous-reading",
  displayName: "Flag Anomalous Reading",
  description: "Creates an anomaly flag when a telemetry reading deviates from expected operating parameters, subject to governor policy gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagReason: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Creates a new maintenance schedule entry for a process unit with a specified date and priority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAnomaly = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "acknowledge-anomaly",
  displayName: "Acknowledge Anomaly",
  description: "Marks an anomaly flag as acknowledged by a plant operator, recording the acknowledgment in the audit log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagReason: reqStr(),
    severityLevel: reqInt(),
    raisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceTask = defineCreateObjectAction({
  objectType: objMaintenanceSchedule,
  apiName: "complete-maintenance-task",
  displayName: "Complete Maintenance Task",
  description: "Marks a maintenance schedule entry as completed and records the completion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activates a governor policy to enforce operational or safety constraints on the coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordOperatorAction = defineCreateObjectAction({
  objectType: objOperatorLog,
  apiName: "record-operator-action",
  displayName: "Record Operator Action",
  description: "Appends an immutable audit log entry recording an action taken by a plant operator or the automated coordination system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    actorIdentity: reqStr(),
    loggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
