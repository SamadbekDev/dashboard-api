"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const mock_content_1 = require("./data/mock-content");
const site_content_schema_1 = require("./schemas/site-content.schema");
let ContentService = class ContentService {
    constructor(contentModel) {
        this.contentModel = contentModel;
    }
    async onModuleInit() {
        await this.ensureSeeded();
    }
    async ensureSeeded() {
        const count = await this.contentModel.countDocuments();
        if (count > 0)
            return;
        const now = new Date();
        await this.contentModel.insertMany([
            {
                kind: 'draft',
                updatedAt: now,
                updatedBy: 'system',
                content: mock_content_1.MOCK_CONTENT,
            },
            {
                kind: 'published',
                updatedAt: now,
                updatedBy: 'system',
                content: mock_content_1.MOCK_CONTENT,
            },
        ]);
    }
    toResponse(doc) {
        return {
            content: doc.content,
            meta: {
                updatedAt: new Date(doc.updatedAt).toISOString(),
                updatedBy: doc.updatedBy,
            },
        };
    }
    async getByKind(kind) {
        await this.ensureSeeded();
        const doc = await this.contentModel.findOne({ kind }).lean().exec();
        if (!doc) {
            throw new common_1.NotFoundException(`Content kind "${kind}" not found`);
        }
        return this.toResponse(doc);
    }
    async getDraftWithStatus() {
        await this.ensureSeeded();
        const draft = await this.contentModel.findOne({ kind: 'draft' }).lean();
        const published = await this.contentModel
            .findOne({ kind: 'published' })
            .lean();
        if (!draft || !published) {
            throw new common_1.NotFoundException('Content not found');
        }
        const draftUpdatedAt = new Date(draft.updatedAt).getTime();
        const publishedUpdatedAt = new Date(published.updatedAt).getTime();
        return {
            content: draft.content,
            meta: {
                updatedAt: new Date(draft.updatedAt).toISOString(),
                updatedBy: draft.updatedBy,
                draftUpdatedAt: new Date(draft.updatedAt).toISOString(),
                draftUpdatedBy: draft.updatedBy,
                publishedUpdatedAt: new Date(published.updatedAt).toISOString(),
                publishedUpdatedBy: published.updatedBy,
                hasUnpublishedChanges: draftUpdatedAt > publishedUpdatedAt,
            },
        };
    }
    async saveDraft(body, updatedBy = 'content_maker') {
        await this.ensureSeeded();
        const incoming = body.content ?? body;
        const content = {
            ...incoming,
            header: mock_content_1.STATIC_HEADER,
        };
        const now = new Date();
        await this.contentModel.updateOne({ kind: 'draft' }, {
            $set: {
                content,
                updatedAt: now,
                updatedBy,
            },
        }, { upsert: true });
        return this.getDraftWithStatus();
    }
    async publish(role, updatedBy = 'publisher') {
        if (role !== 'publisher') {
            throw new common_1.ForbiddenException('Только publisher может публиковать (заголовок x-user-role: publisher)');
        }
        await this.ensureSeeded();
        const draft = await this.contentModel.findOne({ kind: 'draft' }).lean();
        if (!draft) {
            throw new common_1.NotFoundException('Draft not found');
        }
        const now = new Date();
        await this.contentModel.updateOne({ kind: 'published' }, {
            $set: {
                content: draft.content,
                updatedAt: now,
                updatedBy,
            },
        }, { upsert: true });
        const published = await this.contentModel
            .findOne({ kind: 'published' })
            .lean();
        if (!published) {
            throw new common_1.NotFoundException('Published not found');
        }
        return {
            content: published.content,
            meta: {
                updatedAt: new Date(published.updatedAt).toISOString(),
                updatedBy: published.updatedBy,
                draftUpdatedAt: new Date(draft.updatedAt).toISOString(),
                draftUpdatedBy: draft.updatedBy,
                publishedUpdatedAt: new Date(published.updatedAt).toISOString(),
                publishedUpdatedBy: published.updatedBy,
                hasUnpublishedChanges: false,
            },
        };
    }
};
exports.ContentService = ContentService;
exports.ContentService = ContentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(site_content_schema_1.SiteContentEntity.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ContentService);
//# sourceMappingURL=content.service.js.map