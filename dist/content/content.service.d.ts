import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { ContentKind, SiteContentEntity } from './schemas/site-content.schema';
export declare class ContentService implements OnModuleInit {
    private readonly contentModel;
    constructor(contentModel: Model<SiteContentEntity>);
    onModuleInit(): Promise<void>;
    private ensureSeeded;
    private toResponse;
    getByKind(kind: ContentKind): Promise<{
        content: Record<string, unknown>;
        meta: {
            updatedAt: string;
            updatedBy: string;
        };
    }>;
    getDraftWithStatus(): Promise<{
        content: Record<string, unknown>;
        meta: {
            updatedAt: string;
            updatedBy: string;
            draftUpdatedAt: string;
            draftUpdatedBy: string;
            publishedUpdatedAt: string;
            publishedUpdatedBy: string;
            hasUnpublishedChanges: boolean;
        };
    }>;
    saveDraft(body: Record<string, unknown>, updatedBy?: string): Promise<{
        content: Record<string, unknown>;
        meta: {
            updatedAt: string;
            updatedBy: string;
            draftUpdatedAt: string;
            draftUpdatedBy: string;
            publishedUpdatedAt: string;
            publishedUpdatedBy: string;
            hasUnpublishedChanges: boolean;
        };
    }>;
    publish(role: string | undefined, updatedBy?: string): Promise<{
        content: Record<string, unknown>;
        meta: {
            updatedAt: string;
            updatedBy: string;
            draftUpdatedAt: string;
            draftUpdatedBy: string;
            publishedUpdatedAt: string;
            publishedUpdatedBy: string;
            hasUnpublishedChanges: boolean;
        };
    }>;
}
