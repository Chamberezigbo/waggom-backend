/**
 * Church website CMS: the definition of every editable section.
 *
 * Each section is one block of a public page. Its `fields` describe the shape
 * of the section's `content` JSON. The backend validates saves against them and
 * the admin portal builds each edit form from them (GET /api/admin/cms/schemas).
 *
 * Image fields hold either an uploaded file path (/uploads/...) or a path to an
 * image bundled with the frontend (/images/...).
 */
import { BadRequestError } from '../utils/AppError.js';
import { SCHOOL_DEFS } from './schoolSchemas.js';

export type ScalarFieldType =
  | 'text'
  | 'textarea'
  | 'image'
  | 'url'
  | 'icon'
  | 'email'
  | 'phone'
  | 'number'
  | 'boolean';

export interface ScalarField {
  name: string;
  label: string;
  type: ScalarFieldType;
  required?: boolean;
  help?: string;
}

export interface ListField {
  name: string;
  label: string;
  type: 'list';
  itemLabel: string;
  /** Fields of each item. A list may hold one more list (e.g. a department's courses). */
  fields: Field[];
  max?: number;
  help?: string;
}

export type Field = ScalarField | ListField;

export interface SectionDef {
  key: string;
  /** Which website the section belongs to. Church is the default. */
  site?: CmsSite;
  page: CmsPage;
  label: string;
  /** Id of the DOM anchor the nav links scroll to, if any. */
  anchor?: string;
  /** Layout sections are always present and cannot be reordered. */
  fixed?: boolean;
  fields: Field[];
}

export const CMS_SITES = ['church', 'school'] as const;
export type CmsSite = (typeof CMS_SITES)[number];

export const CMS_PAGES = [
  'layout',
  'home',
  'about',
  'academic',
  'admission',
  'calendar',
  'policies',
  'more',
  'news',
  'events',
] as const;
export type CmsPage = (typeof CMS_PAGES)[number];

/** Pages each website has. */
export const SITE_PAGES: Record<CmsSite, readonly CmsPage[]> = {
  church: ['layout', 'home', 'about', 'more', 'news', 'events'],
  school: ['layout', 'home', 'about', 'academic', 'admission', 'calendar', 'policies', 'more', 'news'],
};

const heading = (label = 'Heading'): ScalarField => ({ name: 'heading', label, type: 'text' });
const intro = (label = 'Intro text'): ScalarField => ({ name: 'text', label, type: 'textarea' });
const quote: ScalarField[] = [
  { name: 'quote', label: 'Scripture quote', type: 'textarea' },
  { name: 'quoteRef', label: 'Scripture reference', type: 'text' },
];

