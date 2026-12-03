import { PRESS_NEWS, withPressNews } from './data/press-news';

const L = (ru: string) => ({ ru, uz: '', en: '' });

describe('withPressNews', () => {
  const legacy = [
    { id: 'n1', title: L('A'), category: L('Пресс-релизы'), date: '03.09.2026' },
  ];

  it('marks old items as home news and appends the press-centre news', () => {
    const result = withPressNews(legacy);
    expect(result).not.toBeNull();
    expect(result![0]).toMatchObject({ id: 'n1', type: 'news', showOnHome: true });
    expect(result!.slice(1).map((n) => n.id)).toEqual(PRESS_NEWS.map((n) => n.id));
  });

  it('does not run again once the list has typed items', () => {
    const once = withPressNews(legacy)!;
    expect(withPressNews(once)).toBeNull();
  });

  it('leaves an empty list alone (editor deleted everything)', () => {
    expect(withPressNews([])).toBeNull();
    expect(withPressNews(undefined)).toBeNull();
  });

  it('skips press news of a day the CMS already has (imported old-site news)', () => {
    const imported = [
      { id: 'legacy-a', title: L('Пункты обмена…'), category: L('Новости'), date: '19.11.2026' },
      { id: 'legacy-konkurs', title: L('Внимание, конкурс!'), category: L('Новости'), date: '11.11.2026' },
    ];
    const result = withPressNews(imported)!;
    const ids = result.map((n) => n.id);
    expect(ids).not.toContain('n-1'); // 19.11 already there
    expect(ids).not.toContain('n-5'); // 11.11 already there
    expect(ids).toContain('n-2');
    expect(ids).toContain('n-6'); // undated → always added
    // the tender takes over the press item's type and label
    expect(result.find((n) => n.id === 'legacy-konkurs')).toMatchObject({
      type: 'announcement',
      category: { ru: 'Объявления' },
    });
  });

  it('does not duplicate ids that are already stored', () => {
    const result = withPressNews([{ ...legacy[0], id: 'n-1' }])!;
    expect(result.filter((n) => n.id === 'n-1')).toHaveLength(1);
  });
});
