"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOCK_CONTENT = exports.STATIC_HEADER = void 0;
const staticHeader = __importStar(require("./static-header.json"));
const placeholder = (seed) => `https://placehold.co/600x400/e8eef5/0c3366?text=${encodeURIComponent(seed)}`;
const productCards = (prefix) => Array.from({ length: 8 }, (_, i) => ({
    id: `${prefix}-card-${i + 1}`,
    title: 'Дебетовые карты',
    subtitle: 'Суперкэшбек до 20%',
    image: placeholder(`Card ${i + 1}`),
}));
exports.STATIC_HEADER = staticHeader;
exports.MOCK_CONTENT = {
    header: exports.STATIC_HEADER,
    hero: {
        title: 'Откройте банковский счет бесплатно в',
        highlightText: 'мобильном приложении',
        backgroundColor: '#0c3366',
        image: placeholder('Hero Safe'),
        buttonText: 'Скачать приложение',
        buttonHref: '#',
    },
    productTabs: {
        title: 'Выбирайте лучшее',
        tabs: [
            {
                id: 'tab-personal',
                label: 'Для физ. лиц',
                cards: productCards('personal'),
            },
            {
                id: 'tab-smb',
                label: 'Малому бизнесу',
                cards: productCards('smb').slice(0, 4),
            },
            {
                id: 'tab-business',
                label: 'Бизнесу',
                cards: productCards('business').slice(0, 4),
            },
        ],
    },
    promoCarousel: {
        title: 'Получайте больше с Трастбанком',
        slides: [
            {
                id: 'slide-1',
                title: 'Денежные переводы',
                description: 'Переводите деньги близким быстро и без комиссии в приложении TrastPay.',
                image: placeholder('Transfers'),
            },
            {
                id: 'slide-2',
                title: 'Высокие ставки в TrastPay',
                description: 'Открывайте вклады онлайн и получайте повышенную доходность.',
                image: placeholder('Rates'),
            },
            {
                id: 'slide-3',
                title: 'Приводите в Trastpay всех',
                description: 'Приглашайте друзей и получайте бонусы на баланс до 100 000 сум.',
                image: placeholder('Referral'),
            },
        ],
    },
    calculatorTabs: {
        title: 'Быстрый расчёт Вклада',
        tabs: [
            { id: 'calc-deposit', label: 'Вклады' },
            { id: 'calc-loan', label: 'Расчет кредита' },
            { id: 'calc-card', label: 'Заказ карты' },
        ],
    },
    depositSteps: {
        title: 'Открыть вклад легко',
        steps: [
            {
                id: 'step-1',
                number: 1,
                text: 'Заполните онлайн-заявку — это займёт пару минут',
            },
            {
                id: 'step-2',
                number: 2,
                text: 'Бесплатно доставим договор или оформите в отделении',
            },
            {
                id: 'step-3',
                number: 3,
                text: 'Пополните вклад и получайте доход на счёт',
            },
        ],
    },
    depositCalculator: {
        offerBannerText: 'Ознакомьтесь с Публичной офертой',
        offerBannerButtonText: 'Подробнее',
        title: 'Настройте вклад',
        currencyLabel: 'Выберите валюту*',
        currencyOptions: [
            { id: 'cur-fx', label: 'Валюта' },
            { id: 'cur-uzs', label: 'Суммы' },
        ],
        termLabel: 'Срок вклада',
        amountLabel: 'Сумма вклада',
        replenishableLabel: 'Пополняемый вклад',
        rateBoxColor: '#E8F1FF',
        rateLabel: 'Ставка',
        yieldLabel: 'Доходность',
        endAmountLabel: 'Сумма в конце срока',
        legalText: 'Заполняя форму, я принимаю условия передачи информации',
        resultLabel: 'К моменту закрытия вклада на счету будет',
        resultNote: '*Расчёт носит информационный характер. Точные условия уточняйте в приложении TRASTPAY.',
        ctaText: 'ОТКРЫТЬ СРОЧНЫЙ ВКЛАД',
    },
    services: {
        title: 'Сервисы',
        ratesTitle: 'Курсы валют',
        ratesDropdownLabel: 'Наличные',
        moreCurrenciesText: 'Больше валют',
        ratesDisclaimer: 'Курсы валют могут меняться в течение дня. Актуальные значения уточняйте в отделениях банка.',
        currencies: [
            {
                id: 'usd',
                code: 'USD',
                name: 'Доллар США',
                sell: '12 650',
                buy: '12 720',
                flag: placeholder('US'),
            },
            {
                id: 'eur',
                code: 'EUR',
                name: 'Евро',
                sell: '13 410',
                buy: '13 520',
                flag: placeholder('EU'),
            },
            {
                id: 'cny',
                code: 'CNY',
                name: 'Юань',
                sell: '1 720',
                buy: '1 780',
                flag: placeholder('CN'),
            },
        ],
        cards: [
            {
                id: 'svc-1',
                title: 'Отделения банка и банкоматы',
                description: 'Найдите ближайшие к вам отделения и банкоматы',
                icon: placeholder('Map'),
            },
            {
                id: 'svc-2',
                title: 'Платежи и переводы',
                description: 'Оплачивайте и переводите деньги без комиссии',
                icon: placeholder('Pay'),
            },
            {
                id: 'svc-3',
                title: 'Купить или продать недвижимость',
                description: 'Сделка под ключ, быстро и безопасно',
                icon: placeholder('Home'),
            },
        ],
    },
    instantCard: {
        title: 'Моментальная карта Trastpay',
        subtitle: 'Заказ карты доступно в приложении Trastpay',
        image: placeholder('Card Moment'),
        features: [
            {
                id: 'feat-1',
                title: 'Удобно пополнять и выводить',
                description: 'Пополняйте вклад и получайте проценты мгновенно без комиссии.',
            },
            {
                id: 'feat-2',
                title: 'Бесплатное обслуживание',
                description: 'Для действующих вкладчиков',
            },
            {
                id: 'feat-3',
                title: 'Помощь в управлении вкладом',
                description: 'Отслеживайте доходность в приложении и пишите в чат 24/7.',
            },
        ],
    },
    mobileApp: {
        title: 'Мобильное приложение TrastPay',
        promoText: 'Скачай сегодня и получи на баланс 50 000 сум',
        icon: placeholder('App'),
        backgroundColor: '#E8EEF5',
        androidButtonText: 'android',
        iosButtonText: 'iOS',
        androidHref: '#',
        iosHref: '#',
        mockups: [placeholder('Phone 1'), placeholder('Phone 2')],
    },
};
//# sourceMappingURL=mock-content.js.map