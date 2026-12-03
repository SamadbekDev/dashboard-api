import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { MOCK_CONTENT } from './data/mock-content';
import { SiteContentDto } from './dto/site-content.dto';
import {
  migrateContent,
  OFFICES_DIRECTORY_MIGRATION,
} from './migrate-content';
import {
  buildHomePageContent,
  buildOfficesPage,
  officesForProductPage,
} from './page-content.helper';

const t = (ru: string) => ({ ru, uz: '', en: '' });

/** A document as stored before the CMS cleanup. */
const legacyDoc = () => ({
  ...structuredClone(MOCK_CONTENT),
  header: { navItems: [], utilityLinks: [], chips: [] },
  trastpay: { title: t('Trastpay') },
  depositsPage: { title: t('x') },
  hero: {
    ...structuredClone(MOCK_CONTENT.hero),
    image: 'a.png',
    video: 'b.mp4',
    backgroundColor: '#fff',
    sideCards: [
      { id: 'a', title: t('A'), image: 'x', buttonText: t('B') },
      { id: 'b', title: t('B') },
      { id: 'c', title: t('C') },
    ],
  },
  currency: {
    title: t('Курс валют'),
    haveLabel: t('У меня есть'),
    seeAllHref: '#',
    defaultFrom: 'USD',
    rates: [
      { id: 'usd', code: 'USD', name: t('USD'), rate: 11820, flag: 'us.png' },
      { id: 'kzt', code: 'KZT', name: t('KZT'), rate: 25, flag: '' },
    ],
  },
  calculator: {
    tabs: [{ id: 'loan', label: t('Вклады') }],
    resultLabel: t('Платёж'),
    amountMin: 2_000_000,
    amountMax: 40_000_000,
    amountDefault: 3_000_000,
    termMinMonths: 6,
    termMaxMonths: 48,
    termDefaultMonths: 12,
    toggles: [],
    disclaimer: t('Не оферта'),
  },
  footer: {
    phones: [{ id: 'p', number: '1287', note: 'Бесплатно' }],
    socialLabel: 'Мы в соцсетях',
    social: [{ id: 'tg', label: 'Telegram', href: '#' }],
    columns: [],
    mobileTitle: 'Мобильный банк',
    qr: [],
    copyright: '© 2026',
    license: 'Лицензия',
  },
  officesPage: {
    officesTitle: t('Офисы'),
    defaultCity: t('Ташкент'),
    mapEmbedUrl: '',
    locations: [
      {
        id: 'o1',
        type: 'office',
        name: t('Офис'),
        address: t('ул. 1'),
        city: t('Ташкент'),
        hours: t('9–18'),
        lat: 41.3,
        lng: 69.2,
      },
    ],
  },
  appBanner: { title: t('App'), secondary: t('x'), image: 'y' },
  transfers: {
    hero: { title: t('T') },
    systemsBgImage: 'bg.png',
    systems: [{ id: 's', name: 'Swift', initials: 'SW', logoBg: '#000' }],
    faq: { title: t('FAQ'), more: t('Ещё'), items: [] },
    appBanner: { title: t('x') },
  },
});

