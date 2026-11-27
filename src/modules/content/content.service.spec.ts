import { AuditService } from '../audit/audit.service';
import { ContentRepository, SiteContentLean } from './content.repository';
import { ContentService } from './content.service';

describe('ContentService.reject', () => {
  it('leaves no "unpublished changes" after resetting the draft', async () => {
    const docs: Record<string, SiteContentLean> = {
      published: {
        kind: 'published',
        content: { hero: { title: 'published' } },
        updatedAt: new Date('2026-01-01T10:00:00Z'),
        updatedBy: 'publisher@example.com',
      },
      draft: {
        kind: 'draft',
        content: { hero: { title: 'edited' } },
        updatedAt: new Date('2026-01-02T10:00:00Z'),
        updatedBy: 'admin@example.com',
      },
    };

    const repository = {
      count: async () => 2,
      findByKind: async (kind: string) => docs[kind] ?? null,
      upsertByKind: async (
        kind: 'draft' | 'published',
        data: Omit<SiteContentLean, 'kind'>,
      ) => {
        docs[kind] = { kind, ...data };
      },
    } as unknown as ContentRepository;
    const audit = { log: jest.fn() } as unknown as AuditService;

    const result = await new ContentService(repository, audit).reject(
      'super@example.com',
    );

    expect(result.content).toEqual({ hero: { title: 'published' } });
    expect(result.meta.hasUnpublishedChanges).toBe(false);
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'content.rejected' }),
    );
  });
});
