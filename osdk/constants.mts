export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketentrycompliancejpn" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Jpn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Japan Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service that guides incorporated operators through Japanese government procurement registration, tax/business registration, and local-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/market-entry-compliance-jpn-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "JurisdictionRecord": "jurisdictionId",
  "ComplianceEngagement": "engagementId",
  "FilingRecord": "filingId",
  "ResidentRepresentative": "repId",
  "ProcurementOpportunity": "opportunityId"
} as const;
export const ACTION_BINDINGS = {
  "open-engagement": {
    "objectType": "ComplianceEngagement",
    "primaryKey": "engagementId"
  },
  "assess-jurisdiction": {
    "objectType": "JurisdictionRecord",
    "primaryKey": "jurisdictionId"
  },
  "draft-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "submit-filing": {
    "objectType": "FilingRecord",
    "primaryKey": "filingId"
  },
  "designate-resident-rep": {
    "objectType": "ResidentRepresentative",
    "primaryKey": "repId"
  },
  "evaluate-opportunity-eligibility": {
    "objectType": "ProcurementOpportunity",
    "primaryKey": "opportunityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
