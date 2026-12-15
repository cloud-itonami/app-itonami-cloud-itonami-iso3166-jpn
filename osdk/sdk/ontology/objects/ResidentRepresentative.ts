import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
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

export namespace ResidentRepresentative {
  export type PropertyKeys =
    | 'createdAt'
    | 'designationDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDesignated'
    | 'qualificationLevel'
    | 'repId'
    | 'repName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operator: $SingleLinkAccessor<OperatorEntity>;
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
     *   display name: 'DesignationDate'
     */
    readonly designationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsDesignated'
     */
    readonly isDesignated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QualificationLevel'
     */
    readonly qualificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepId'
     */
    readonly repId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepName'
     */
    readonly repName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ResidentRepresentative, ResidentRepresentative.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResidentRepresentative.Props = keyof ResidentRepresentative.Props,
  > = $Osdk.Instance<ResidentRepresentative, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResidentRepresentative.Props = keyof ResidentRepresentative.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResidentRepresentative extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResidentRepresentative';
  primaryKeyApiName: 'repId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResidentRepresentative.ObjectSet;
    props: ResidentRepresentative.Props;
    linksType: ResidentRepresentative.Links;
    strictProps: ResidentRepresentative.StrictProps;
    requiredProps: 'repId';
    apiName: 'ResidentRepresentative';
    description: 'A Japanese-resident individual or entity designated to act on behalf of a foreign operator for regulatory filings (全省庁統一資格 / 日本居住代理人).';
    displayName: 'Resident Representative';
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
      operator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'repId';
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
       *   display name: 'DesignationDate'
       */
      designationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDesignated'
       */
      isDesignated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QualificationLevel'
       */
      qualificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepId'
       */
      repId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepName'
       */
      repName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ResidentRepresentative';
    status: 'ACTIVE';
    titleProperty: 'repId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResidentRepresentative = {
  type: 'object',
  apiName: 'ResidentRepresentative',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'repId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResidentRepresentative',
  },
} satisfies ResidentRepresentative & { internalDoNotUseMetadata: { rid: string } } as ResidentRepresentative;
