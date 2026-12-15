import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueMaintenanceOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlagId: {
      displayName: 'AnomalyFlagId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    assignedTechnicianId: {
      displayName: 'AssignedTechnicianId';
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
    estimatedDurationHours: {
      displayName: 'EstimatedDurationHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    facilityId: {
      displayName: 'FacilityId';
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
    governorApprovalStatus: {
      displayName: 'GovernorApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceOrderId: {
      displayName: 'MaintenanceOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates a facility maintenance work order linked to an equipment anomaly flag. Requires governor approval before assignment.
   */
  export interface Params {
    readonly anomalyFlagId?: ActionParam.PrimitiveType<'string'> | null;

    readonly assignedTechnicianId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceOrderId: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a facility maintenance work order linked to an equipment anomaly flag. Requires governor approval before assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueMaintenanceOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueMaintenanceOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a facility maintenance work order linked to an equipment anomaly flag. Requires governor approval before assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [anomalyFlagId]
 * @param {ActionParam.PrimitiveType<"string">} assignedTechnicianId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedDurationHours]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} maintenanceOrderId
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueMaintenanceOrder extends ActionDefinition<issueMaintenanceOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueMaintenanceOrder';
    description: 'Creates a facility maintenance work order linked to an equipment anomaly flag. Requires governor approval before assignment.';
    displayName: 'Issue Maintenance Order';
    modifiedEntities: {
      FacilityMaintenanceOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: issueMaintenanceOrder.ParamsDefinition;
    rid: 'ri.action.issue-maintenance-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-maintenance-order';

    signatures: issueMaintenanceOrder.Signatures;
  };
  apiName: 'issueMaintenanceOrder';
  type: 'action';
  unsanitizedApiName: 'issue-maintenance-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueMaintenanceOrder: issueMaintenanceOrder = {
  apiName: 'issueMaintenanceOrder',
  type: 'action',
  unsanitizedApiName: 'issue-maintenance-order',
  osdkMetadata: $osdkMetadata,
};