describe('migrateContent', () => {
  it('removes the dropped sections and fields', () => {
    const { content, removed } = migrateContent(legacyDoc());
    expect(removed).toEqual(['header', 'trastpay', 'depositsPage']);
    expect(content.header).toBeUndefined();
    expect(content.trastpay).toBeUndefined();

    const hero = content.hero as Record<string, unknown>;
    expect(hero.image).toBeUndefined();
    expect(hero.video).toBeUndefined();
    expect(hero.sideCards).toEqual([
      { id: 'a', title: t('A') },
      { id: 'b', title: t('B') },
    ]);
    expect(hero.ratingValue).toBe('B+/B');

    expect(content.appBanner).toEqual({ title: t('App') });
    const transfers = content.transfers as Record<string, any>;
    expect(transfers.systemsBgImage).toBeUndefined();
    expect(transfers.appBanner).toBeUndefined();
    expect(transfers.systems[0]).toEqual({ id: 's', name: 'Swift' });
    expect(transfers.faq.more).toBeUndefined();
  });

  it('converts the currency rates to buy / sell / CBU', () => {
    const { content } = migrateContent(legacyDoc());
    const currency = content.currency as Record<string, any>;
    expect(Object.keys(currency).sort()).toEqual([
      'rates',
      'title',
      'updatedAt',
    ]);
    const usd = currency.rates.find((r: any) => r.code === 'USD');
    expect(usd).toMatchObject({ buy: 11940, sell: 12040, flag: 'us.png' });
    const kzt = currency.rates.find((r: any) => r.code === 'KZT');
    expect(kzt).toMatchObject({ buy: 25, sell: 25, cbu: 25 });
    // the /valyuta table had more currencies
    expect(currency.rates.map((r: any) => r.code)).toEqual(
      expect.arrayContaining(['EUR', 'GBP', 'JPY']),
    );
  });

  it('builds the calculator modes, keeping the old loan range', () => {
    const { content } = migrateContent(legacyDoc());
    const calc = content.calculator as Record<string, any>;
    expect(Object.keys(calc).sort()).toEqual([
      'auto',
      'credit',
      'deposit',
      'disclaimer',
      'mortgage',
    ]);
    expect(calc.disclaimer).toEqual(t('Не оферта'));
    expect(calc.credit).toMatchObject({
      enabled: true,
      amountMin: 2_000_000,
      termMaxMonths: 48,
      salaryDiscount: 2,
    });
    expect(calc.deposit).toMatchObject({ baseRate: 18.8, topUpBonus: 0.2 });
  });

  it('turns the footer into contacts with requisites', () => {
    const { content } = migrateContent(legacyDoc());
    const footer = content.footer as Record<string, any>;
    expect(Object.keys(footer).sort()).toEqual([
      'copyright',
      'license',
      'phones',
      'requisites',
      'social',
    ]);
    expect(footer.phones[0].note).toEqual(t('Бесплатно'));
    expect(footer.requisites).toMatchObject({ mfo: '00491', swift: 'TRSAUZ22' });
    expect(footer.copyright.ru).toBeTruthy();
  });

  it('imports the old offices directory once', () => {
    const first = migrateContent(legacyDoc());
    expect(first.applied).toEqual([OFFICES_DIRECTORY_MIGRATION]);
    const page = first.content.officesPage as { locations: any[] };
    expect(Object.keys(page)).toEqual(['locations']);
    expect(page.locations[0].id).toBe('o1');
    expect(page.locations.length).toBe(21);
    const legacy = page.locations.find((l) => l.id.startsWith('legacy-'));
    expect(legacy.lat).toBeUndefined();
    expect(legacy.inn).toBeTruthy();

    // Only pinned offices go on the maps.
    const built = buildOfficesPage(first.content);
    expect(built.locations.length).toBe(21);
    expect(built.offices.map((o) => o.id)).toEqual(['o1']);
    expect(officesForProductPage(first.content).atms).toEqual([]);
    expect(buildHomePageContent(first.content).officeCount).toBe(21);

    // An editor deleted an imported office: it must not come back.
    page.locations.pop();
    const again = migrateContent(first.content, first.applied);
    expect(again.applied).toEqual([]);
    expect((again.content.officesPage as any).locations.length).toBe(20);

  });

  it('is idempotent', () => {
    const first = migrateContent(legacyDoc());
    const second = migrateContent(first.content, first.applied);
    expect(second.changed).toEqual([]);
    expect(second.removed).toEqual([]);
    expect(second.content).toEqual(first.content);
  });

  it('produces a document that passes the save validation', () => {
    const { content } = migrateContent(legacyDoc());
    const dto = plainToInstance(SiteContentDto, content);
    const errors = validateSync(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });
    expect(errors.map((e) => e.property)).toEqual([]);
  });

  it('leaves the seed unchanged apart from the offices import', () => {
    const { changed, removed } = migrateContent(structuredClone(MOCK_CONTENT));
    expect(removed).toEqual([]);
    expect(changed).toEqual(['officesPage']);
  });
});
