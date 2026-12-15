import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ControllerTrainingRecord } from './ControllerTrainingRecord.js';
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

export namespace ShiftHandoverRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'handoverId'
    | 'handoverTimestamp'
    | 'incomingOfficerId'
    | 'isGovernorApproved'
    | 'operationalNotes'
    | 'outgoingOfficerId'
    | 'pendingItemsCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly trainingRecords: ControllerTrainingRecord.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandoverId'
     */
    readonly handoverId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HandoverTimestamp'
     */
    readonly handoverTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncomingOfficerId'
     */
    readonly incomingOfficerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsGovernorApproved'
     */
    readonly isGovernorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalNotes'
     */
    readonly operationalNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutgoingOfficerId'
     */
    readonly outgoingOfficerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PendingItemsCount'
     */
    readonly pendingItemsCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShiftHandoverRecord, ShiftHandoverRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiftHandoverRecord.Props = keyof ShiftHandoverRecord.Props,
  > = $Osdk.Instance<ShiftHandoverRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShiftHandoverRecord.Props = keyof ShiftHandoverRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShiftHandoverRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShiftHandoverRecord';
  primaryKeyApiName: 'handoverId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShiftHandoverRecord.ObjectSet;
    props: ShiftHandoverRecord.Props;
    linksType: ShiftHandoverRecord.Links;
    strictProps: ShiftHandoverRecord.StrictProps;
    requiredProps: 'handoverId';
    apiName: 'ShiftHandoverRecord';
    description: 'Administrative documentation of shift transitions between ATC support personnel, capturing operational notes and pending items without touching real-time control.';
    displayName: 'Shift Handover Record';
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
      trainingRecords: $ObjectMetadata.Link<ControllerTrainingRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handoverId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoverId'
       */
      handoverId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoverTimestamp'
       */
      handoverTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncomingOfficerId'
       */
      incomingOfficerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsGovernorApproved'
       */
      isGovernorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalNotes'
       */
      operationalNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutgoingOfficerId'
       */
      outgoingOfficerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PendingItemsCount'
       */
      pendingItemsCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ShiftHandoverRecord';
    status: 'ACTIVE';
    titleProperty: 'handoverId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShiftHandoverRecord = {
  type: 'object',
  apiName: 'ShiftHandoverRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handoverId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShiftHandoverRecord',
  },
} satisfies ShiftHandoverRecord & { internalDoNotUseMetadata: { rid: string } } as ShiftHandoverRecord;
