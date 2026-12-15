import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorPolicy {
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
    enforcementLevel: {
      displayName: 'EnforcementLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeExclusions: {
      displayName: 'ScopeExclusions';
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
   * Activates a new version of the ATC Support Governor policy, updating scope exclusions and enforcement rules.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementLevel: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly scopeExclusions: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a new version of the ATC Support Governor policy, updating scope exclusions and enforcement rules.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a new version of the ATC Support Governor policy, updating scope exclusions and enforcement rules.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} enforcementLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"string">} scopeExclusions
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorPolicy extends ActionDefinition<approveGovernorPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorPolicy';
    description: 'Activates a new version of the ATC Support Governor policy, updating scope exclusions and enforcement rules.';
    displayName: 'Approve Governor Policy';
    modifiedEntities: {
      AtcSupportGovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorPolicy.ParamsDefinition;
    rid: 'ri.action.approve-governor-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-policy';

    signatures: approveGovernorPolicy.Signatures;
  };
  apiName: 'approveGovernorPolicy';
  type: 'action';
  unsanitizedApiName: 'approve-governor-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorPolicy: approveGovernorPolicy = {
  apiName: 'approveGovernorPolicy',
  type: 'action',
  unsanitizedApiName: 'approve-governor-policy',
  osdkMetadata: $osdkMetadata,
};
