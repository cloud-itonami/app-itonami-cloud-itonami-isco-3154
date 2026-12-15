import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitShiftHandover {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoverId: {
      displayName: 'HandoverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoverTimestamp: {
      displayName: 'HandoverTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    incomingOfficerId: {
      displayName: 'IncomingOfficerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGovernorApproved: {
      displayName: 'IsGovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationalNotes: {
      displayName: 'OperationalNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outgoingOfficerId: {
      displayName: 'OutgoingOfficerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pendingItemsCount: {
      displayName: 'PendingItemsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates a new shift handover record and routes it to the ATC Support Governor for approval. The governor verifies that no safety-critical operational content is included.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoverId: ActionParam.PrimitiveType<'string'>;

    readonly handoverTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly incomingOfficerId: ActionParam.PrimitiveType<'string'>;

    readonly isGovernorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationalNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly outgoingOfficerId: ActionParam.PrimitiveType<'string'>;

    readonly pendingItemsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new shift handover record and routes it to the ATC Support Governor for approval. The governor verifies that no safety-critical operational content is included.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitShiftHandover.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitShiftHandover.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new shift handover record and routes it to the ATC Support Governor for approval. The governor verifies that no safety-critical operational content is included.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoverId
 * @param {ActionParam.PrimitiveType<"timestamp">} handoverTimestamp
 * @param {ActionParam.PrimitiveType<"string">} incomingOfficerId
 * @param {ActionParam.PrimitiveType<"boolean">} [isGovernorApproved]
 * @param {ActionParam.PrimitiveType<"string">} [operationalNotes]
 * @param {ActionParam.PrimitiveType<"string">} outgoingOfficerId
 * @param {ActionParam.PrimitiveType<"integer">} [pendingItemsCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitShiftHandover extends ActionDefinition<submitShiftHandover.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitShiftHandover';
    description: 'Creates a new shift handover record and routes it to the ATC Support Governor for approval. The governor verifies that no safety-critical operational content is included.';
    displayName: 'Submit Shift Handover';
    modifiedEntities: {
      ShiftHandoverRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitShiftHandover.ParamsDefinition;
    rid: 'ri.action.submit-shift-handover';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-shift-handover';

    signatures: submitShiftHandover.Signatures;
  };
  apiName: 'submitShiftHandover';
  type: 'action';
  unsanitizedApiName: 'submit-shift-handover';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitShiftHandover: submitShiftHandover = {
  apiName: 'submitShiftHandover',
  type: 'action',
  unsanitizedApiName: 'submit-shift-handover',
  osdkMetadata: $osdkMetadata,
};
