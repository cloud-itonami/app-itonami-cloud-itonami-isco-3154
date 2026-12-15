import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShiftHandoverRecord } from './ShiftHandoverRecord.js';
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

export namespace ControllerTrainingRecord {
  export type PropertyKeys =
    | 'assessmentScore'
    | 'completionDate'
    | 'courseCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'governanceStatus'
    | 'handoverId'
    | 'isCertified'
    | 'personnelId'
    | 'trainingRecordId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: AuditLedgerEntry.ObjectSet;
    readonly handoverRecords: $SingleLinkAccessor<ShiftHandoverRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentScore'
     */
    readonly assessmentScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletionDate'
     */
    readonly completionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CourseCode'
     */
    readonly courseCode: $PropType['string'] | undefined;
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
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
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
    readonly handoverId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCertified'
     */
    readonly isCertified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PersonnelId'
     */
    readonly personnelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrainingRecordId'
     */
    readonly trainingRecordId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ControllerTrainingRecord, ControllerTrainingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControllerTrainingRecord.Props = keyof ControllerTrainingRecord.Props,
  > = $Osdk.Instance<ControllerTrainingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ControllerTrainingRecord.Props = keyof ControllerTrainingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ControllerTrainingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ControllerTrainingRecord';
  primaryKeyApiName: 'trainingRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ControllerTrainingRecord.ObjectSet;
    props: ControllerTrainingRecord.Props;
    linksType: ControllerTrainingRecord.Links;
    strictProps: ControllerTrainingRecord.StrictProps;
    requiredProps: 'trainingRecordId';
    apiName: 'ControllerTrainingRecord';
    description: 'Administrative record of training completion, certification status, and competency assessments for ATC support personnel.';
    displayName: 'Controller Training Record';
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
      auditEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      handoverRecords: $ObjectMetadata.Link<ShiftHandoverRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'trainingRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentScore'
       */
      assessmentScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletionDate'
       */
      completionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CourseCode'
       */
      courseCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      handoverId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCertified'
       */
      isCertified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PersonnelId'
       */
      personnelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrainingRecordId'
       */
      trainingRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ControllerTrainingRecord';
    status: 'ACTIVE';
    titleProperty: 'trainingRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ControllerTrainingRecord = {
  type: 'object',
  apiName: 'ControllerTrainingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'trainingRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ControllerTrainingRecord',
  },
} satisfies ControllerTrainingRecord & { internalDoNotUseMetadata: { rid: string } } as ControllerTrainingRecord;