const CHURCH_DEFS: SectionDef[] = [
  // ---------- Layout (shared by every page) ----------
  {
    key: 'layout.header',
    page: 'layout',
    label: 'Header',
    fixed: true,
    fields: [
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'logoAlt', label: 'Logo description', type: 'text' },
      { name: 'showDonate', label: 'Show Donate button', type: 'boolean' },
      { name: 'donateLabel', label: 'Donate button text', type: 'text' },
      { name: 'donateLink', label: 'Donate button link', type: 'url' },
    ],
  },
  {
    key: 'layout.footer',
    page: 'layout',
    label: 'Footer',
    fixed: true,
    fields: [
      { name: 'logo', label: 'Logo', type: 'image' },
      { name: 'tagline', label: 'Tagline', type: 'textarea' },
      { name: 'address', label: 'Address', type: 'textarea' },
      { name: 'phone', label: 'Phone', type: 'phone' },
      { name: 'email', label: 'Email', type: 'email' },
      {
        name: 'links',
        label: 'Footer links',
        type: 'list',
        itemLabel: 'Link',
        help: 'Links are grouped into columns by their column title.',
        fields: [
          { name: 'column', label: 'Column title', type: 'text', required: true },
          { name: 'label', label: 'Link text', type: 'text', required: true },
          { name: 'url', label: 'Link', type: 'url' },
        ],
      },
      { name: 'copyright', label: 'Copyright text', type: 'text', help: 'The current year is added in front automatically.' },
    ],
  },
  {
    key: 'layout.seo',
    page: 'layout',
    label: 'Search engines & sharing',
    fixed: true,
    fields: [
      { name: 'title', label: 'Site title', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'keywords', label: 'Keywords (comma separated)', type: 'text' },
      { name: 'url', label: 'Website address', type: 'url' },
      { name: 'image', label: 'Share image', type: 'image' },
    ],
  },

  // ---------- Home ----------
  {
    key: 'home.hero',
    page: 'home',
    label: 'Hero slideshow',
    fields: [
      { name: 'autoplaySeconds', label: 'Seconds per slide', type: 'number' },
      {
        name: 'slides',
        label: 'Slides',
        type: 'list',
        itemLabel: 'Slide',
        max: 10,
        fields: [
          { name: 'image', label: 'Background image', type: 'image', required: true },
          { name: 'title', label: 'Title', type: 'text' },
          { name: 'subtitle', label: 'Subtitle', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  },
  {
    key: 'home.features',
    page: 'home',
    label: 'Feature cards',
    fields: [
      {
        name: 'items',
        label: 'Cards',
        type: 'list',
        itemLabel: 'Card',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'text' },
          { name: 'link', label: 'Link (optional)', type: 'url' },
        ],
      },
    ],
  },
  {
    key: 'home.stats',
    page: 'home',
    label: 'Statistics',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Statistics',
        type: 'list',
        itemLabel: 'Statistic',
        max: 6,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'value', label: 'Number', type: 'number', required: true },
          { name: 'suffix', label: 'Suffix (e.g. +)', type: 'text' },
          { name: 'title', label: 'Title', type: 'text' },
          { name: 'subtitle', label: 'Subtitle', type: 'text' },
        ],
      },
    ],
  },
  {
    key: 'home.news_ticker',
    page: 'home',
    label: 'News ticker',
    fields: [
      { name: 'label', label: 'Badge text', type: 'text' },
      { name: 'count', label: 'Number of latest news to show', type: 'number' },
      { name: 'buttonText', label: '"See all" button text', type: 'text' },
    ],
  },
  {
    key: 'home.programs',
    page: 'home',
    label: 'Featured programs',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Programs',
        type: 'list',
        itemLabel: 'Program',
        max: 12,
        fields: [
          { name: 'image', label: 'Image', type: 'image' },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'duration', label: 'Duration', type: 'text' },
          { name: 'durationTwo', label: 'Second duration (optional)', type: 'text' },
          { name: 'mode', label: 'Mode (e.g. On-Campus)', type: 'text' },
        ],
      },
    ],
  },
  {
    key: 'home.testimonials',
    page: 'home',
    label: 'Featured testimonials',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Testimonials',
        type: 'list',
        itemLabel: 'Testimonial',
        max: 12,
        fields: [
          { name: 'text', label: 'Testimonial', type: 'textarea', required: true },
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'role', label: 'Role / detail', type: 'text' },
          { name: 'image', label: 'Photo', type: 'image' },
        ],
      },
    ],
  },
  {
    key: 'home.events',
    page: 'home',
    label: 'Upcoming events',
    fields: [
      heading(),
      intro(),
      { name: 'perPage', label: 'Events per page', type: 'number' },
      { name: 'emptyText', label: 'Text when there are no events', type: 'text' },
    ],
  },

  // ---------- About ----------
  {
    key: 'about.who_we_are',
    page: 'about',
    label: 'Who we are',
    anchor: 'who-we-are',
    fields: [
      heading(),
      { name: 'body', label: 'Text', type: 'textarea', help: 'Leave an empty line between paragraphs.' },
      ...quote,
      { name: 'buttonText', label: 'Button text (scrolls to Our Beliefs)', type: 'text' },
      { name: 'image1', label: 'Image 1 (top left)', type: 'image' },
      { name: 'image2', label: 'Image 2 (right)', type: 'image' },
      { name: 'image3', label: 'Image 3 (bottom)', type: 'image' },
    ],
  },
  {
    key: 'about.beliefs',
    page: 'about',
    label: 'Our beliefs',
    anchor: 'our-beliefs',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Beliefs',
        type: 'list',
        itemLabel: 'Belief',
        max: 40,
        fields: [
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'verse', label: 'Bible reference', type: 'text' },
        ],
      },
    ],
  },
  {
    key: 'about.activities',
    page: 'about',
    label: 'Our activities',
    anchor: 'our-activities',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Activities',
        type: 'list',
        itemLabel: 'Activity',
        max: 20,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'schedule', label: 'When (e.g. Every Thursday)', type: 'text' },
          { name: 'time', label: 'Time', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  },
  {
    key: 'about.leadership',
    page: 'about',
    label: 'Leadership team',
    anchor: 'leadership',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Leaders',
        type: 'list',
        itemLabel: 'Leader',
        max: 30,
        fields: [
          { name: 'image', label: 'Photo', type: 'image' },
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'role', label: 'Role', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  },

  // ---------- More ----------
  {
    key: 'more.missions',
    page: 'more',
    label: 'Missions',
    anchor: 'missions',
    fields: [
      heading(),
      ...quote,
      intro(),
      { name: 'body', label: 'Main text', type: 'textarea', help: 'Leave an empty line between paragraphs.' },
      {
        name: 'items',
        label: 'Highlights',
        type: 'list',
        itemLabel: 'Highlight',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
      { name: 'contactText', label: 'Contact line text', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'phone' },
    ],
  },
  {
    key: 'more.education',
    page: 'more',
    label: 'Education',
    anchor: 'education',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Schools',
        type: 'list',
        itemLabel: 'School',
        max: 10,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'motto', label: 'Motto (optional)', type: 'text' },
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'note', label: 'Note', type: 'text' },
          { name: 'email', label: 'Email', type: 'email' },
        ],
      },
    ],
  },
  {
    key: 'more.prayer',
    page: 'more',
    label: 'Prayer department',
    anchor: 'prayer-department',
    fields: [
      heading(),
      intro(),
      { name: 'body', label: 'Text above the quote', type: 'textarea' },
      ...quote,
      { name: 'bodyTwo', label: 'Text below the quote', type: 'textarea' },
      { name: 'phone', label: 'Phone', type: 'phone' },
      { name: 'email', label: 'Email', type: 'email' },
    ],
  },
  {
    key: 'more.partner',
    page: 'more',
    label: 'Partner with us',
    anchor: 'partner-with-us',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Ways to partner',
        type: 'list',
        itemLabel: 'Option',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          { name: 'title', label: 'Title', type: 'text', required: true },
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
      { name: 'contactText', label: 'Contact line text', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'phone', label: 'Phone', type: 'phone' },
    ],
  },
  {
    key: 'more.support',
    page: 'more',
    label: 'Support the ministry (giving)',
    anchor: 'support-the-ministry',
    fields: [
      heading(),
      intro(),
      {
        name: 'categories',
        label: 'Giving categories',
        type: 'list',
        itemLabel: 'Category',
        max: 10,
        fields: [{ name: 'label', label: 'Name', type: 'text', required: true }],
      },
      {
        name: 'amounts',
        label: 'Suggested amounts',
        type: 'list',
        itemLabel: 'Amount',
        max: 10,
        fields: [{ name: 'label', label: 'Amount (e.g. ₦1000)', type: 'text', required: true }],
      },
      { name: 'categoriesTitle', label: 'Giving categories title', type: 'text' },
      { name: 'amountTitle', label: 'Amount title', type: 'text' },
      { name: 'customAmountPlaceholder', label: 'Custom amount box hint', type: 'text' },
      { name: 'nameLabel', label: 'Full name label', type: 'text' },
      { name: 'namePlaceholder', label: 'Full name box hint', type: 'text' },
      { name: 'anonymousLabel', label: 'Give anonymously label', type: 'text' },
      { name: 'noteLabel', label: 'Optional note label', type: 'text' },
      { name: 'paymentTitle', label: 'Payment methods title', type: 'text' },
      {
        name: 'paymentMethods',
        label: 'Payment methods',
        type: 'list',
        itemLabel: 'Payment method',
        max: 10,
        fields: [{ name: 'label', label: 'Name', type: 'text', required: true }],
      },
      {
        name: 'instructions',
        label: 'How to give (account details, instructions)',
        type: 'textarea',
        help: 'Shown in a highlighted box under the form, for example bank name, account name and number. Leave empty to hide it.',
      },
    ],
  },
  {
    key: 'more.testimonies',
    page: 'more',
    label: 'Community testimonies',
    anchor: 'testimonies',
    fields: [
      heading(),
      intro(),
      { name: 'buttonText', label: '"Share" button text', type: 'text' },
      { name: 'emptyTitle', label: 'Title when there are none', type: 'text' },
      { name: 'emptyText', label: 'Text when there are none', type: 'text' },
    ],
  },
  {
    key: 'more.gallery',
    page: 'more',
    label: 'Media gallery',
    anchor: 'gallery',
    fields: [
      heading(),
      {
        name: 'images',
        label: 'Photos',
        type: 'list',
        itemLabel: 'Photo',
        max: 100,
        fields: [
          { name: 'image', label: 'Photo', type: 'image', required: true },
          { name: 'caption', label: 'Caption', type: 'text' },
        ],
      },
    ],
  },
  {
    key: 'more.contact',
    page: 'more',
    label: 'Contact us',
    anchor: 'contact-us',
    fields: [
      heading(),
      intro(),
      { name: 'address', label: 'Address', type: 'textarea' },
      { name: 'phone', label: 'Phone', type: 'phone' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'mapLat', label: 'Map latitude', type: 'number' },
      { name: 'mapLng', label: 'Map longitude', type: 'number' },
      { name: 'mapZoom', label: 'Map zoom (1-19)', type: 'number' },
      { name: 'linksHeading', label: 'Helpful links heading', type: 'text' },
      {
        name: 'links',
        label: 'Helpful links',
        type: 'list',
        itemLabel: 'Link',
        max: 10,
        fields: [
          { name: 'label', label: 'Text', type: 'text', required: true },
          { name: 'url', label: 'Link', type: 'url', required: true },
        ],
      },
    ],
  },

  // ---------- News page ----------
  {
    key: 'news.header',
    page: 'news',
    label: 'News page header',
    fields: [
      heading(),
      intro(),
      {
        name: 'categories',
        label: 'Filter tabs',
        type: 'list',
        itemLabel: 'Category',
        max: 10,
        help: 'Must match the category given to news posts.',
        fields: [{ name: 'label', label: 'Category', type: 'text', required: true }],
      },
    ],
  },

  // ---------- Events calendar page ----------
  {
    key: 'events.header',
    page: 'events',
    label: 'Events calendar header',
    fields: [heading(), intro()],
  },
];

