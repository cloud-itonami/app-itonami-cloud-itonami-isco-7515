import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSampleIntake {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isPerishable: {
      displayName: 'IsPerishable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originatorName: {
      displayName: 'OriginatorName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productCategory: {
      displayName: 'ProductCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleId: {
      displayName: 'SampleId';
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
   * Create a new sample intake record when a food or beverage sample arrives at the facility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isPerishable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originatorName?: ActionParam.PrimitiveType<'string'> | null;

    readonly productCategory: ActionParam.PrimitiveType<'string'>;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new sample intake record when a food or beverage sample arrives at the facility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSampleIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSampleIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new sample intake record when a food or beverage sample arrives at the facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isPerishable]
 * @param {ActionParam.PrimitiveType<"string">} [originatorName]
 * @param {ActionParam.PrimitiveType<"string">} productCategory
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSampleIntake extends ActionDefinition<logSampleIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSampleIntake';
    description: 'Create a new sample intake record when a food or beverage sample arrives at the facility.';
    displayName: 'Log Sample Intake';
    modifiedEntities: {
      SampleIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSampleIntake.ParamsDefinition;
    rid: 'ri.action.log-sample-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sample-intake';

    signatures: logSampleIntake.Signatures;
  };
  apiName: 'logSampleIntake';
  type: 'action';
  unsanitizedApiName: 'log-sample-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSampleIntake: logSampleIntake = {
  apiName: 'logSampleIntake',
  type: 'action',
  unsanitizedApiName: 'log-sample-intake',
  osdkMetadata: $osdkMetadata,
};
