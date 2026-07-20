import { HydratedDocument } from 'mongoose';
export type ContentKind = 'draft' | 'published';
export type SiteContentDocument = HydratedDocument<SiteContentEntity>;
export declare class SiteContentEntity {
    kind: ContentKind;
    updatedAt: Date;
    updatedBy: string;
    content: Record<string, unknown>;
}
export declare const SiteContentSchema: import("mongoose").Schema<SiteContentEntity, import("mongoose").Model<SiteContentEntity, any, any, any, any, any, SiteContentEntity>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, SiteContentEntity, import("mongoose").Document<unknown, {}, SiteContentEntity, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<SiteContentEntity & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    kind?: import("mongoose").SchemaDefinitionProperty<ContentKind, SiteContentEntity, import("mongoose").Document<unknown, {}, SiteContentEntity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SiteContentEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, SiteContentEntity, import("mongoose").Document<unknown, {}, SiteContentEntity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SiteContentEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    updatedBy?: import("mongoose").SchemaDefinitionProperty<string, SiteContentEntity, import("mongoose").Document<unknown, {}, SiteContentEntity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SiteContentEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    content?: import("mongoose").SchemaDefinitionProperty<Record<string, unknown>, SiteContentEntity, import("mongoose").Document<unknown, {}, SiteContentEntity, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<SiteContentEntity & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, SiteContentEntity>;
