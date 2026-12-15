import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessJurisdiction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingId: {
      displayName: 'FilingId';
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
    jpnCode: {
      displayName: 'JpnCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAssessedAt: {
      displayName: 'LastAssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    localContentRuleCount: {
      displayName: 'LocalContentRuleCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    prefectureName: {
      displayName: 'PrefectureName';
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
  };

  /**
   * Run the jurisdiction assessment to identify applicable local-content rules, tax obligations, and registration requirements.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jpnCode: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly lastAssessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly localContentRuleCount: ActionParam.PrimitiveType<'integer'>;

    readonly prefectureName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the jurisdiction assessment to identify applicable local-content rules, tax obligations, and registration requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessJurisdiction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessJurisdiction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the jurisdiction assessment to identify applicable local-content rules, tax obligations, and registration requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jpnCode
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessedAt]
 * @param {ActionParam.PrimitiveType<"integer">} localContentRuleCount
 * @param {ActionParam.PrimitiveType<"string">} prefectureName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessJurisdiction extends ActionDefinition<assessJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessJurisdiction';
    description: 'Run the jurisdiction assessment to identify applicable local-content rules, tax obligations, and registration requirements.';
    displayName: 'Assess Jurisdiction';
    modifiedEntities: {
      JurisdictionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assessJurisdiction.ParamsDefinition;
    rid: 'ri.action.assess-jurisdiction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-jurisdiction';

    signatures: assessJurisdiction.Signatures;
  };
  apiName: 'assessJurisdiction';
  type: 'action';
  unsanitizedApiName: 'assess-jurisdiction';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessJurisdiction: assessJurisdiction = {
  apiName: 'assessJurisdiction',
  type: 'action',
  unsanitizedApiName: 'assess-jurisdiction',
  osdkMetadata: $osdkMetadata,
};
