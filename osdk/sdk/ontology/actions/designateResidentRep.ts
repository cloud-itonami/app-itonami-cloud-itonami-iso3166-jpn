import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace designateResidentRep {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    designationDate: {
      displayName: 'DesignationDate';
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
      nullable: true;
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
    isDesignated: {
      displayName: 'IsDesignated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    qualificationLevel: {
      displayName: 'QualificationLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repId: {
      displayName: 'RepId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repName: {
      displayName: 'RepName';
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
   * Formally designate a Japanese-resident representative for the operator to satisfy the 日本居住代理人 requirement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly designationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDesignated: ActionParam.PrimitiveType<'boolean'>;

    readonly qualificationLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly repId: ActionParam.PrimitiveType<'string'>;

    readonly repName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Formally designate a Japanese-resident representative for the operator to satisfy the 日本居住代理人 requirement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: designateResidentRep.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<designateResidentRep.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Formally designate a Japanese-resident representative for the operator to satisfy the 日本居住代理人 requirement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} designationDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDesignated
 * @param {ActionParam.PrimitiveType<"string">} [qualificationLevel]
 * @param {ActionParam.PrimitiveType<"string">} repId
 * @param {ActionParam.PrimitiveType<"string">} repName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface designateResidentRep extends ActionDefinition<designateResidentRep.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'designateResidentRep';
    description: 'Formally designate a Japanese-resident representative for the operator to satisfy the 日本居住代理人 requirement.';
    displayName: 'Designate Resident Representative';
    modifiedEntities: {
      ResidentRepresentative: {
        created: true;
        modified: false;
      };
    };
    parameters: designateResidentRep.ParamsDefinition;
    rid: 'ri.action.designate-resident-rep';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'designate-resident-rep';

    signatures: designateResidentRep.Signatures;
  };
  apiName: 'designateResidentRep';
  type: 'action';
  unsanitizedApiName: 'designate-resident-rep';
  osdkMetadata: typeof $osdkMetadata;
}

export const designateResidentRep: designateResidentRep = {
  apiName: 'designateResidentRep',
  type: 'action',
  unsanitizedApiName: 'designate-resident-rep',
  osdkMetadata: $osdkMetadata,
};
