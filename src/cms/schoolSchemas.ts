/**
 * School website (WATHS) CMS: the definition of every editable section.
 * Keys start with `school.` so they never clash with the church website's.
 * See sectionSchemas.ts for how fields are validated and turned into forms.
 */
import type { Field, ScalarField, SectionDef } from './sectionSchemas.js';

const heading = (label = 'Heading'): ScalarField => ({ name: 'heading', label, type: 'text' });
const intro = (label = 'Intro text'): ScalarField => ({ name: 'text', label, type: 'textarea' });
const text = (name: string, label: string, extra: Partial<ScalarField> = {}): ScalarField => ({ name, label, type: 'text', ...extra });

const school = (def: Omit<SectionDef, 'site'>): SectionDef => ({ ...def, site: 'school' });

/** A list of plain text lines, e.g. bullet points. */
const lines = (name: string, label: string, itemLabel: string, max = 20): Field => ({
  name,
  label,
  type: 'list',
  itemLabel,
  max,
  fields: [{ name: 'text', label: 'Text', type: 'textarea', required: true }],
});

export const SCHOOL_DEFS: SectionDef[] = [
  // ---------- Layout ----------
  school({
    key: 'school.layout.header',
    page: 'layout',
    label: 'Header',
    fixed: true,
    fields: [
      { name: 'logo', label: 'Logo', type: 'image' },
      text('logoAlt', 'Logo description'),
      { name: 'showApply', label: 'Show Apply button', type: 'boolean' },
      text('applyLabel', 'Apply button text'),
      { name: 'applyLink', label: 'Apply button link', type: 'url' },
      { name: 'showStudentLogin', label: 'Show Student Login link', type: 'boolean' },
      text('studentLoginLabel', 'Student Login text'),
      { name: 'studentLoginUrl', label: 'Student Login link', type: 'url' },
    ],
  }),
  school({
    key: 'school.layout.footer',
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
          text('column', 'Column title', { required: true }),
          text('label', 'Link text', { required: true }),
          { name: 'url', label: 'Link', type: 'url' },
        ],
      },
      text('copyright', 'Copyright text'),
      {
        name: 'legalLinks',
        label: 'Bottom links (privacy, terms…)',
        type: 'list',
        itemLabel: 'Link',
        max: 6,
        fields: [text('label', 'Link text', { required: true }), { name: 'url', label: 'Link', type: 'url' }],
      },
    ],
  }),
  school({
    key: 'school.layout.seo',
    page: 'layout',
    label: 'Search engines & sharing',
    fixed: true,
    fields: [
      text('title', 'Page title'),
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'image', label: 'Sharing image', type: 'image' },
    ],
  }),

  // ---------- Home ----------
  school({
    key: 'school.home.hero',
    page: 'home',
    label: 'Hero slider',
    fields: [
      text('primaryLabel', 'First button text'),
      { name: 'primaryLink', label: 'First button link', type: 'url' },
      text('secondaryLabel', 'Second button text'),
      { name: 'secondaryLink', label: 'Second button link', type: 'url' },
      {
        name: 'slides',
        label: 'Slides',
        type: 'list',
        itemLabel: 'Slide',
        max: 10,
        fields: [
          { name: 'image', label: 'Background image', type: 'image', required: true },
          text('title1', 'Headline word 1'),
          text('title2', 'Headline word 2'),
          text('title3', 'Headline word 3'),
          text('subtitle', 'Subtitle'),
          text('description', 'Description'),
        ],
      },
    ],
  }),
  school({
    key: 'school.home.features',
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
          text('title', 'Title', { required: true }),
          text('description', 'Description'),
          { name: 'link', label: 'Link (optional)', type: 'url' },
        ],
      },
    ],
  }),
  school({
    key: 'school.home.stats',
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
          text('suffix', 'Suffix (e.g. +)'),
          text('title', 'Title'),
          text('subtitle', 'Subtitle'),
        ],
      },
    ],
  }),
  school({
    key: 'school.home.news_ticker',
    page: 'home',
    label: 'News ticker',
    fields: [text('label', 'Label'), text('seeAllLabel', '"See all" link text')],
  }),
  school({
    key: 'school.home.programs',
    page: 'home',
    label: 'Featured programs',
    fields: [
      heading(),
      intro(),
      text('buttonLabel', 'Bottom button text'),
      { name: 'buttonLink', label: 'Bottom button link', type: 'url' },
      {
        name: 'items',
        label: 'Programs',
        type: 'list',
        itemLabel: 'Program',
        max: 12,
        fields: [
          text('title', 'Title', { required: true }),
          { name: 'description', label: 'Description', type: 'textarea' },
          text('duration', 'Duration'),
          text('durationTwo', 'Second duration (optional)'),
          text('mode', 'Mode (e.g. On-Campus)'),
          { name: 'image', label: 'Image', type: 'image' },
          { name: 'link', label: 'Learn more link', type: 'url' },
        ],
      },
    ],
  }),
  school({
    key: 'school.home.testimonials',
    page: 'home',
    label: 'Student testimonies',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Testimonies',
        type: 'list',
        itemLabel: 'Testimony',
        max: 12,
        fields: [
          { name: 'text', label: 'Testimony', type: 'textarea', required: true },
          text('name', 'Name', { required: true }),
          text('degree', 'Programme / year'),
          { name: 'image', label: 'Photo', type: 'image' },
        ],
      },
    ],
  }),
  school({
    key: 'school.home.events',
    page: 'home',
    label: 'Upcoming events (heading)',
    fields: [heading(), intro(), text('buttonLabel', 'Calendar link text')],
  }),

  // ---------- About ----------
  school({
    key: 'school.about.hero',
    page: 'about',
    label: 'About banner',
    anchor: 'our-story',
    fields: [
      heading(),
      intro(),
      text('buttonLabel', 'Button text'),
      { name: 'buttonLink', label: 'Button link', type: 'url' },
      { name: 'image1', label: 'Picture 1 (large, bottom)', type: 'image' },
      { name: 'image2', label: 'Picture 2 (right)', type: 'image' },
      { name: 'image3', label: 'Picture 3 (top left)', type: 'image' },
    ],
  }),
  school({
    key: 'school.about.journey',
    page: 'about',
    label: 'Our journey (timeline)',
    anchor: 'our-journey',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Timeline',
        type: 'list',
        itemLabel: 'Milestone',
        max: 30,
        help: 'The title is shown in gold; if it is empty the year is shown instead.',
        fields: [
          text('year', 'Year'),
          text('title', 'Title (optional)'),
          { name: 'description', label: 'Description', type: 'textarea', required: true },
        ],
      },
    ],
  }),
  school({
    key: 'school.about.drives',
    page: 'about',
    label: 'What drives us (mission, vision, philosophy)',
    anchor: 'what-drives-us',
    fields: [
      heading(),
      intro(),
      text('missionTitle', 'Mission title'),
      lines('mission', 'Mission points', 'Point'),
      text('visionTitle', 'Vision title'),
      { name: 'vision', label: 'Vision', type: 'textarea' },
      text('philosophyTitle', 'Philosophy title'),
      lines('philosophy', 'Philosophy points', 'Point'),
    ],
  }),
  school({
    key: 'school.about.accreditation',
    page: 'about',
    label: 'Accreditation & partnership',
    anchor: 'accreditation',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Cards',
        type: 'list',
        itemLabel: 'Card',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  }),
  school({
    key: 'school.about.leadership',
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
        max: 20,
        fields: [
          text('name', 'Name', { required: true }),
          text('role', 'Role'),
          { name: 'bio', label: 'Short description', type: 'textarea' },
          { name: 'image', label: 'Photo', type: 'image' },
        ],
      },
    ],
  }),
  school({
    key: 'school.about.download',
    page: 'about',
    label: 'Download institutional profile',
    anchor: 'download-institutional-profile',
    fields: [
      heading(),
      intro(),
      text('buttonLabel', 'Button text'),
      { name: 'fileUrl', label: 'Link to the PDF', type: 'url', help: 'Paste the address of the PDF. Leave empty to hide the button.' },
      text('note', 'Small print (e.g. PDF • 2.4 MB)'),
    ],
  }),

  // ---------- Academics ----------
  school({
    key: 'school.academic.search',
    page: 'academic',
    label: 'Search bar',
    fixed: true,
    fields: [
      text('searchPlaceholder', 'Search box hint'),
      text('allLevelsLabel', '"All levels" option'),
      text('allDepartmentsLabel', '"All departments" option'),
    ],
  }),
  school({
    key: 'school.academic.departments',
    page: 'academic',
    label: 'Departments and courses',
    fields: [
      heading(),
      text('countLabel', 'Word after the count (e.g. Departments)'),
      text('viewCoursesLabel', '"View courses" button text'),
      text('coursesTitle', 'Course list title'),
      text('emptyText', 'Text when nothing matches the search'),
      {
        name: 'items',
        label: 'Departments',
        type: 'list',
        itemLabel: 'Department',
        max: 30,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Name', { required: true }),
          { name: 'description', label: 'Description', type: 'textarea' },
          { name: 'tags', label: 'Topics (one per line)', type: 'textarea' },
          {
            name: 'courses',
            label: 'Courses',
            type: 'list',
            itemLabel: 'Course',
            max: 200,
            fields: [
              text('code', 'Course code', { required: true }),
              text('title', 'Title', { required: true }),
              text('level', 'Level (e.g. Undergraduate, Master\'s, Certificate)'),
              text('type', 'Type (Core or Elective)'),
              { name: 'description', label: 'Description', type: 'textarea' },
              { name: 'credits', label: 'Credits', type: 'number' },
              { name: 'semester', label: 'Semester', type: 'number' },
              text('prerequisite', 'Prerequisite'),
            ],
          },
        ],
      },
    ],
  }),
  school({
    key: 'school.academic.quick_links',
    page: 'academic',
    label: 'Quick links',
    fields: [
      heading(),
      {
        name: 'items',
        label: 'Links',
        type: 'list',
        itemLabel: 'Link',
        max: 10,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          text('subtitle', 'Subtitle'),
          { name: 'link', label: 'Link', type: 'url' },
        ],
      },
    ],
  }),
  school({
    key: 'school.academic.brochure',
    page: 'academic',
    label: 'Request brochure box',
    fields: [
      text('heading', 'Title'),
      intro('Text'),
      text('buttonLabel', 'Button text'),
      { name: 'buttonLink', label: 'Button link (e.g. link to the PDF)', type: 'url' },
      text('note', 'Small print'),
    ],
  }),
  school({
    key: 'school.academic.highlights',
    page: 'academic',
    label: 'Program highlights',
    fields: [
      heading(),
      text('emptyText', 'Text when nothing matches the search'),
      {
        name: 'items',
        label: 'Programs',
        type: 'list',
        itemLabel: 'Program',
        max: 12,
        fields: [
          text('title', 'Title', { required: true }),
          text('duration', 'Duration'),
          text('type', 'Study type'),
          text('level', 'Level (Undergraduate, Masters or Certificate)'),
          { name: 'description', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  }),

  // ---------- Academic calendar ----------
  school({
    key: 'school.calendar.header',
    page: 'calendar',
    label: 'Calendar heading',
    fixed: true,
    fields: [heading(), text('text', 'Academic year (e.g. 2025 / 2026 Academic Year)')],
  }),
  school({
    key: 'school.calendar.semesters',
    page: 'calendar',
    label: 'Semester dates',
    fields: [
      {
        name: 'items',
        label: 'Dates',
        type: 'list',
        itemLabel: 'Date',
        max: 100,
        help: 'Dates are grouped by semester, then by group, in the order listed here.',
        fields: [
          text('semester', 'Semester (e.g. First Semester)', { required: true }),
          text('group', 'Group (e.g. Academic Activities)', { required: true }),
          text('date', 'Date (e.g. Sep 1, 2025)', { required: true }),
          text('event', 'What happens', { required: true }),
        ],
      },
    ],
  }),
  school({
    key: 'school.calendar.special',
    page: 'calendar',
    label: 'Special events (year-round)',
    fields: [
      text('heading', 'Title'),
      text('subtitle', 'Subtitle'),
      {
        name: 'items',
        label: 'Events',
        type: 'list',
        itemLabel: 'Event',
        max: 30,
        fields: [text('date', 'Date', { required: true }), text('event', 'Event', { required: true })],
      },
    ],
  }),

  // ---------- Academic policies ----------
  school({
    key: 'school.policies.header',
    page: 'policies',
    label: 'Policies heading',
    fixed: true,
    fields: [heading(), intro()],
  }),
  school({
    key: 'school.policies.items',
    page: 'policies',
    label: 'Policy groups',
    fields: [
      {
        name: 'items',
        label: 'Policy groups',
        type: 'list',
        itemLabel: 'Group',
        max: 40,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          { name: 'points', label: 'Points (one per line)', type: 'textarea' },
        ],
      },
    ],
  }),
  school({
    key: 'school.policies.actions',
    page: 'policies',
    label: 'Buttons at the bottom',
    fields: [
      text('downloadLabel', 'Download button text'),
      { name: 'downloadLink', label: 'Download link (PDF)', type: 'url', help: 'Leave empty to hide the button.' },
      text('helpLabel', 'Help button text'),
      { name: 'helpLink', label: 'Help button link', type: 'url', help: 'Leave empty to hide the button.' },
    ],
  }),

  // ---------- Admissions ----------
  school({
    key: 'school.admission.hero',
    page: 'admission',
    label: 'Admissions banner',
    anchor: 'admission-process',
    fields: [
      text('badge', 'Badge text'),
      text('heading', 'Headline'),
      intro('Text'),
      text('buttonLabel', 'Button text'),
      { name: 'buttonLink', label: 'Button link', type: 'url' },
      {
        name: 'stats',
        label: 'Figures',
        type: 'list',
        itemLabel: 'Figure',
        max: 4,
        fields: [text('number', 'Number (e.g. 500+)', { required: true }), text('label', 'Label')],
      },
      { name: 'image', label: 'Picture', type: 'image' },
    ],
  }),
  school({
    key: 'school.admission.process',
    page: 'admission',
    label: 'Admission process (steps)',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Steps',
        type: 'list',
        itemLabel: 'Step',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          { name: 'text', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  }),
  school({
    key: 'school.admission.requirements',
    page: 'admission',
    label: 'Admission requirements',
    anchor: 'adnmission-requirements',
    fields: [
      heading(),
      intro(),
      {
        name: 'items',
        label: 'Programme levels',
        type: 'list',
        itemLabel: 'Level',
        max: 6,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          { name: 'points', label: 'Requirements (one per line)', type: 'textarea' },
        ],
      },
    ],
  }),
  school({
    key: 'school.admission.programs',
    page: 'admission',
    label: 'Programs to choose from (fees)',
    anchor: 'program-to-choose-from',
    fields: [
      text('deadlineLabel', 'Deadline label'),
      { name: 'deadlineText', label: 'Deadline text', type: 'textarea' },
      heading(),
      intro(),
      text('tuitionLabel', 'Tuition heading'),
      text('chargesLabel', 'Additional charges heading'),
      {
        name: 'items',
        label: 'Programs',
        type: 'list',
        itemLabel: 'Program',
        max: 8,
        fields: [
          { name: 'icon', label: 'Icon', type: 'icon' },
          text('title', 'Title', { required: true }),
          text('duration', 'Duration'),
          text('mode', 'Mode (e.g. On-Campus)'),
          text('tuition', 'Tuition fee (e.g. ₦100,000)'),
          { name: 'courses', label: 'Courses offered (one per line)', type: 'textarea' },
          { name: 'charges', label: 'Additional charges (one per line)', type: 'textarea' },
        ],
      },
    ],
  }),
  school({
    key: 'school.admission.application',
    page: 'admission',
    label: 'Online application form',
    anchor: 'online-application',
    fields: [],
  }),
];
