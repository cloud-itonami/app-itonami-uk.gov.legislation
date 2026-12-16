<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-uk.gov.legislation — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-uk-gov-legislation-v1`
- **Display Name**: UK Public General Acts Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ukLegislationActsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ukLegislationActsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `StatuteAct` (PK: `entityId`) — A single UK Public General Act (ukpga) with its full CLML text, year, and chapter number.
- `AmendmentRelation` (PK: `entityId`) — A directed edge indicating that one Act textually amends another, derived from Commentary Type=F footnotes in CLML.
- `CitationRelation` (PK: `entityId`) — A directed edge indicating that one Act cites or references another, excluding amendment citations.
- `SourceCatalogEntry` (PK: `entityId`) — A catalog record tracking the SHA-256 digest and storage location of each raw source file.
- `YearlyFeed` (PK: `entityId`) — An Atom feed entry representing all Acts published in a given parliamentary session year.
- `IndexEntry` (PK: `entityId`) — A consumer-facing index record linking an Act to its key metadata for navigation and discovery.
