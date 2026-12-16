export const REPO_FULL_NAME = "cloud-itonami/app-itonami-uk.gov.legislation" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-uk-gov-legislation-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uklegislationacts" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUkGovLegislation" as const;
export const ONTOLOGY_DISPLAY_NAME = "UK Public General Acts Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving, indexing, and tracing UK Public General Acts (ukpga) from legislation.gov.uk, including amendment and citation relationships between statutes." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ukLegislationActsToRepositoryAnchor",
    "fromObject": "StatuteAct",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ukLegislationActsToCanonicalParent",
    "fromObject": "StatuteAct",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/uk-legislation-acts-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatuteAct": "entityId",
  "AmendmentRelation": "entityId",
  "CitationRelation": "entityId",
  "SourceCatalogEntry": "entityId",
  "YearlyFeed": "entityId",
  "IndexEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-act-xml": {
    "objectType": "StatuteAct",
    "primaryKey": "entityId"
  },
  "extract-amendment-edges": {
    "objectType": "AmendmentRelation",
    "primaryKey": "entityId"
  },
  "extract-citation-edges": {
    "objectType": "CitationRelation",
    "primaryKey": "entityId"
  },
  "verify-source-catalog": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "rebuild-yearly-index": {
    "objectType": "IndexEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
