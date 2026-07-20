import { ContentService } from './content.service';
export declare class ContentController {
    private readonly contentService;
    constructor(contentService: ContentService);
    getDraft(): Promise<{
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
    saveDraft(body: Record<string, unknown>, email?: string): Promise<{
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
    getPublished(): Promise<{
        content: Record<string, unknown>;
        meta: {
            updatedAt: string;
            updatedBy: string;
        };
    }>;
    publish(role?: string, email?: string): Promise<{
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
