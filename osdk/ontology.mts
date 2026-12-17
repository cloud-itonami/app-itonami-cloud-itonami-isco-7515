import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSampleIntakeRecord = defineObject({
  apiName: "SampleIntakeRecord",
  displayName: "Sample Intake Record",
  pluralDisplayName: "Sample Intake Records",
  description: "A logged food or beverage sample received for tasting and grading evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleId: str(),
    productCategory: str(),
    intakeTimestamp: ts(),
    originatorName: str(),
    isPerishable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTastingSession = defineObject({
  apiName: "TastingSession",
  displayName: "Tasting Session",
  pluralDisplayName: "Tasting Sessions",
  description: "A scheduled evaluation event where one or more tasters grade a set of samples.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    facilityRoom: str(),
    maxTasters: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTasterProfile = defineObject({
  apiName: "TasterProfile",
  displayName: "Taster Profile",
  pluralDisplayName: "Taster Profiles",
  description: "A registered individual qualified to perform sensory evaluation under ISCO-08 7515.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tasterId: str(),
    certificationLevel: str(),
    specialtyDomains: str(),
    registrationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGradeResult = defineObject({
  apiName: "GradeResult",
  displayName: "Grade Result",
  pluralDisplayName: "Grade Results",
  description: "The scored outcome of a tasting session for a specific sample.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resultId: str(),
    overallScore: dbl(),
    flavorProfile: str(),
    passThreshold: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityRecord = defineObject({
  apiName: "FacilityRecord",
  displayName: "Facility Record",
  pluralDisplayName: "Facility Records",
  description: "A physical tasting or grading facility with environmental and compliance metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityId: str(),
    locationAddress: str(),
    capacity: int(),
    lastInspection: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An autonomous or human-in-the-loop decision record produced by the FoodTasteGovernor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionState: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSampleAssignedToSession = defineLink({
  apiName: "sampleAssignedToSession",
  one: {
    object: objSampleIntakeRecord,
    metadata: {
      apiName: "assignedSamples",
      displayName: "assignedSamples",
      pluralDisplayName: "assignedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTastingSession,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTasterParticipatesInSession = defineLink({
  apiName: "tasterParticipatesInSession",
  one: {
    object: objTasterProfile,
    metadata: {
      apiName: "participatedSessions",
      displayName: "participatedSessions",
      pluralDisplayName: "participatedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTastingSession,
    metadata: {
      apiName: "sessionRef2",
      displayName: "sessionRef2",
      pluralDisplayName: "sessionRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionProducesGrade = defineLink({
  apiName: "sessionProducesGrade",
  one: {
    object: objTastingSession,
    metadata: {
      apiName: "producedGrades",
      displayName: "producedGrades",
      pluralDisplayName: "producedGrades",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGradeResult,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionHeldAtFacility = defineLink({
  apiName: "sessionHeldAtFacility",
  one: {
    object: objTastingSession,
    metadata: {
      apiName: "hostedSessions",
      displayName: "hostedSessions",
      pluralDisplayName: "hostedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityRecord,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewsDecision = defineLink({
  apiName: "governorReviewsDecision",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTastingSession,
    metadata: {
      apiName: "sessionRef5",
      displayName: "sessionRef5",
      pluralDisplayName: "sessionRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogSampleIntake = defineCreateObjectAction({
  objectType: objSampleIntakeRecord,
  apiName: "log-sample-intake",
  displayName: "Log Sample Intake",
  description: "Create a new sample intake record when a food or beverage sample arrives at the facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleId: reqStr(),
    productCategory: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleTastingSession = defineCreateObjectAction({
  objectType: objTastingSession,
  apiName: "schedule-tasting-session",
  displayName: "Schedule Tasting Session",
  description: "Create and assign a new tasting session with linked samples, tasters, and facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGradeResult = defineCreateObjectAction({
  objectType: objGradeResult,
  apiName: "record-grade-result",
  displayName: "Record Grade Result",
  description: "Log the sensory evaluation score and pass/fail outcome for a tasting session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    resultId: reqStr(),
    overallScore: reqDbl(),
    flavorProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTasterProfile = defineCreateObjectAction({
  objectType: objTasterProfile,
  apiName: "approve-taster-profile",
  displayName: "Approve Taster Profile",
  description: "Activate or deactivate a taster's eligibility for session assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tasterId: reqStr(),
    certificationLevel: reqStr(),
    specialtyDomains: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "issue-governor-decision",
  displayName: "Issue Governor Decision",
  description: "Emit a governor decision (commit, hold, escalate, or reject) for a tasting session workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionState: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