/**
 * The school's More and News pages are the same as the church's, so they reuse
 * the church section definitions under `school.` keys.
 */
export const SHARED_SECTION_KEYS = ['more.support', 'more.testimonies', 'more.gallery', 'more.contact', 'news.header'];
const SCHOOL_COPIES: SectionDef[] = CHURCH_DEFS.filter((d) => SHARED_SECTION_KEYS.includes(d.key)).map((d) => ({
  ...d,
  key: `school.${d.key}`,
  site: 'school' as const,
}));

/** Every editable section of both websites. */
export const SECTION_DEFS: SectionDef[] = [...CHURCH_DEFS, ...SCHOOL_DEFS, ...SCHOOL_COPIES];

const DEF_BY_KEY = new Map(SECTION_DEFS.map((d) => [d.key, d]));

export function getSectionDef(key: string): SectionDef | undefined {
  return DEF_BY_KEY.get(key);
}

export function isCmsSite(site: unknown): site is CmsSite {
  return typeof site === 'string' && (CMS_SITES as readonly string[]).includes(site);
}

export function isCmsPage(page: string, site: CmsSite = 'church'): page is CmsPage {
  return (SITE_PAGES[site] as readonly string[]).includes(page);
}

export function siteOf(def: SectionDef): CmsSite {
  return def.site ?? 'church';
}

