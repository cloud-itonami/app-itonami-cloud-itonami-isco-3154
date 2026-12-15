import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTrainingCompletion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentScore: {
      displayName: 'AssessmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    completionDate: {
      displayName: 'CompletionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    courseCode: {
      displayName: 'CourseCode';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoverId: {
      displayName: 'HandoverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCertified: {
      displayName: 'IsCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    personnelId: {
      displayName: 'PersonnelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trainingRecordId: {
      displayName: 'TrainingRecordId';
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
   * Logs a training completion event with assessment score and certification status. Triggers an audit ledger entry for traceability.
   */
  export interface Params {
    readonly assessmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly completionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly courseCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly personnelId: ActionParam.PrimitiveType<'string'>;

    readonly trainingRecordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a training completion event with assessment score and certification status. Triggers an audit ledger entry for traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTrainingCompletion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTrainingCompletion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a training completion event with assessment score and certification status. Triggers an audit ledger entry for traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [assessmentScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} completionDate
 * @param {ActionParam.PrimitiveType<"string">} courseCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [handoverId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCertified]
 * @param {ActionParam.PrimitiveType<"string">} personnelId
 * @param {ActionParam.PrimitiveType<"string">} trainingRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTrainingCompletion extends ActionDefinition<recordTrainingCompletion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTrainingCompletion';
    description: 'Logs a training completion event with assessment score and certification status. Triggers an audit ledger entry for traceability.';
    displayName: 'Record Training Completion';
    modifiedEntities: {
      ControllerTrainingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTrainingCompletion.ParamsDefinition;
    rid: 'ri.action.record-training-completion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-training-completion';

    signatures: recordTrainingCompletion.Signatures;
  };
  apiName: 'recordTrainingCompletion';
  type: 'action';
  unsanitizedApiName: 'record-training-completion';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTrainingCompletion: recordTrainingCompletion = {
  apiName: 'recordTrainingCompletion',
  type: 'action',
  unsanitizedApiName: 'record-training-completion',
  osdkMetadata: $osdkMetadata,
};
