import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAccessRequest {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    justification: {
      displayName: 'Justification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requesterClearanceLevel: {
      displayName: 'RequesterClearanceLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetRecordId: {
      displayName: 'TargetRecordId';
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
   * Creates a new access request against a clerical record, evaluated against the requester's clearance ordinal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly justification: ActionParam.PrimitiveType<'string'>;

    readonly requesterClearanceLevel: ActionParam.PrimitiveType<'integer'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetRecordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new access request against a clerical record, evaluated against the requester's clearance ordinal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAccessRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAccessRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new access request against a clerical record, evaluated against the requester's clearance ordinal.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} justification
 * @param {ActionParam.PrimitiveType<"integer">} requesterClearanceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} targetRecordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAccessRequest extends ActionDefinition<submitAccessRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAccessRequest';
    description: "Creates a new access request against a clerical record, evaluated against the requester's clearance ordinal.";
    displayName: 'Submit Access Request';
    modifiedEntities: {
      AccessRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAccessRequest.ParamsDefinition;
    rid: 'ri.action.submit-access-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-access-request';

    signatures: submitAccessRequest.Signatures;
  };
  apiName: 'submitAccessRequest';
  type: 'action';
  unsanitizedApiName: 'submit-access-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAccessRequest: submitAccessRequest = {
  apiName: 'submitAccessRequest',
  type: 'action',
  unsanitizedApiName: 'submit-access-request',
  osdkMetadata: $osdkMetadata,
};
