import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestActXml {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actNumber: {
      displayName: 'ActNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    sha256: {
      displayName: 'Sha256';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shortTitle: {
      displayName: 'ShortTitle';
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
    xmlPath: {
      displayName: 'XmlPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    year: {
      displayName: 'Year';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Parse a CLML XML file from raw/acts/ and create or update a StatuteAct object with extracted metadata and checksum.
   */
  export interface Params {
    readonly actNumber: ActionParam.PrimitiveType<'integer'>;

    readonly byteSize?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly shortTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xmlPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly year: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Parse a CLML XML file from raw/acts/ and create or update a StatuteAct object with extracted metadata and checksum.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestActXml.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestActXml.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Parse a CLML XML file from raw/acts/ and create or update a StatuteAct object with extracted metadata and checksum.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} actNumber
 * @param {ActionParam.PrimitiveType<"integer">} [byteSize]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [sha256]
 * @param {ActionParam.PrimitiveType<"string">} shortTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [xmlPath]
 * @param {ActionParam.PrimitiveType<"integer">} year
 */
export interface ingestActXml extends ActionDefinition<ingestActXml.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestActXml';
    description: 'Parse a CLML XML file from raw/acts/ and create or update a StatuteAct object with extracted metadata and checksum.';
    displayName: 'Ingest Act XML';
    modifiedEntities: {
      StatuteAct: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestActXml.ParamsDefinition;
    rid: 'ri.action.ingest-act-xml';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-act-xml';

    signatures: ingestActXml.Signatures;
  };
  apiName: 'ingestActXml';
  type: 'action';
  unsanitizedApiName: 'ingest-act-xml';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestActXml: ingestActXml = {
  apiName: 'ingestActXml',
  type: 'action',
  unsanitizedApiName: 'ingest-act-xml',
  osdkMetadata: $osdkMetadata,
};
