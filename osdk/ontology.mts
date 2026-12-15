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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated business entity (e.g. a cloud-itonami blueprint fork) seeking to enter the Japanese public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionRecord = defineObject({
  apiName: "JurisdictionRecord",
  displayName: "Jurisdiction Record",
  pluralDisplayName: "Jurisdiction Records",
  description: "A Japanese prefecture or municipality where the operator intends to register and pursue government contracts.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    prefectureName: str(),
    jpnCode: str(),
    localContentRuleCount: int(),
    lastAssessedAt: ts(),
    filingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEngagement = defineObject({
  apiName: "ComplianceEngagement",
  displayName: "Compliance Engagement",
  pluralDisplayName: "Compliance Engagements",
  description: "A scoped engagement between the operator and the market-entry compliance governor covering a specific jurisdiction and set of filings.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    status: str(),
    startedAt: ts(),
    targetDeadline: ts(),
    isGovernorActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A specific regulatory filing (business registration, tax registration, procurement qualification) submitted or drafted for the operator.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    draftedAt: ts(),
    submittedAt: ts(),
    isResidentRepRequired: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResidentRepresentative = defineObject({
  apiName: "ResidentRepresentative",
  displayName: "Resident Representative",
  pluralDisplayName: "Resident Representatives",
  description: "A Japanese-resident individual or entity designated to act on behalf of a foreign operator for regulatory filings (全省庁統一資格 / 日本居住代理人).",
  primaryKeyPropertyApiName: "repId",
  titlePropertyApiName: "repId",
  implementsInterfaces: interfaceMapping,
  properties: {
    repId: str(),
    repName: str(),
    isDesignated: bool(),
    designationDate: ts(),
    qualificationLevel: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementOpportunity = defineObject({
  apiName: "ProcurementOpportunity",
  displayName: "Procurement Opportunity",
  pluralDisplayName: "Procurement Opportunitys",
  description: "A public-procurement tender or contract opportunity in Japan that the operator is eligible to pursue.",
  primaryKeyPropertyApiName: "opportunityId",
  titlePropertyApiName: "opportunityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    opportunityId: str(),
    tenderTitle: str(),
    issuingAuthority: str(),
    publicationDate: ts(),
    closingDate: ts(),
    estimatedValueYen: dbl(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorEngagement = defineLink({
  apiName: "operatorEngagement",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEngagement,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementFiling = defineLink({
  apiName: "engagementFiling",
  one: {
    object: objComplianceEngagement,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkFilingJurisdiction = defineLink({
  apiName: "filingJurisdiction",
  one: {
    object: objFilingRecord,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionRecord,
    metadata: {
      apiName: "filings",
      displayName: "filings",
      pluralDisplayName: "filings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filingId",
});

export const linkOperatorResidentRep = defineLink({
  apiName: "operatorResidentRep",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "residentRepresentatives",
      displayName: "residentRepresentatives",
      pluralDisplayName: "residentRepresentatives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResidentRepresentative,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementOpportunity = defineLink({
  apiName: "engagementOpportunity",
  one: {
    object: objComplianceEngagement,
    metadata: {
      apiName: "opportunities",
      displayName: "opportunities",
      pluralDisplayName: "opportunities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementOpportunity,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const actionOpenEngagement = defineCreateObjectAction({
  objectType: objComplianceEngagement,
  apiName: "open-engagement",
  displayName: "Open Engagement",
  description: "Initiate a new compliance engagement for an operator targeting a specific jurisdiction, setting the status to intake.",
  status: "active",
  parameterConfiguration: {
    engagementId: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    targetDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessJurisdiction = defineCreateObjectAction({
  objectType: objJurisdictionRecord,
  apiName: "assess-jurisdiction",
  displayName: "Assess Jurisdiction",
  description: "Run the jurisdiction assessment to identify applicable local-content rules, tax obligations, and registration requirements.",
  status: "active",
  parameterConfiguration: {
    jurisdictionId: reqStr(),
    prefectureName: reqStr(),
    jpnCode: reqStr(),
    localContentRuleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "draft-filing",
  displayName: "Draft Filing",
  description: "Generate a draft of the required regulatory filing based on the jurisdiction assessment and operator profile.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    draftedAt: reqTs(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFiling = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "submit-filing",
  displayName: "Submit Filing",
  description: "Submit the drafted filing to the relevant Japanese authority and record the submission timestamp.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    draftedAt: reqTs(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDesignateResidentRep = defineCreateObjectAction({
  objectType: objResidentRepresentative,
  apiName: "designate-resident-rep",
  displayName: "Designate Resident Representative",
  description: "Formally designate a Japanese-resident representative for the operator to satisfy the 日本居住代理人 requirement.",
  status: "active",
  parameterConfiguration: {
    repId: reqStr(),
    repName: reqStr(),
    isDesignated: reqBool(),
    designationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateOpportunityEligibility = defineCreateObjectAction({
  objectType: objProcurementOpportunity,
  apiName: "evaluate-opportunity-eligibility",
  displayName: "Evaluate Opportunity Eligibility",
  description: "Check whether the operator meets all qualification requirements for a specific procurement opportunity.",
  status: "active",
  parameterConfiguration: {
    opportunityId: reqStr(),
    tenderTitle: reqStr(),
    issuingAuthority: reqStr(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
