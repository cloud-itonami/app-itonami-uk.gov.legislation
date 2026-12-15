import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildYearlyIndex {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actId: {
      displayName: 'ActId';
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
    indexType: {
      displayName: 'IndexType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationCount: {
      displayName: 'RelationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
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
    year: {
      displayName: 'Year';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Regenerate index entries in laws.edn or relations.edn from the current state of all StatuteAct objects.
   */
  export interface Params {
    readonly actId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexType: ActionParam.PrimitiveType<'string'>;

    readonly relationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly year?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Regenerate index entries in laws.edn or relations.edn from the current state of all StatuteAct objects.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildYearlyIndex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildYearlyIndex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Regenerate index entries in laws.edn or relations.edn from the current state of all StatuteAct objects.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indexType
 * @param {ActionParam.PrimitiveType<"integer">} [relationCount]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [year]
 */
export interface rebuildYearlyIndex extends ActionDefinition<rebuildYearlyIndex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildYearlyIndex';
    description: 'Regenerate index entries in laws.edn or relations.edn from the current state of all StatuteAct objects.';
    displayName: 'Rebuild Yearly Index';
    modifiedEntities: {
      IndexEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildYearlyIndex.ParamsDefinition;
    rid: 'ri.action.rebuild-yearly-index';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-yearly-index';

    signatures: rebuildYearlyIndex.Signatures;
  };
  apiName: 'rebuildYearlyIndex';
  type: 'action';
  unsanitizedApiName: 'rebuild-yearly-index';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildYearlyIndex: rebuildYearlyIndex = {
  apiName: 'rebuildYearlyIndex',
  type: 'action',
  unsanitizedApiName: 'rebuild-yearly-index',
  osdkMetadata: $osdkMetadata,
};
