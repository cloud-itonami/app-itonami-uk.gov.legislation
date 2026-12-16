import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStatuteAct = defineObject({
  apiName: "StatuteAct",
  displayName: "Statute Act",
  pluralDisplayName: "Statute Acts",
  description: "A single UK Public General Act (ukpga) with its full CLML text, year, and chapter number.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    year: int(),
    chapterNumber: int(),
    shortTitle: str(),
    longTitle: str(),
    xmlByteSize: int(),
    sha256Digest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmendmentRelation = defineObject({
  apiName: "AmendmentRelation",
  displayName: "Amendment Relation",
  pluralDisplayName: "Amendment Relations",
  description: "A directed edge indicating that one Act textually amends another, derived from Commentary Type=F footnotes in CLML.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amendingActId: str(),
    amendedActId: str(),
    amendmentSection: str(),
    footnoteRef: str(),
    isTextual: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRelation = defineObject({
  apiName: "CitationRelation",
  displayName: "Citation Relation",
  pluralDisplayName: "Citation Relations",
  description: "A directed edge indicating that one Act cites or references another, excluding amendment citations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citingActId: str(),
    citedActId: str(),
    citationContext: str(),
    citationUri: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A catalog record tracking the SHA-256 digest and storage location of each raw source file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sha256Digest: str(),
    storageBackend: str(),
    byteSize: int(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYearlyFeed = defineObject({
  apiName: "YearlyFeed",
  displayName: "Yearly Feed",
  pluralDisplayName: "Yearly Feeds",
  description: "An Atom feed entry representing all Acts published in a given parliamentary session year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    year: int(),
    actCount: int(),
    feedUrl: str(),
    lastFetchedAt: ts(),
    fetchSucceeded: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "A consumer-facing index record linking an Act to its key metadata for navigation and discovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actId: str(),
    displayOrder: int(),
    searchKeywords: str(),
    isIndexed: bool(),
    indexedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAmendsAct = defineLink({
  apiName: "amendsAct",
  one: {
    object: objStatuteAct,
    metadata: {
      apiName: "amendmentRelations",
      displayName: "amendmentRelations",
      pluralDisplayName: "amendmentRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmendmentRelation,
    metadata: {
      apiName: "amendingAct",
      displayName: "amendingAct",
      pluralDisplayName: "amendingAct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAmendsTarget = defineLink({
  apiName: "amendsTarget",
  one: {
    object: objAmendmentRelation,
    metadata: {
      apiName: "amendedActs",
      displayName: "amendedActs",
      pluralDisplayName: "amendedActs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "amendmentRelation",
      displayName: "amendmentRelation",
      pluralDisplayName: "amendmentRelation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitesAct = defineLink({
  apiName: "citesAct",
  one: {
    object: objStatuteAct,
    metadata: {
      apiName: "citationRelations",
      displayName: "citationRelations",
      pluralDisplayName: "citationRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationRelation,
    metadata: {
      apiName: "citingAct",
      displayName: "citingAct",
      pluralDisplayName: "citingAct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitedByAct = defineLink({
  apiName: "citedByAct",
  one: {
    object: objCitationRelation,
    metadata: {
      apiName: "citedActs",
      displayName: "citedActs",
      pluralDisplayName: "citedActs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "citationRelation",
      displayName: "citationRelation",
      pluralDisplayName: "citationRelation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndexesAct = defineLink({
  apiName: "indexesAct",
  one: {
    object: objIndexEntry,
    metadata: {
      apiName: "indexedActs",
      displayName: "indexedActs",
      pluralDisplayName: "indexedActs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "indexEntry",
      displayName: "indexEntry",
      pluralDisplayName: "indexEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ukLegislationActsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ukLegislationActsGovernedRecords",
      displayName: "ukLegislationActsGovernedRecords",
      pluralDisplayName: "ukLegislationActsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ukLegislationActsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ukLegislationActsDomainItems",
      displayName: "ukLegislationActsDomainItems",
      pluralDisplayName: "ukLegislationActsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestActXml = defineCreateObjectAction({
  objectType: objStatuteAct,
  apiName: "ingest-act-xml",
  displayName: "Ingest Act XML",
  description: "Parse a raw CLML XML file and create or update a StatuteAct object with extracted metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    year: reqInt(),
    chapterNumber: reqInt(),
    shortTitle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractAmendmentEdges = defineCreateObjectAction({
  objectType: objAmendmentRelation,
  apiName: "extract-amendment-edges",
  displayName: "Extract Amendment Edges",
  description: "Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each textual amendment found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amendingActId: reqStr(),
    amendedActId: reqStr(),
    amendmentSection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractCitationEdges = defineCreateObjectAction({
  objectType: objCitationRelation,
  apiName: "extract-citation-edges",
  displayName: "Extract Citation Edges",
  description: "Scan all Citation elements in an Act's CLML and create CitationRelation objects, excluding those already classified as amendments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citingActId: reqStr(),
    citedActId: reqStr(),
    citationContext: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceCatalog = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "verify-source-catalog",
  displayName: "Verify Source Catalog",
  description: "Recompute SHA-256 digests for all cataloged files and flag any entries whose digest no longer matches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sha256Digest: reqStr(),
    storageBackend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildYearlyIndex = defineCreateObjectAction({
  objectType: objIndexEntry,
  apiName: "rebuild-yearly-index",
  displayName: "Rebuild Yearly Index",
  description: "Regenerate IndexEntry records for a given session year from the current StatuteAct population.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actId: reqStr(),
    displayOrder: reqInt(),
    searchKeywords: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
