export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7515" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.foodtastinggradingsampleintake" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7515" as const;
export const ONTOLOGY_DISPLAY_NAME = "Food & Beverage Tasting Grading Sample Intake Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7515 Food and Beverage Tasters and Graders sample-intake logging, session scheduling, and governor-gated coordination practice." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/food-tasting-grading-sample-intake-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SampleIntakeRecord": "entityId",
  "TastingSession": "entityId",
  "TasterProfile": "entityId",
  "GradeResult": "entityId",
  "FacilityRecord": "entityId",
  "GovernorDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-sample-intake": {
    "objectType": "SampleIntakeRecord",
    "primaryKey": "entityId"
  },
  "schedule-tasting-session": {
    "objectType": "TastingSession",
    "primaryKey": "entityId"
  },
  "record-grade-result": {
    "objectType": "GradeResult",
    "primaryKey": "entityId"
  },
  "approve-taster-profile": {
    "objectType": "TasterProfile",
    "primaryKey": "entityId"
  },
  "issue-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
