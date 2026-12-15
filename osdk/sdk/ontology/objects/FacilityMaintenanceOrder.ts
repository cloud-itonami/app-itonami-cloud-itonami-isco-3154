import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EquipmentAnomalyFlag } from './EquipmentAnomalyFlag.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FacilityMaintenanceOrder {
  export type PropertyKeys =
    | 'anomalyFlagId'
    | 'assignedTechnicianId'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedDurationHours'
    | 'executionMode'
    | 'facilityId'
    | 'governanceStatus'
    | 'governorApprovalStatus'
    | 'isCompleted'
    | 'maintenanceOrderId'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anomalyFlags: $SingleLinkAccessor<EquipmentAnomalyFlag>;
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnomalyFlagId'
     */
    readonly anomalyFlagId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignedTechnicianId'
     */
    readonly assignedTechnicianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationHours'
     */
    readonly estimatedDurationHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApprovalStatus'
     */
    readonly governorApprovalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceOrderId'
     */
    readonly maintenanceOrderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FacilityMaintenanceOrder, FacilityMaintenanceOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FacilityMaintenanceOrder.Props = keyof FacilityMaintenanceOrder.Props,
  > = $Osdk.Instance<FacilityMaintenanceOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FacilityMaintenanceOrder.Props = keyof FacilityMaintenanceOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FacilityMaintenanceOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FacilityMaintenanceOrder';
  primaryKeyApiName: 'maintenanceOrderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FacilityMaintenanceOrder.ObjectSet;
    props: FacilityMaintenanceOrder.Props;
    linksType: FacilityMaintenanceOrder.Links;
    strictProps: FacilityMaintenanceOrder.StrictProps;
    requiredProps: 'maintenanceOrderId';
    apiName: 'FacilityMaintenanceOrder';
    description: 'Administrative work order for facility maintenance coordination, tracking equipment servicing and infrastructure upkeep.';
    displayName: 'Facility Maintenance Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      anomalyFlags: $ObjectMetadata.Link<EquipmentAnomalyFlag, false>;
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'maintenanceOrderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnomalyFlagId'
       */
      anomalyFlagId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignedTechnicianId'
       */
      assignedTechnicianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationHours'
       */
      estimatedDurationHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApprovalStatus'
       */
      governorApprovalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceOrderId'
       */
      maintenanceOrderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FacilityMaintenanceOrder';
    status: 'ACTIVE';
    titleProperty: 'maintenanceOrderId';
    type: 'object';
    visibility: undefined;
  };
}

export const FacilityMaintenanceOrder = {
  type: 'object',
  apiName: 'FacilityMaintenanceOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'maintenanceOrderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FacilityMaintenanceOrder',
  },
} satisfies FacilityMaintenanceOrder & { internalDoNotUseMetadata: { rid: string } } as FacilityMaintenanceOrder;
