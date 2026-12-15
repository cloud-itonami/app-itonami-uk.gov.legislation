import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractAmendmentEdges {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amendedActId: {
      displayName: 'AmendedActId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amendingActId: {
      displayName: 'AmendingActId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    amendmentType: {
      displayName: 'AmendmentType';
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
    footnoteRef: {
      displayName: 'FootnoteRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConsequential: {
      displayName: 'IsConsequential';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each amendment citation found.
   */
  export interface Params {
    readonly amendedActId: ActionParam.PrimitiveType<'string'>;

    readonly amendingActId: ActionParam.PrimitiveType<'string'>;

    readonly amendmentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly footnoteRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsequential?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each amendment citation found.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractAmendmentEdges.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractAmendmentEdges.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each amendment citation found.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} amendedActId
 * @param {ActionParam.PrimitiveType<"string">} amendingActId
 * @param {ActionParam.PrimitiveType<"string">} amendmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [footnoteRef]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsequential]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractAmendmentEdges extends ActionDefinition<extractAmendmentEdges.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractAmendmentEdges';
    description: "Scan Commentary Type=F footnotes in an Act's CLML and create AmendmentRelation objects for each amendment citation found.";
    displayName: 'Extract Amendment Edges';
    modifiedEntities: {
      AmendmentRelation: {
        created: true;
        modified: false;
      };
    };
    parameters: extractAmendmentEdges.ParamsDefinition;
    rid: 'ri.action.extract-amendment-edges';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-amendment-edges';

    signatures: extractAmendmentEdges.Signatures;
  };
  apiName: 'extractAmendmentEdges';
  type: 'action';
  unsanitizedApiName: 'extract-amendment-edges';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractAmendmentEdges: extractAmendmentEdges = {
  apiName: 'extractAmendmentEdges',
  type: 'action',
  unsanitizedApiName: 'extract-amendment-edges',
  osdkMetadata: $osdkMetadata,
};
