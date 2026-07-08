// Корпоративни податоци — Смелт-Инг ДОО (мк / en)

const COMPANY_MK = {
  name: 'Смелт-Инг ДОО',
  tagline: 'Електро опрема и материјали. Од 1996.',
  founded: 1996,
  motto:
    'Квалитетот е најдобриот бизнис план. Квалитет значи да се работи правилно кога никој не гледа.',
  hq: {
    label: 'Скопје — седиште',
    address: 'ул. „Кузман Јосифовски Питу“ бр. 26',
    city: '1000 Скопје',
    phone: '+389 2 2464100',
    email: 'kontakt@smelt-ing.mk',
  },
  factory: {
    label: 'Велес — магацин и производство',
    address: 'Индустриска зона Речани бб',
    city: '1400 Велес',
    phone: '+389 43 231 XXX',
    email: 'proizvodstvo@smelt-ing.mk',
  },
  workHours: 'Пон – Пет / 07:30 – 15:30 ч.',
  edb: '4030996XXXXXX',
}

const COMPANY_EN = {
  name: 'Smelt-Ing LLC',
  tagline: 'Electrical equipment and materials. Since 1996.',
  founded: 1996,
  motto: 'Quality is the best business plan. Quality means doing it right when no one is watching.',
  hq: {
    label: 'Skopje — Headquarters',
    address: '26 Kuzman Josifovski Pitu St.',
    city: '1000 Skopje',
    phone: '+389 2 2464100',
    email: 'kontakt@smelt-ing.mk',
  },
  factory: {
    label: 'Veles — warehouse and production',
    address: 'Industrial zone Rechani bb',
    city: '1400 Veles',
    phone: '+389 43 231 XXX',
    email: 'proizvodstvo@smelt-ing.mk',
  },
  workHours: 'Mon – Fri / 07:30 – 15:30',
  edb: '4030996XXXXXX',
}

export const getCompany = (lang) => (lang === 'en' ? COMPANY_EN : COMPANY_MK)

const NAV_LINKS_MK = [
  { to: '/za-nas', label: 'За нас' },
  { to: '/kabli', label: 'Кабли и регали' },
  { to: '/oprema', label: 'НН и СН опрема' },
  { to: '/zastita', label: 'Осветлување и заштита' },
  { to: '/dodatoci', label: 'Додатоци' },
  { to: '/sertifikati', label: 'Сертификати' },
  { to: '/kontakt', label: 'Контакт' },
]

const NAV_LINKS_EN = [
  { to: '/za-nas', label: 'About us' },
  { to: '/kabli', label: 'Cables & trays' },
  { to: '/oprema', label: 'LV & MV equipment' },
  { to: '/zastita', label: 'Lighting & protection' },
  { to: '/dodatoci', label: 'Accessories' },
  { to: '/sertifikati', label: 'Certificates' },
  { to: '/kontakt', label: 'Contact' },
]

export const getNavLinks = (lang) => (lang === 'en' ? NAV_LINKS_EN : NAV_LINKS_MK)

// 4 категории — секоја со своја страница
const CATEGORIES_MK = [
  {
    num: '01',
    to: '/kabli',
    title: 'Кабли и кабелски регали',
    short: 'Енергетски кабли за секој пресек. Регали што го носат товарот.',
    items: ['Енергетски кабли', 'Кабелски регали'],
    image: '/images/kabli.webp',
    imageLabel: 'Кабли и регали',
  },
  {
    num: '02',
    to: '/oprema',
    title: 'НН и СН опрема',
    short: 'Трансформатори, ормари и опрема. Спремни за монтажа.',
    items: ['Трансформатори', 'НН ормари', 'НН и СН електро опрема'],
    image: '/images/nn-sn-oprema.jpg',
    imageLabel: 'НН и СН опрема',
  },
  {
    num: '03',
    to: '/zastita',
    title: 'Осветлување и заштита',
    short: 'Светло каде што треба. Заштита од гром — до земја.',
    items: ['Осветлување', 'Громобранска заштита', 'Заземјување'],
    image: '/images/osvetluvanje.webp',
    imageLabel: 'Осветлување и заштита',
  },
  {
    num: '04',
    to: '/dodatoci',
    title: 'Електро додатоци',
    short: 'Ситниците што држат се заедно. Секогаш на залиха.',
    items: ['Стопици', 'Уводници', 'Врски и држачи'],
    image: '/images/stopici.webp',
    imageLabel: 'Електро додатоци',
  },
]

const CATEGORIES_EN = [
  {
    num: '01',
    to: '/kabli',
    title: 'Cables and cable trays',
    short: 'Power cables for every cross-section. Trays that carry the load.',
    items: ['Power cables', 'Cable trays'],
    image: '/images/kabli.webp',
    imageLabel: 'Cables and trays',
  },
  {
    num: '02',
    to: '/oprema',
    title: 'LV & MV equipment',
    short: 'Transformers, cabinets and equipment. Ready for installation.',
    items: ['Transformers', 'LV cabinets', 'LV & MV electrical equipment'],
    image: '/images/nn-sn-oprema.jpg',
    imageLabel: 'LV & MV equipment',
  },
  {
    num: '03',
    to: '/zastita',
    title: 'Lighting and protection',
    short: 'Light where you need it. Lightning protection — down to earth.',
    items: ['Lighting', 'Lightning protection', 'Earthing'],
    image: '/images/osvetluvanje.webp',
    imageLabel: 'Lighting and protection',
  },
  {
    num: '04',
    to: '/dodatoci',
    title: 'Electrical accessories',
    short: 'The small parts that hold everything together. Always in stock.',
    items: ['Cable lugs', 'Cable glands', 'Ties and clamps'],
    image: '/images/stopici.webp',
    imageLabel: 'Electrical accessories',
  },
]

export const getCategories = (lang) => (lang === 'en' ? CATEGORIES_EN : CATEGORIES_MK)
