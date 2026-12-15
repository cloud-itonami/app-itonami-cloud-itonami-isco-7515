import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordGradeResult {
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
    flavorProfile: {
      displayName: 'FlavorProfile';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passThreshold: {
      displayName: 'PassThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    resultId: {
      displayName: 'ResultId';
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
   * Log the sensory evaluation score and pass/fail outcome for a tasting session.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flavorProfile: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly passThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly resultId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the sensory evaluation score and pass/fail outcome for a tasting session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordGradeResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordGradeResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the sensory evaluation score and pass/fail outcome for a tasting session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flavorProfile
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"double">} [passThreshold]
 * @param {ActionParam.PrimitiveType<"string">} resultId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordGradeResult extends ActionDefinition<recordGradeResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordGradeResult';
    description: 'Log the sensory evaluation score and pass/fail outcome for a tasting session.';
    displayName: 'Record Grade Result';
    modifiedEntities: {
      GradeResult: {
        created: true;
        modified: false;
      };
    };
    parameters: recordGradeResult.ParamsDefinition;
    rid: 'ri.action.record-grade-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-grade-result';

    signatures: recordGradeResult.Signatures;
  };
  apiName: 'recordGradeResult';
  type: 'action';
  unsanitizedApiName: 'record-grade-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordGradeResult: recordGradeResult = {
  apiName: 'recordGradeResult',
  type: 'action',
  unsanitizedApiName: 'record-grade-result',
  osdkMetadata: $osdkMetadata,
};
