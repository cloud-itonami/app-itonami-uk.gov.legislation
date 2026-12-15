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
  description: "Common governed interface for cloud-itonami/app-itonami-uk.gov.legislation under ADR-2608130100 and ADR-0093.",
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

export const objStatuteAct = defineObject({
  apiName: "StatuteAct",
  displayName: "Public General Act",
  pluralDisplayName: "Public General Acts",
  description: "A single UK Public General Act (ukpga) identified by year and number, containing the full CLML text with amendments reflected.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    year: int(),
    actNumber: int(),
    shortTitle: str(),
    xmlPath: str(),
    byteSize: int(),
    sha256: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmendmentRelation = defineObject({
  apiName: "AmendmentRelation",
  displayName: "Amendment Edge",
  pluralDisplayName: "Amendment Edges",
  description: "A directed relationship where one Act amends another, derived from Commentary Type=F footnotes in CLML.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    amendingActId: str(),
    amendedActId: str(),
    amendmentType: str(),
    footnoteRef: str(),
    isConsequential: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationRelation = defineObject({
  apiName: "CitationRelation",
  displayName: "Citation Edge",
  pluralDisplayName: "Citation Edges",
  description: "A directed relationship where one Act cites another, excluding amendment citations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citingActId: str(),
    citedActId: str(),
    citationUri: str(),
    sectionRef: str(),
    contextType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYearlyFeed = defineObject({
  apiName: "YearlyFeed",
  displayName: "Annual Feed",
  pluralDisplayName: "Annual Feeds",
  description: "An Atom feed containing metadata for all Public General Acts enacted in a given year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    year: int(),
    actCount: int(),
    xmlPath: str(),
    sha256: str(),
    isComplete: bool(),
    lastFetched: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A record in the source catalog mapping each file to its SHA-256 checksum for integrity verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sha256: str(),
    fileType: str(),
    storageBackend: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "An entry in the laws.edn or relations.edn index providing navigational metadata for consumer-facing queries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actId: str(),
    indexType: str(),
    title: str(),
    year: int(),
    relationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkContainsAct = defineLink({
  apiName: "containsAct",
  one: {
    object: objYearlyFeed,
    metadata: {
      apiName: "acts",
      displayName: "acts",
      pluralDisplayName: "acts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "feed",
      displayName: "feed",
      pluralDisplayName: "feed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogsFile = defineLink({
  apiName: "catalogsFile",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "catalogedAct",
      displayName: "catalogedAct",
      pluralDisplayName: "catalogedAct",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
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
      apiName: "indexedAct",
      displayName: "indexedAct",
      pluralDisplayName: "indexedAct",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteAct,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestActXml = defineCreateObjectAction({
  objectType: objStatuteAct,
  apiName: "ingest-act-xml",
  displayName: "Ingest Act XML",
  description: "Parse a CLML XML file from raw/acts/ and create or update a StatuteAct object with extracted metadata and checksum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    year: reqInt(),
    actNumber: reqInt(),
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
  description: "Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each amendment citation found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    amendingActId: reqStr(),
    amendedActId: reqStr(),
    amendmentType: reqStr(),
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
  description: "Scan non-amendment Citation URIs in an Act's CLML and create CitationRelation objects for each citation found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citingActId: reqStr(),
    citedActId: reqStr(),
    citationUri: reqStr(),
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
  description: "Recompute SHA-256 checksums for all files and compare against the source catalog, flagging any mismatches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sha256: reqStr(),
    fileType: reqStr(),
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
  description: "Regenerate index entries in laws.edn or relations.edn from the current state of all StatuteAct objects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actId: reqStr(),
    indexType: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
