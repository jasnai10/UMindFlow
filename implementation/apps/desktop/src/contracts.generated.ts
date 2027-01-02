/* Generado desde contracts/schemas/b00.schema.json. */

export type Identifier = string;
export type StableId = string;
export type OpenWorkspaceResponse =
  | {
      status: "success";
      data: {
        workspaceId: StableId;
        schemaVersion: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
        lastJobId?: StableId;
        notebookIds: StableId[];
      };
    }
  | ErrorResponse;
export type ErrorCode =
  | "INVALID_INPUT"
  | "ELEMENT_NOT_FOUND"
  | "ACCESS_DENIED"
  | "REVISION_CONFLICT"
  | "INVALID_RELATION"
  | "INVALID_STRUCTURE"
  | "STORAGE_FAILURE"
  | "DISK_SPACE_EXHAUSTED"
  | "PROVIDER_UNAVAILABLE"
  | "PROVIDER_RESPONSE_INVALID"
  | "OPERATION_CANCELLED"
  | "UNSUPPORTED_FORMAT"
  | "CONVERSION_LOSS"
  | "INCOMPATIBLE_SCHEMA"
  | "REQUEST_ID_REUSED";
export type LocationChoice =
  | {
      collectionId: StableId;
    }
  | {
      kind: CollectionKind;
      title: string;
    };
export type CollectionKind = "course" | "project" | "research" | "discipline";
export type SourceFormat = "typst" | "markdown" | "latex";
export type CreateNotebookResponse =
  | {
      status: "success";
      data: {
        notebookId: StableId;
        headRevisionId: null;
      };
    }
  | ErrorResponse;
export type GetNotebookResponse =
  | {
      status: "success";
      data: {
        notebookId: StableId;
        title: string;
        headRevisionId: StableId | null;
        snapshot: Snapshot | null;
        sourceFormat?: SourceFormat;
      };
    }
  | ErrorResponse;