const MAX_TEXT = 20_000;
const DEFAULT_LIST_MAX = 100;

function validateScalar(field: ScalarField, value: unknown, path: string): unknown {
  const empty = value === undefined || value === null || value === '';
  if (empty) {
    if (field.required) throw new BadRequestError(`${path} is required`);
    if (field.type === 'boolean') return false;
    return field.type === 'number' ? null : '';
  }

  switch (field.type) {
    case 'number': {
      const n = typeof value === 'string' ? Number(value) : value;
      if (typeof n !== 'number' || !Number.isFinite(n)) throw new BadRequestError(`${path} must be a number`);
      return n;
    }
    case 'boolean':
      if (typeof value !== 'boolean') throw new BadRequestError(`${path} must be true or false`);
      return value;
    default: {
      if (typeof value !== 'string') throw new BadRequestError(`${path} must be text`);
      if (value.length > MAX_TEXT) throw new BadRequestError(`${path} is too long`);
      const trimmed = value.trim();
      if ((field.type === 'url' || field.type === 'image') && /^\s*javascript:/i.test(trimmed)) {
        throw new BadRequestError(`${path} is not a valid link`);
      }
      return trimmed;
    }
  }
}

function validateFields(fields: Field[], input: unknown, path: string): Record<string, unknown> {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new BadRequestError(`${path} must be an object`);
  }
  const obj = input as Record<string, unknown>;
  const out: Record<string, unknown> = {};

  for (const field of fields) {
    const value = obj[field.name];
    const fieldPath = path ? `${path}.${field.name}` : field.name;

    if (field.type === 'list') {
      const items = value ?? [];
      if (!Array.isArray(items)) throw new BadRequestError(`${fieldPath} must be a list`);
      const max = field.max ?? DEFAULT_LIST_MAX;
      if (items.length > max) throw new BadRequestError(`${fieldPath} can have at most ${max} items`);
      out[field.name] = items.map((item, i) => validateFields(field.fields, item, `${fieldPath}[${i}]`));
    } else {
      out[field.name] = validateScalar(field, value, fieldPath);
    }
  }
  // Unknown keys are dropped on purpose.
  return out;
}

/** Validates and normalises a section's content. Throws BadRequestError on invalid input. */
export function validateContent(key: string, content: unknown): Record<string, unknown> {
  const def = getSectionDef(key);
  if (!def) throw new BadRequestError(`Unknown section: ${key}`);
  return validateFields(def.fields, content, '');
}
