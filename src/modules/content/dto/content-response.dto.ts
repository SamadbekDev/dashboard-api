export interface ContentMetaDto {
  updatedAt: string;
  updatedBy: string;
}

export interface DraftMetaDto extends ContentMetaDto {
  draftUpdatedAt: string;
  draftUpdatedBy: string;
  publishedUpdatedAt: string;
  publishedUpdatedBy: string;
  hasUnpublishedChanges: boolean;
}

export interface ContentResponseDto {
  content: Record<string, unknown>;
  meta: ContentMetaDto;
}

export interface DraftContentResponseDto {
  content: Record<string, unknown>;
  meta: DraftMetaDto;
}