export type Block =
  | {
      blockId: StableId;
      type: "paragraph";
      content: {
        text: string;
        styles?: LineStyle[];
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "heading";
      content: {
        level: 1 | 2 | 3;
        text: string;
        style?: TitleStyle;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "list";
      content: {
        /**
         * @minItems 1
         */
        items: [string, ...string[]];
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "equation";
      content: {
        format?: "latex" | "typst";
        source: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "image";
      content: {
        assetId: StableId;
        caption: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "note";
      content: {
        role: NoteRole;
        text: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    }
  | {
      blockId: StableId;
      type: "resource";
      content: {
        kind:
          | "code"
          | "table"
          | "link"
          | "audio"
          | "video"
          | "markdown"
          | "typst"
          | "latex";
        text: string;
        detail: string;
        start?: number;
        end?: number;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [StableId] | [StableId, StableId];
    };
export type NoteRole =
  | "definition"
  | "example"
  | "question"
  | "hypothesis"
  | "observation"
  | "reference";
export type Change =
  | {
      operation: "createSection";
      sectionId: LocalId;
      title: string;
      parentSectionId: SectionRef | null;
      index: number;
      isBody?: boolean;
      divisionId?: string;
    }
  | {
      operation: "moveSection";
      sectionId: SectionRef;
      parentSectionId: SectionRef | null;
      index: number;
    }
  | {
      operation: "insertBlock";
      sectionId: SectionRef;
      blockId: LocalId;
      index: number;
      newContent: NewContent;
    }
  | {
      operation: "replaceBlock";
      targetBlockId: SectionRef;
      newContent: NewContent;
    }
  | {
      operation: "renameSection";
      sectionId: SectionRef;
      title: string;
    }
  | {
      operation: "styleSection";
      sectionId: SectionRef;
      style: TitleStyle;
    }
  | {
      operation: "removeSection";
      sectionId: SectionRef;
    }
  | {
      operation: "moveBlock";
      targetBlockId: SectionRef;
      index: number;
      sectionId?: SectionRef;
    }
  | {
      operation: "removeBlock";
      targetBlockId: SectionRef;
    }
  | {
      operation: "splitBlock";
      targetBlockId: SectionRef;
      offset: number;
      leftBlockId: LocalId;
      rightBlockId: LocalId;
    }
  | {
      operation: "mergeBlocks";
      firstBlockId: SectionRef;
      secondBlockId: SectionRef;
      blockId: LocalId;
    }
  | {
      operation: "setLayout";
      layout: PageLayout;
    };
export type LocalId = string;
export type SectionRef = StableId | LocalId;
export type NewContent =
  | {
      type: "paragraph";
      text: string;
      styles?: LineStyle[];
    }
  | {
      type: "heading";
      level: 1 | 2 | 3;
      text: string;
      style?: TitleStyle;
    }
  | {
      type: "list";
      /**
       * @minItems 1
       */
      items: [string, ...string[]];
    }
  | {
      type: "equation";
      format?: "latex" | "typst";
      source: string;
    }
  | {
      type: "image";
      assetId: StableId;
      caption: string;
    }
  | {
      type: "note";
      role: NoteRole;
      text: string;
    }
  | {
      type: "resource";
      kind:
        | "code"
        | "table"
        | "link"
        | "audio"
        | "video"
        | "markdown"
        | "typst"
        | "latex";
      text: string;
      detail: string;
      start?: number;
      end?: number;
    };
export type CommitRevisionResponse =
  | {
      status: "success";
      data: {
        notebookId: StableId;
        revisionId: StableId;
        parentRevisionId: StableId | null;
        assignedIds: {
          [k: string]: StableId;
        };
      };
    }
  | ErrorResponse;
export type ListRevisionsResponse =
  | {
      status: "success";
      data: {
        revisions: Revision[];
      };
    }
  | ErrorResponse;
export type GetRevisionResponse =
  | {
      status: "success";
      data: {
        revision: Revision;
        snapshot: Snapshot;
      };
    }
  | ErrorResponse;
export type RestoreRevisionResponse =
  | {
      status: "success";
      data: {
        notebookId: StableId;
        revisionId: StableId;
        parentRevisionId: StableId;
        restoredFromRevisionId: StableId;
        snapshot: Snapshot;
      };
    }
  | ErrorResponse;
export type StartTestJobResponse =
  | {
      status: "success";
      data: {
        jobId: StableId;
        status: JobStatus;
      };
    }
  | ErrorResponse;
export type JobStatus =
  | "queued"
  | "running"
  | "completed"
  | "cancelRequested"
  | "cancelled"
  | "failed";
export type GetJobResponse =
  | {
      status: "success";
      data: {
        jobId: StableId;
        status: JobStatus;
      };
    }
  | ErrorResponse;
export type CancelJobResponse =
  | {
      status: "success";
      data: {
        jobId: StableId;
        status: JobStatus;
      };
    }
  | ErrorResponse;
export type ListProposalsResponse =
  | {
      status: "success";
      data: {
        proposals: Proposal[];
      };
    }
  | ErrorResponse;
export type ProposalChange =
  | {
      changeId: StableId;
      targetBlockId: StableId;
      requiredChangeIds: StableId[];
      reason: string;
      operation: "replaceBlock";
      newContent: NewContent;
    }
  | {
      changeId: StableId;
      targetBlockId: StableId;
      requiredChangeIds: StableId[];
      reason: string;
      operation: "removeBlock";
    };
export type MergeDecision =
  | {
      changeId: StableId;
      action: "accept" | "reject";
    }
  | {
      changeId: StableId;
      action: "edit";
      newContent: NewContent;
    };
export type GetProposalResponse =
  | {
      status: "success";
      data: Proposal;
    }
  | ErrorResponse;
export type RequestProposalResponse =
  | {
      status: "success";
      data: Proposal;
    }
  | ErrorResponse;
export type ReceiveProposalResponse =
  | {
      status: "success";
      data: Proposal;
    }
  | ErrorResponse;
export type RejectProposalResponse =
  | {
      status: "success";
      data: Proposal;
    }
  | ErrorResponse;
export type PreviewMergeResponse =
  | {
      status: "success";
      data: {
        snapshot: Snapshot;
      };
    }
  | ErrorResponse;
export type ReconcileProposalResponse =
  | {
      status: "success";
      data: {
        snapshot: Snapshot;
        reconciliationId: StableId;
      };
    }
  | ErrorResponse;
export type ApplyProposalResponse =
  | {
      status: "success";
      data: Proposal;
    }
  | ErrorResponse;
export type GetProvidersResponse =
  | {
      status: "success";
      data: {
        providers: ProviderInfo[];
      };
    }
  | ErrorResponse;
export type ProviderName =
  | "openai"
  | "anthropic"
  | "gemini"
  | "fixture"
  | "invalid"
  | "offline"
  | "limited";
export type RequestAssistanceResponse =
  | {
      status: "success";
      data: Intervention;
    }
  | ErrorResponse;
export type CancelAssistanceResponse =
  | {
      status: "success";
      data: Intervention;
    }
  | ErrorResponse;
export type ListAssistanceResponse =
  | {
      status: "success";
      data: {
        interventions: Intervention[];
      };
    }
  | ErrorResponse;
export type GetGraphResponse =
  | {
      status: "success";
      data: KnowledgeGraph;
    }
  | ErrorResponse;
export type CreateCollectionResponse =
  | {
      status: "success";
      data: {
        collectionId: StableId;
      };
    }
  | ErrorResponse;
export type UpdateCollectionResponse =
  | {
      status: "success";
      data: {
        collectionId: StableId;
      };
    }
  | ErrorResponse;
export type SetCollectionRetiredResponse =
  | {
      status: "success";
      data: {
        collectionId: StableId;
      };
    }
  | ErrorResponse;
export type CreateElementResponse =
  | {
      status: "success";
      data: {
        elementId: StableId;
      };
    }
  | ErrorResponse;
export type LinkElementResponse =
  | {
      status: "success";
      data: {
        elementId: StableId;
      };
    }
  | ErrorResponse;
export type CreateRelationResponse =
  | {
      status: "success";
      data: {
        relationId: StableId;
      };
    }
  | ErrorResponse;
export type RemoveRelationResponse =
  | {
      status: "success";
      data: {
        relationId: StableId;
      };
    }
  | ErrorResponse;
export type LocateNotebookResponse =
  | {
      status: "success";
      data: NotebookLocation;
    }
  | ErrorResponse;
export type UnlinkNotebookResponse =
  | {
      status: "success";
      data: NotebookLocation;
    }
  | ErrorResponse;
export type SetImpactVisibilityResponse =
  | {
      status: "success";
      data: {
        elementId: StableId;
      };
    }
  | ErrorResponse;
export type FindImpactsResponse =
  | {
      status: "success";
      data: {
        rootName: string;
        change: "edited" | "moved" | "added" | "removed" | "renamed";
        candidates: ImpactCandidate[];
        references: ImpactStep[];
        truncated: boolean;
        referencesTruncated: boolean;
        headRevisionId: StableId;
      };
    }
  | ErrorResponse;
export type CancelImpactSearchResponse =
  | {
      status: "success";
      data: {
        cancelled: boolean;
      };
    }
  | ErrorResponse;
export type RecordImpactReviewResponse =
  | {
      status: "success";
      data: ImpactReview;
    }
  | ErrorResponse;
export type ListImpactReviewsResponse =
  | {
      status: "success";
      data: {
        reviews: ImpactReview[];
      };
    }
  | ErrorResponse;
export type ListActivitiesResponse =
  | {
      status: "success";
      data: {
        activities: Activity[];
      };
    }
  | ErrorResponse;
export type GetLearningProfileResponse =
  | {
      status: "success";
      data: {
        attempts: AttemptSummary[];
      };
    }
  | ErrorResponse;
export type StartActivityResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type GetAttemptResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type GetAssessmentResponse =
  | {
      status: "success";
      data: Assessment;
    }
  | ErrorResponse;
export type RecordResponseResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type RequestHintResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type SubmitAttemptResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type AssessAttemptResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type ChallengeAssessmentResponse =
  | {
      status: "success";
      data: Attempt;
    }
  | ErrorResponse;
export type DiagnoseAttemptResponse =
  | {
      status: "success";
      data: Diagnosis;
    }
  | ErrorResponse;
export type GetDiagnosisResponse =
  | {
      status: "success";
      data: {
        diagnosis: Diagnosis | null;
      };
    }
  | ErrorResponse;
export type AnswerContrastResponse =
  | {
      status: "success";
      data: Diagnosis;
    }
  | ErrorResponse;
export type GetDraftResponse =
  | {
      status: "success";
      data: {
        draft: EditorDraft | null;
        updatedAt?: string;
        baseRevisionId?: StableId | null;
        generation: StableId | null;
      };
    }
  | ErrorResponse;
export type DraftBlock =
  | {
      blockId: Identifier;
      type: "paragraph";
      content: {
        text: string;
        styles?: LineStyle[];
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "heading";
      content: {
        level: 1 | 2 | 3;
        text: string;
        style?: TitleStyle;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "list";
      content: {
        /**
         * @minItems 1
         */
        items: [string, ...string[]];
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "equation";
      content: {
        format?: "latex" | "typst";
        source: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "image";
      content: {
        assetId: Identifier;
        caption: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "note";
      content: {
        role: NoteRole;
        text: string;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    }
  | {
      blockId: Identifier;
      type: "resource";
      content: {
        kind:
          | "code"
          | "table"
          | "link"
          | "audio"
          | "video"
          | "markdown"
          | "typst"
          | "latex";
        text: string;
        detail: string;
        start?: number;
        end?: number;
      };
      /**
       * @minItems 1
       * @maxItems 2
       */
      predecessorIds?: [Identifier] | [Identifier, Identifier];
    };
export type DraftChange =
  | {
      operation: "createSection";
      sectionId: LocalId;
      title: string;
      parentSectionId: SectionRef | null;
      index: number;
      isBody?: boolean;
      divisionId?: string;
    }
  | {
      operation: "moveSection";
      sectionId: SectionRef;
      parentSectionId: SectionRef | null;
      index: number;
    }
  | {
      operation: "insertBlock";
      sectionId: SectionRef;
      blockId: LocalId;
      index: number;
      newContent: NewContent;
    }
  | {
      operation: "replaceBlock";
      targetBlockId: SectionRef;
      newContent: NewContent;
    }
  | {
      operation: "renameSection";
      sectionId: SectionRef;
      title: string;
    }
  | {
      operation: "styleSection";
      sectionId: SectionRef;
      style: TitleStyle;
    }
  | {
      operation: "removeSection";
      sectionId: SectionRef;
    }
  | {
      operation: "moveBlock";
      targetBlockId: SectionRef;
      index: number;
      sectionId?: SectionRef;
    }
  | {
      operation: "removeBlock";
      targetBlockId: SectionRef;
    }
  | {
      operation: "splitBlock";
      targetBlockId: SectionRef;
      offset: number;
      leftBlockId: LocalId;
      rightBlockId: LocalId;
    }
  | {
      operation: "mergeBlocks";
      firstBlockId: SectionRef;
      secondBlockId: SectionRef;
      blockId: LocalId;
    }
  | {
      operation: "setLayout";
      layout: PageLayout;
    };
export type SaveDraftResponse =
  | {
      status: "success";
      data: {
        saved: boolean;
        generation: StableId | null;
      };
    }
  | ErrorResponse;
export type ListNotebooksResponse =
  | {
      status: "success";
      data: {
        notebooks: {
          notebookId: StableId;
          title: string;
          headRevisionId: StableId | null;
          sections?: IndexedSection[];
          baseTab?: DivisionLabel;
          /**
           * @maxItems 120
           */
          divisions?: DivisionSummary[];
          folderId?: StableId;
        }[];
        folders?: LibraryFolder[];
        trash?: TrashEntry[];
      };
    }
  | ErrorResponse;
export type ListRelationsResponse =
  | {
      status: "success";
      data: {
        /**
         * @maxItems 50
         */
        relations: Relation[];
        more: boolean;
      };
    }
  | ErrorResponse;
export type RenameNotebookResponse =
  | {
      status: "success";
      data: {
        notebookId: StableId;
        title: string;
      };
    }
  | ErrorResponse;
export type LibraryChange =
  | {
      action: "createFolder";
      title: string;
      parentId: StableId | null;
    }
  | {
      action: "editFolder";
      folderId: StableId;
      expectedTitle: string;
      expectedParentId: StableId | null;
      title: string;
      parentId: StableId | null;
    }
  | {
      action: "removeFolder";
      folderId: StableId;
      expectedTitle: string;
      expectedParentId: StableId | null;
    }
  | {
      action: "moveNotebook";
      notebookId: StableId;
      expectedParentId: StableId | null;
      parentId: StableId | null;
    }
  | {
      action: "trashFolder";
      folderId: StableId;
      expectedTitle: string;
      expectedParentId: StableId | null;
      folderCount: number;
      notebookCount: number;
    }
  | {
      action: "trashNotebook";
      notebookId: StableId;
      expectedTitle: string;
      expectedParentId: StableId | null;
    }
  | {
      action: "restoreItem";
      trashId: StableId;
      parentId: StableId | null;
      title?: string;
    };
export type OrganizeLibraryResponse =
  | {
      status: "success";
      data: {
        itemId: StableId;
      };
    }
  | ErrorResponse;

export interface B00Contracts {
  open_workspace: {
    request: OpenWorkspaceRequest;
    response: OpenWorkspaceResponse;
  };
  create_notebook: {
    request: CreateNotebookRequest;
    response: CreateNotebookResponse;
  };
  get_notebook: {
    request: GetNotebookRequest;
    response: GetNotebookResponse;
  };
  commit_revision: {
    request: CommitRevisionRequest;
    response: CommitRevisionResponse;
  };
  list_revisions: {
    request: ListRevisionsRequest;
    response: ListRevisionsResponse;
  };
  get_revision: {
    request: GetRevisionRequest;
    response: GetRevisionResponse;
  };
  restore_revision: {
    request: RestoreRevisionRequest;
    response: RestoreRevisionResponse;
  };
  start_test_job: {
    request: StartTestJobRequest;
    response: StartTestJobResponse;
  };
  get_job: {
    request: GetJobRequest;
    response: GetJobResponse;
  };
  cancel_job: {
    request: CancelJobRequest;
    response: CancelJobResponse;
  };
  list_proposals: {
    request: ListProposalsRequest;
    response: ListProposalsResponse;
  };
  get_proposal: {
    request: GetProposalRequest;
    response: GetProposalResponse;
  };
  request_proposal: {
    request: RequestProposalRequest;
    response: RequestProposalResponse;
  };
  receive_proposal: {
    request: ReceiveProposalRequest;
    response: ReceiveProposalResponse;
  };
  reject_proposal: {
    request: RejectProposalRequest;
    response: RejectProposalResponse;
  };
  preview_merge: {
    request: PreviewMergeRequest;
    response: PreviewMergeResponse;
  };
  reconcile_proposal: {
    request: ReconcileProposalRequest;
    response: ReconcileProposalResponse;
  };
  apply_proposal: {
    request: ApplyProposalRequest;
    response: ApplyProposalResponse;
  };
  get_providers: {
    request: GetProvidersRequest;
    response: GetProvidersResponse;
  };
  request_assistance: {
    request: RequestAssistanceRequest;
    response: RequestAssistanceResponse;
  };
  cancel_assistance: {
    request: CancelAssistanceRequest;
    response: CancelAssistanceResponse;
  };
  list_assistance: {
    request: ListAssistanceRequest;
    response: ListAssistanceResponse;
  };
  get_graph: {
    request: GetGraphRequest;
    response: GetGraphResponse;
  };
  create_collection: {
    request: CreateCollectionRequest;
    response: CreateCollectionResponse;
  };
  update_collection: {
    request: UpdateCollectionRequest;
    response: UpdateCollectionResponse;
  };
  set_collection_retired: {
    request: SetCollectionRetiredRequest;
    response: SetCollectionRetiredResponse;
  };
  create_element: {
    request: CreateElementRequest;
    response: CreateElementResponse;
  };
  link_element: {
    request: LinkElementRequest;
    response: LinkElementResponse;
  };
  create_relation: {
    request: CreateRelationRequest;
    response: CreateRelationResponse;
  };
  remove_relation: {
    request: RemoveRelationRequest;
    response: RemoveRelationResponse;
  };
  locate_notebook: {
    request: LocateNotebookRequest;
    response: LocateNotebookResponse;
  };
  unlink_notebook: {
    request: UnlinkNotebookRequest;
    response: UnlinkNotebookResponse;
  };
  set_impact_visibility: {
    request: SetImpactVisibilityRequest;
    response: SetImpactVisibilityResponse;
  };
  find_impacts: {
    request: FindImpactsRequest;
    response: FindImpactsResponse;
  };
  cancel_impact_search: {
    request: CancelImpactSearchRequest;
    response: CancelImpactSearchResponse;
  };
  record_impact_review: {
    request: RecordImpactReviewRequest;
    response: RecordImpactReviewResponse;
  };
  list_impact_reviews: {
    request: ListImpactReviewsRequest;
    response: ListImpactReviewsResponse;
  };
  list_activities: {
    request: ListActivitiesRequest;
    response: ListActivitiesResponse;
  };
  get_learning_profile: {
    request: GetLearningProfileRequest;
    response: GetLearningProfileResponse;
  };
  start_activity: {
    request: StartActivityRequest;
    response: StartActivityResponse;
  };
  get_attempt: {
    request: GetAttemptRequest;
    response: GetAttemptResponse;
  };
  get_assessment: {
    request: GetAssessmentRequest;
    response: GetAssessmentResponse;
  };
  record_response: {
    request: RecordResponseRequest;
    response: RecordResponseResponse;
  };
  request_hint: {
    request: RequestHintRequest;
    response: RequestHintResponse;
  };
  submit_attempt: {
    request: SubmitAttemptRequest;
    response: SubmitAttemptResponse;
  };
  assess_attempt: {
    request: AssessAttemptRequest;
    response: AssessAttemptResponse;
  };
  challenge_assessment: {
    request: ChallengeAssessmentRequest;
    response: ChallengeAssessmentResponse;
  };
  diagnose_attempt: {
    request: DiagnoseAttemptRequest;
    response: DiagnoseAttemptResponse;
  };
  get_diagnosis: {
    request: GetDiagnosisRequest;
    response: GetDiagnosisResponse;
  };
  answer_contrast: {
    request: AnswerContrastRequest;
    response: AnswerContrastResponse;
  };
  get_draft: {
    request: GetDraftRequest;
    response: GetDraftResponse;
  };
  save_draft: {
    request: SaveDraftRequest;
    response: SaveDraftResponse;
  };
  list_notebooks: {
    request: ListNotebooksRequest;
    response: ListNotebooksResponse;
  };
  list_relations: {
    request: ListRelationsRequest;
    response: ListRelationsResponse;
  };
  rename_notebook: {
    request: RenameNotebookRequest;
    response: RenameNotebookResponse;
  };
  organize_library: {
    request: OrganizeLibraryRequest;
    response: OrganizeLibraryResponse;
  };
}
export interface OpenWorkspaceRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    workspaceId: StableId;
  };
}
export interface ErrorResponse {
  status: "error";
  error: {
    code: ErrorCode;
    message: string;
    retryable: boolean;
    details?: {
      [k: string]: unknown;
    };
  };
}
export interface CreateNotebookRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    workspaceId: StableId;
    title: string;
    location?: LocationChoice;
    sourceFormat?: SourceFormat;
    folderId?: StableId;
  };
}
export interface GetNotebookRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface Snapshot {
  schemaVersion: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  notebookId: StableId;
  sections: Section[];
  layout?: PageLayout;
}
export interface Section {
  sectionId: StableId;
  title: string;
  parentSectionId?: StableId | null;
  blocks: Block[];
  isBody?: boolean;
  divisionId?: string;
  titleStyle?: TitleStyle;
}
export interface LineStyle {
  align: "left" | "center" | "right" | "justify";
  spacing: 1 | 1.15 | 1.5 | 2;
  indent: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  columns?: 1 | 2 | 3 | 4 | 5 | 6;
  font?:
    "Noto Serif" | "Noto Sans" | "Lato" | "DejaVu Serif" | "DejaVu Sans Mono";
}
export interface TitleStyle {
  size?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  color?: string;
  align?: "left" | "center" | "right" | "justify";
  font?:
    "Noto Serif" | "Noto Sans" | "Lato" | "DejaVu Serif" | "DejaVu Sans Mono";
  indent?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  spacing?: 1 | 1.15 | 1.5 | 2;
}
export interface PageLayout {
  format: SourceFormat;
  columns: 1 | 2 | 3 | 4 | 5 | 6;
  header: string;
  footer: string;
  preamble: string;
  /**
   * @maxItems 512
   */
  entries?: ProjectEntry[];
  printTitle?: string;
  front?: FrontMatter;
  /**
   * @maxItems 120
   */
  divisions?: Division[];
  baseTab?: DivisionLabel;
  headerStyle?: TitleStyle;
  footerStyle?: TitleStyle;
  printTitleStyle?: TitleStyle;
}
export interface ProjectEntry {
  path: string;
  kind: "file" | "folder" | "image";
  text: string;
  assetId?: StableId;
}
export interface FrontMatter {
  cover?: boolean;
  contents?: boolean;
  figures?: boolean;
  tables?: boolean;
  folios?: boolean;
  institution?: string;
  program?: string;
  course?: string;
  label?: string;
  team?: string;
  date?: string;
  emblem?: string;
  author?: string;
  summary?: string;
}
export interface Division {
  id: string;
  title: string;
  color: "blue" | "teal" | "ochre" | "berry" | "violet" | "green";
  layout: DivisionLayout;
}
export interface DivisionLayout {
  format: SourceFormat;
  columns: 1 | 2 | 3 | 4 | 5 | 6;
  header: string;
  footer: string;
  preamble: string;
  /**
   * @maxItems 512
   */
  entries?: ProjectEntry[];
  printTitle?: string;
  front?: FrontMatter;
  headerStyle?: TitleStyle;
  footerStyle?: TitleStyle;
  printTitleStyle?: TitleStyle;
}
export interface DivisionLabel {
  title: string;
  color: "blue" | "teal" | "ochre" | "berry" | "violet" | "green";
}
export interface CommitRevisionRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    expectedRevisionId: StableId | null;
    /**
     * @minItems 1
     */
    changes: [Change, ...Change[]];
    message?: string;
    expectedDraftId?: StableId | null;
  };
}
export interface ListRevisionsRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface Revision {
  revisionId: StableId;
  parentRevisionId: StableId | null;
  notebookId: StableId;
  origin: "manual" | "restore" | "integration";
  createdAt: string;
  restoredFromRevisionId?: StableId;
  proposalId?: StableId;
}
export interface GetRevisionRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    revisionId: StableId;
  };
}
export interface RestoreRevisionRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    expectedRevisionId: StableId;
    sourceRevisionId: StableId;
  };
}
export interface StartTestJobRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    durationMs: number;
  };
}
export interface GetJobRequest {
  contractVersion: 1;
  payload: {
    jobId: StableId;
  };
}
export interface CancelJobRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    jobId: StableId;
  };
}
export interface ListProposalsRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface Proposal {
  notebookId: StableId;
  proposalId: StableId;
  baseRevisionId: StableId;
  origin: "manual" | "simulation" | "ai" | "fixture";
  status: "requested" | "pending" | "applied" | "partiallyApplied" | "rejected";
  createdAt: string;
  /**
   * @minItems 1
   */
  targetBlockIds: [StableId, ...StableId[]];
  /**
   * @minItems 1
   */
  changes?: [ProposalChange, ...ProposalChange[]];
  interventionId?: StableId;
  againstRevisionId?: StableId;
  revisionId?: StableId;
  reconciliationId?: StableId;
  /**
   * @minItems 1
   */
  decisions?: [MergeDecision, ...MergeDecision[]];
}
export interface GetProposalRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
  };
}
export interface RequestProposalRequest {
  contractVersion: 1;
  payload:
    | {
        notebookId: StableId;
        requestId: Identifier;
        baseRevisionId: StableId;
        origin: "manual";
        /**
         * @minItems 1
         */
        changes: [ProposalChange, ...ProposalChange[]];
      }
    | {
        notebookId: StableId;
        requestId: Identifier;
        baseRevisionId: StableId;
        origin: "simulation";
        /**
         * @minItems 1
         */
        targetBlockIds: [StableId, ...StableId[]];
      };
}
export interface ReceiveProposalRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
    requestId: Identifier;
  };
}
export interface RejectProposalRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
    requestId: Identifier;
  };
}
export interface PreviewMergeRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
    expectedRevisionId: StableId;
    /**
     * @minItems 1
     */
    decisions: [MergeDecision, ...MergeDecision[]];
  };
}
export interface ReconcileProposalRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
    expectedRevisionId: StableId;
    /**
     * @minItems 1
     */
    decisions: [MergeDecision, ...MergeDecision[]];
    requestId: Identifier;
    baseRevisionId: StableId;
  };
}
export interface ApplyProposalRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    proposalId: StableId;
    expectedRevisionId: StableId;
    /**
     * @minItems 1
     */
    decisions: [MergeDecision, ...MergeDecision[]];
    requestId: Identifier;
    reconciliationId?: StableId;
  };
}
export interface GetProvidersRequest {
  contractVersion: 1;
  payload: {};
}
export interface ProviderInfo {
  provider: ProviderName;
  model: string;
  configured: boolean;
  remote: boolean;
  canExplain: boolean;
  canRevise: boolean;
}
export interface RequestAssistanceRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    baseRevisionId: StableId;
    targetBlockId: StableId;
    provider: ProviderName;
    operation: "explainContent" | "proposeRevision";
    start: number;
    fragment: string;
    instruction: string;
    authorized: true;
  };
}
export interface Intervention {
  notebookId: StableId;
  baseRevisionId: StableId;
  targetBlockId: StableId;
  provider: ProviderName;
  operation: "explainContent" | "proposeRevision";
  start: number;
  fragment: string;
  instruction: string;
  interventionId: StableId;
  createdAt: string;
  model: string;
  instructionVersion: string;
  status: "running" | "completed" | "failed" | "cancelled";
  text?: string;
  reason?: string;
  proposalId?: StableId;
  errorCode?:
    | "invalid"
    | "unsupported"
    | "unavailable"
    | "credentials"
    | "quota"
    | "interrupted"
    | "model"
    | "parameter"
    | "context"
    | "rejected"
    | "incomplete"
    | "permission"
    | "rateLimit";
}
export interface CancelAssistanceRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    interventionId: StableId;
  };
}
export interface ListAssistanceRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface GetGraphRequest {
  contractVersion: 1;
  payload: {
    overview?: boolean;
  };
}
export interface KnowledgeGraph {
  collections: Collection[];
  elements: KnowledgeElement[];
  placements: Placement[];
  relations: Relation[];
  locations: NotebookLocation[];
}
export interface Collection {
  collectionId: StableId;
  kind: CollectionKind;
  title: string;
  description: string;
  retired: boolean;
}
export interface KnowledgeElement {
  elementId: StableId;
  name: string;
  notebookId: StableId;
  sectionId: StableId;
  revisionId: StableId;
  excludedFromImpact?: boolean;
}
export interface Placement {
  collectionId: StableId;
  elementId: StableId;
}
export interface Relation {
  relationId: StableId;
  sourceElementId: StableId;
  targetElementId: StableId;
  relationType:
    "dependsOn" | "derivedFrom" | "references" | "relatedTo" | "analogousTo";
  justification: string;
  pinnedRevisionId?: StableId;
}
export interface NotebookLocation {
  notebookId: StableId;
  collectionId: StableId;
}
export interface CreateCollectionRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    kind: CollectionKind;
    title: string;
    description: string;
  };
}
export interface UpdateCollectionRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    collectionId: StableId;
    title: string;
    description: string;
  };
}
export interface SetCollectionRetiredRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    collectionId: StableId;
    retired: boolean;
    confirmed: true;
  };
}
export interface CreateElementRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    collectionId: StableId;
    name: string;
    notebookId: StableId;
    sectionId: StableId;
    revisionId: StableId;
  };
}
export interface LinkElementRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    collectionId: StableId;
    elementId: StableId;
  };
}
export interface CreateRelationRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    sourceElementId: StableId;
    targetElementId: StableId;
    relationType:
      "dependsOn" | "derivedFrom" | "references" | "relatedTo" | "analogousTo";
    justification: string;
    pinnedRevisionId?: StableId;
  };
}
export interface RemoveRelationRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    relationId: StableId;
  };
}
export interface LocateNotebookRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    location: LocationChoice;
  };
}
export interface UnlinkNotebookRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    collectionId: StableId;
  };
}
export interface SetImpactVisibilityRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    elementId: StableId;
    excludedFromImpact: boolean;
  };
}
export interface FindImpactsRequest {
  contractVersion: 1;
  payload: {
    rootElementId: StableId;
    previousRevisionId: StableId;
    sourceRevisionId: StableId;
    maxDepth: number;
    maxResults: number;
    searchId?: StableId;
  };
}
export interface ImpactCandidate {
  affectedElementId: StableId;
  distance: number;
  /**
   * @minItems 1
   * @maxItems 12
   */
  path:
    | [ImpactStep]
    | [ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ];
}
export interface ImpactStep {
  relationId: StableId;
  sourceElementId: StableId;
  targetElementId: StableId;
  sourceName: string;
  targetName: string;
  relationType: "dependsOn" | "derivedFrom" | "references";
  justification: string;
}
export interface CancelImpactSearchRequest {
  contractVersion: 1;
  payload: {
    searchId: StableId;
  };
}
export interface RecordImpactReviewRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    rootElementId: StableId;
    previousRevisionId: StableId;
    sourceRevisionId: StableId;
    expectedRevisionId: StableId;
    expectedReviewId: StableId | null;
    affectedElementId: StableId;
    /**
     * @minItems 1
     * @maxItems 12
     */
    relationIds:
      | [StableId]
      | [StableId, StableId]
      | [StableId, StableId, StableId]
      | [StableId, StableId, StableId, StableId]
      | [StableId, StableId, StableId, StableId, StableId]
      | [StableId, StableId, StableId, StableId, StableId, StableId]
      | [StableId, StableId, StableId, StableId, StableId, StableId, StableId]
      | [
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
        ]
      | [
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
        ]
      | [
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
        ]
      | [
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
        ]
      | [
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
          StableId,
        ];
    decision: "reviewRequired" | "dismissed" | "resolved";
  };
}
export interface ImpactReview {
  rootElementId: StableId;
  previousRevisionId: StableId;
  sourceRevisionId: StableId;
  reviewId: StableId;
  affectedElementId: StableId;
  status: "reviewRequired" | "dismissed" | "resolved";
  createdAt: string;
  /**
   * @minItems 1
   * @maxItems 12
   */
  path:
    | [ImpactStep]
    | [ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep, ImpactStep]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ]
    | [
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
        ImpactStep,
      ];
}
export interface ListImpactReviewsRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface ListActivitiesRequest {
  contractVersion: 1;
  payload: {};
}
export interface Activity {
  template: "potential" | "fourier" | "angular" | "units" | "explain";
  title: string;
  version: StableId;
  prompt: string;
  capability: string;
  answerLabel: string;
  criterion: string;
}
export interface GetLearningProfileRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface AttemptSummary {
  notebookId: StableId;
  revisionId: StableId;
  sectionId: StableId;
  attemptId: StableId;
  sectionTitle: string;
  createdAt: string;
  activity: Activity;
  status: "open" | "submitted" | "ended";
  assessments: number;
  lastResult?: "supported" | "discrepancy" | "insufficientEvidence";
}
export interface StartActivityRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    revisionId: StableId;
    sectionId: StableId;
    template: "potential" | "fourier" | "angular" | "units" | "explain";
    question?: string;
  };
}
export interface Attempt {
  notebookId: StableId;
  revisionId: StableId;
  sectionId: StableId;
  attemptId: StableId;
  sectionTitle: string;
  createdAt: string;
  activity: Activity;
  status: "open" | "submitted" | "ended";
  entries: AttemptEntry[];
}
export interface AttemptEntry {
  entryId: StableId;
  kind:
    | "response"
    | "hint"
    | "solution"
    | "submitted"
    | "ended"
    | "assessment"
    | "challenge";
  createdAt: string;
  response?: AttemptResponse;
  text?: string;
  assessment?: Assessment;
  assessmentId?: StableId;
  helpUsed?: "unknown" | "yes" | "no";
  externalHelp?: "unknown" | "yes" | "no";
}
export interface AttemptResponse {
  answer: string;
  reasoning: string;
  performedAt?: string;
}
export interface Assessment {
  assessmentId: StableId;
  attemptId: StableId;
  evidenceId: StableId | null;
  criterion: "final" | "initial" | "sign";
  criterionVersion: StableId;
  capability: string;
  evaluatorType: "rule" | "self";
  result: "supported" | "discrepancy" | "insufficientEvidence";
  rationale: string;
  limits: string;
  assistance: "unknown" | "noneRecorded" | "hint" | "solution";
  createdAt: string;
}
export interface GetAttemptRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    attemptId: StableId;
  };
}
export interface GetAssessmentRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    attemptId: StableId;
    assessmentId: StableId;
  };
}
export interface RecordResponseRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    expectedEntries: number;
    response: AttemptResponse;
  };
}
export interface RequestHintRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    expectedEntries: number;
    kind: "hint" | "solution";
    response?: AttemptResponse;
  };
}
export interface SubmitAttemptRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    expectedEntries: number;
    response?: AttemptResponse;
    helpUsed: "unknown" | "yes" | "no";
    externalHelp: "unknown" | "yes" | "no";
  };
}
export interface AssessAttemptRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    expectedEntries: number;
    criterion: "final" | "initial" | "sign";
    selfReview?: {
      result: "supported" | "discrepancy" | "insufficientEvidence";
      rationale: string;
    };
  };
}
export interface ChallengeAssessmentRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    expectedEntries: number;
    assessmentId: StableId;
    text: string;
  };
}
export interface DiagnoseAttemptRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    assessmentId: StableId;
  };
}
export interface Diagnosis {
  notebookId: StableId;
  attemptId: StableId;
  assessmentId: StableId;
  diagnosisId: StableId;
  createdAt: string;
  revisionId: StableId;
  evidenceId: StableId | null;
  version: string;
  observation: string;
  hypotheses: string[];
  questions: DiagnosticQuestion[];
  foundation: string;
  contrasts: Contrast[];
}
export interface DiagnosticQuestion {
  prompt: string;
  a: string;
  b: string;
}
export interface Contrast {
  first: "a" | "b" | "unknown";
  second: "a" | "b" | "unknown";
  helpUsed: "yes" | "no" | "unknown";
  consulted: boolean;
  reflection: string;
  contrastId: StableId;
  createdAt: string;
  outcome: "convention" | "procedure" | "slip" | "inconclusive";
  reason: string;
}
export interface GetDiagnosisRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    attemptId: StableId;
    assessmentId: StableId;
  };
}
export interface AnswerContrastRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    notebookId: StableId;
    attemptId: StableId;
    assessmentId: StableId;
    diagnosisId: StableId;
    expectedContrasts: number;
    first: "a" | "b" | "unknown";
    second: "a" | "b" | "unknown";
    helpUsed: "yes" | "no" | "unknown";
    consulted: boolean;
    reflection: string;
  };
}
export interface GetDraftRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
  };
}
export interface EditorDraft {
  sections: DraftSection[];
  /**
   * @minItems 1
   * @maxItems 512
   */
  ops: [DraftChange, ...DraftChange[]];
  layout?: PageLayout;
}
export interface DraftSection {
  sectionId: Identifier;
  title: string;
  parentSectionId?: Identifier | null;
  blocks: DraftBlock[];
  isBody?: boolean;
  divisionId?: string;
  titleStyle?: TitleStyle;
}
export interface SaveDraftRequest {
  contractVersion: 1;
  payload: {
    notebookId: StableId;
    expectedRevisionId: StableId | null;
    draft: EditorDraft | null;
    expectedDraftId: StableId | null;
  };
}
export interface ListNotebooksRequest {
  contractVersion: 1;
  payload: {
    withSections?: boolean;
    withDivisions?: boolean;
    withFolders?: boolean;
    withTrash?: boolean;
  };
}
export interface IndexedSection {
  sectionId: StableId;
  title: string;
  parentSectionId?: StableId | null;
  searchText: string;
  isBody?: boolean;
  divisionId?: string;
}
export interface DivisionSummary {
  id: string;
  title: string;
  color: "blue" | "teal" | "ochre" | "berry" | "violet" | "green";
}
export interface LibraryFolder {
  folderId: StableId;
  parentId: StableId | null;
  title: string;
}
export interface TrashEntry {
  trashId: StableId;
  kind: "notebook" | "folder";
  itemId: StableId;
  title: string;
  parentId: StableId | null;
  deletedAt: string;
  folderCount: number;
  notebookCount: number;
}
export interface ListRelationsRequest {
  contractVersion: 1;
  payload: {
    elementId?: StableId;
    relationType?:
      "dependsOn" | "derivedFrom" | "references" | "relatedTo" | "analogousTo";
    offset: number;
  };
}
export interface RenameNotebookRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    title: string;
    notebookId: StableId;
    expectedTitle: string;
  };
}
export interface OrganizeLibraryRequest {
  contractVersion: 1;
  payload: {
    requestId: Identifier;
    change: LibraryChange;
  };
}
