import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractCitationEdges {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citationContext: {
      displayName: 'CitationContext';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citationUri: {
      displayName: 'CitationUri';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citedActId: {
      displayName: 'CitedActId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citingActId: {
      displayName: 'CitingActId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Scan all Citation elements in an Act's CLML and create CitationRelation objects, excluding those already classified as amendments.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly citationContext: ActionParam.PrimitiveType<'string'>;

    readonly citationUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly citedActId: ActionParam.PrimitiveType<'string'>;

    readonly citingActId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scan all Citation elements in an Act's CLML and create CitationRelation objects, excluding those already classified as amendments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractCitationEdges.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractCitationEdges.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Scan all Citation elements in an Act's CLML and create CitationRelation objects, excluding those already classified as amendments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} citationContext
 * @param {ActionParam.PrimitiveType<"string">} [citationUri]
 * @param {ActionParam.PrimitiveType<"string">} citedActId
 * @param {ActionParam.PrimitiveType<"string">} citingActId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractCitationEdges extends ActionDefinition<extractCitationEdges.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractCitationEdges';
    description: "Scan all Citation elements in an Act's CLML and create CitationRelation objects, excluding those already classified as amendments.";
    displayName: 'Extract Citation Edges';
    modifiedEntities: {
      CitationRelation: {
        created: true;
        modified: false;
      };
    };
    parameters: extractCitationEdges.ParamsDefinition;
    rid: 'ri.action.extract-citation-edges';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-citation-edges';

    signatures: extractCitationEdges.Signatures;
  };
  apiName: 'extractCitationEdges';
  type: 'action';
  unsanitizedApiName: 'extract-citation-edges';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractCitationEdges: extractCitationEdges = {
  apiName: 'extractCitationEdges',
  type: 'action',
  unsanitizedApiName: 'extract-citation-edges',
  osdkMetadata: $osdkMetadata,
};
