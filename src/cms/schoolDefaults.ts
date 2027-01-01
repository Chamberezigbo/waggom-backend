/**
 * Default content for every school website section: what the site showed
 * before it became admin-editable. Used to create missing sections on server
 * start and by "Restore original" in the admin portal.
 *
 * Paths starting with /images/ point to images bundled with the school
 * frontend (wagom-edu-frontend/public/images).
 */
const APPLY = '/admission#online-application';

export const SCHOOL_DEFAULTS: Record<string, Record<string, unknown>> = {
  'school.layout.header': {
    logo: '/logo.svg',
    logoAlt: 'WAGGOM Theological Seminary',
    showApply: true,
    applyLabel: 'Apply',
    applyLink: APPLY,
    showStudentLogin: true,
    studentLoginLabel: 'Student Login',
    studentLoginUrl: 'https://portal.waths.com.ng/',
  },
  'school.layout.footer': {
    logo: '/logo.svg',
    tagline: 'Equipping God’s people for faithful service in His kingdom since 1991.',
    address: '3–5 WAGGOM Avenue, Off Agalaba Road, Osiomma, Aba, Abia State',
    phone: '(555) 123-4567',
    email: 'info@waths.edu',
    links: [
      { column: 'About', label: 'Our Story', url: '/about#our-story' },
      { column: 'About', label: 'Mission & Vision', url: '/about#what-drives-us' },
      { column: 'About', label: 'Leadership', url: '/about#leadership' },
      { column: 'About', label: 'Accreditation', url: '/about#accreditation' },
      { column: 'Academics', label: 'Programs', url: '/academic' },
      { column: 'Academics', label: 'Faculty', url: '/academic' },
      { column: 'Academics', label: 'Library', url: '/academic' },
      { column: 'Academics', label: 'Academic Calendar', url: '/academic' },
      { column: 'Admission', label: 'Apply Now', url: APPLY },
      { column: 'Admission', label: 'Tuition & Aid', url: '/admission' },
      { column: 'Admission', label: 'Visit Campus', url: '/admission' },
      { column: 'Admission', label: 'International Students', url: '/admission' },
      { column: 'Resources', label: 'Student Portal', url: 'https://portal.waths.com.ng/' },
      { column: 'Resources', label: 'Alumni', url: '/' },
      { column: 'Resources', label: 'Events', url: '/' },
      { column: 'Resources', label: 'News & Media', url: '/news-updates' },
    ],
    copyright: 'Bible School. All Rights Reserved',
    legalLinks: [
      { label: 'Privacy Policy', url: '/' },
      { label: 'Terms of Use', url: '/' },
      { label: 'Accessibility', url: '/' },
    ],
  },
  'school.layout.seo': {
    title: 'WAGGOM Theological Seminary',
    description: 'WAGGOM Theological Seminary equips men and women for faithful service in God’s kingdom.',
    image: '',
  },

  'school.home.hero': {
    primaryLabel: 'Apply Now',
    primaryLink: APPLY,
    secondaryLabel: 'Visit Student Portal',
    secondaryLink: '/student/portal/login',
    slides: [
      ['featured-img-1.jpg'],
      ['featured-img-3.jpg'],
      ['featured-img-2.jpg'],
    ].map(([file]) => ({
      image: `/images/${file}`,
      title1: 'Train.',
      title2: 'Serve.',
      title3: 'Lead.',
      subtitle: 'Serve the Church',
      description: 'train and raise end-time diplomats',
    })),
  },
  'school.home.features': {
    items: [
      { icon: 'GraduationCap', title: 'Admission', description: 'Start your journey with us', link: '/admission' },
      { icon: 'BookOpen', title: 'Academics', description: 'Explore our programs', link: '/academic' },
      { icon: 'User', title: 'Student portal', description: 'Access your resources', link: 'https://portal.waths.com.ng/' },
      { icon: 'Heart', title: 'Online giving', description: 'Support our mission', link: '' },
    ],
  },
  'school.home.stats': {
    heading: 'Excellence in Biblical Education',
    text: 'For over three decades, we have been equipping men and women for ministry and service in God’s kingdom.',
    items: [
      { icon: 'students', value: 850, suffix: '+', title: 'Students', subtitle: 'From around the world' },
      { icon: 'book', value: 25, suffix: '+', title: 'Programs', subtitle: 'Undergraduate & Graduate' },
      { icon: 'certificate', value: 34, suffix: '+', title: 'Years', subtitle: 'Of faithful ministry training' },
    ],
  },
  'school.home.news_ticker': { label: 'NEWS', seeAllLabel: 'See All News' },
  'school.home.programs': {
    heading: 'Featured Programs',
    text: 'Discover programs designed to deepen your faith, sharpen your mind, and prepare you for faithful ministry',
    buttonLabel: 'View All Programs',
    buttonLink: '/academic',
    items: [
      {
        title: 'Bachelor of Art in Religious & Cultural Studies',
        description: 'Focus: Socio-Cultural Studies, Social-Psychological Studies, Christian Studies, Islamic Studies.....',
        duration: '4 Years',
        durationTwo: '',
        mode: 'On-Campus',
        image: '/images/featured-img-3.jpg',
        link: '/academic',
      },
      {
        title: 'Short & Specialised Ministry Program',
        description: 'Pastoral leadership, counseling, marriage enrichment, women’s empowerment, and Christian education.....',
        duration: '1-2 Years',
        durationTwo: '',
        mode: 'On-Campus',
        image: '/images/featured-img-2.jpg',
        link: '/academic',
      },
      {
        title: 'Master’s Degree Program',
        description: 'Concentrations: Biblical Studies (Old/New Testament), Theology, Missions, Christian Education......',
        duration: '2 Years(Full-time)',
        durationTwo: '3-4 Years(Part-time)',
        mode: 'On-Campus',
        image: '/images/featured-img-1.jpg',
        link: '/academic',
      },
    ],
  },
  'school.home.testimonials': {
    heading: 'Student Testimonies',
    text: 'Hear from our students about their transformational experiences',
    items: [
      {
        text: "The faculty here poured into my life and helped me discover God's calling. The theological depth combined with practical ministry experience prepared me to serve with confidence and humility.",
        name: 'Sarah Mitchell',
        degree: "M.Div Graduate '24",
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      },
      {
        text: 'The community at this institution has been transformative. The blend of academic rigor and spiritual formation has equipped me for meaningful ministry.',
        name: 'James Rodriguez',
        degree: "M.A. Theology '23",
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      },
      {
        text: 'I came seeking knowledge and found a calling. The professors mentor with wisdom and the curriculum challenged me to grow in faith and understanding.',
        name: 'Rachel Kim',
        degree: "B.A. Biblical Studies '25",
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      },
    ],
  },
  'school.home.events': {
    heading: 'Upcoming Events',
    text: 'Join us for upcoming events and experience our vibrant community',
    buttonLabel: 'View Full Calendar',
  },

  'school.about.hero': {
    heading: 'About Our Seminary',
    text: 'Equipping men and women for servant leadership in the church and world through rigorous theological education grounded in Scripture, shaped by tradition, and responsive to the contemporary challenges of ministry.',
    buttonLabel: 'Our Story',
    buttonLink: '/about#our-journey',
    image1: '/images/featured-img-1.jpg',
    image2: '/images/featured-img-2.jpg',
    image3: '/images/featured-img-3.jpg',
  },
  'school.about.journey': {
    heading: 'Our Journey',
    text: 'A legacy of spiritual formation, academic growth, and dedicated ministry since 1991',
    items: [
      {
        year: '1991',
        title: '',
        description:
          'WAGGOM Theological Seminary was founded on July 4 as a non-denominational, gender-friendly institution committed to producing capable men and women equipped to meet the spiritual, moral, social, and economic needs of society.',
      },
      {
        year: '2012',
        title: '',
        description:
          'The seminary relocated to its serene permanent campus at 3-5 WAGGOM Avenue, Osisioma, marking a new phase of structural expansion, academic stability, and institutional growth.',
      },
      {
        year: '',
        title: 'Affiliate With University of Calabar',
        description:
          'WAGGOM Theological Seminary secured official affiliation with the University of Calabar an affiliation recognized and approved by the National Universities Commission (NUC), Nigeria. This milestone granted the institution full accreditation to run degree programs in Religious and Cultural Studies and other related disciplines.',
      },
      {
        year: 'Today',
        title: '',
        description:
          "The Seminary continues to train, equip, and deploy ministers across diverse spheres of service. The accomplishments of its graduates remain a testament to WAGGOM's excellence, effectiveness, and professionalism.",
      },
    ],
  },
  'school.about.drives': {
    heading: 'What Drives Us',
    text: 'Our mission, vision, and values inspire everything we do as we prepare spiritually grounded, academically sound leaders for kingdom service and societal impact.',
    missionTitle: 'Mission',
    mission: [
      'Promote and advance knowledge through research and scholarship.',
      'Train competent manpower for national development through effective teaching.',
      'Provide meaningful service to the community through practical and systematic approaches.',
      'Foster creativity, discipline, self-actualization, patriotism, and national consciousness.',
      'Develop students’ gifts and potentials while instilling values, principles, and cultural awareness.',
    ].map((t) => ({ text: t })),
    visionTitle: 'Vision',
    vision:
      "To raise spiritually responsible, academically sound, and morally upright end-time diplomats/graduates who remain relevant in both sacred and secular contexts, confronting life's challenges with God’s wisdom.",
    philosophyTitle: 'Core Philosophy & Objective',
    philosophy: [
      'Pursuing truth through rigorous academic inquiry and research.',
      'Developing critical and objective thinking on religious, cultural, and philosophical issues.',
      'Enhancing the ability to distinguish facts from opinions and objective statements from value judgments.',
      'Broadening intellectual horizons and promoting openness, mental flexibility, and self-actualization.',
      'Preparing students to become responsible citizens who serve God and their nation.',
      'Equipping learners to navigate the complexities of religion in a scientific and technological age.',
      'Encouraging informed, research-based approaches to religion, culture, and society.',
      'Embracing modern, flexible, learner-centered curriculum trends.',
    ].map((t) => ({ text: t })),
  },
  'school.about.accreditation': {
    heading: 'Accreditation & Partnership',
    text: 'Strengthened by reputable academic recognition and strong institutional partnership',
    items: [
      {
        icon: 'GraduationCap',
        title: 'University Affiliation',
        description: 'WAGGOM Theological Seminary is an approved affiliate of the University of Calabar, with all programs recognized by the NUC',
      },
      {
        icon: 'BookOpen',
        title: 'Academics Oversight',
        description: 'Our academic standards are guided by the Chancellor/President, Governing Board, and Academic Council to ensure excellence and integrity.',
      },
      {
        icon: 'Users',
        title: 'Institutional Partnership',
        description: 'WATHS partners with ministries, churches, and educational institutions to support training, conferences, and community development.',
      },
      {
        icon: 'Globe',
        title: 'Mission & Ministerial Network',
        description: 'Through Dr. Glory Udo-Obioma’s ministry platforms, the seminary maintains strong mission and leadership networks that enrich student training and outreach.',
      },
    ],
  },
  'school.about.leadership': {
    heading: 'Leadership Team',
    text: 'Dedicated leaders committed to academic excellence, spiritual formation, and the advancement of WAGGOM’s mission.',
    items: [
      {
        name: 'The Most Rev. Isaac Chijioke Nwaobia, Ph.D., JP, FCBA',
        role: 'Chairman, Governing Board',
        bio: 'Provides overall governance, policy direction, and spiritual oversight for the Seminary',
        image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800',
      },
      {
        name: 'Ven. Prof. Udo E. Obioma',
        role: 'President',
        bio: 'Leads institutional vision, administration, and strategic development.',
        image: '/images/Prof-udo.png',
      },
      {
        name: 'Dr. (Mrs.) Glory C. Obioma',
        role: 'Provost',
        bio: 'Oversees academic programs, faculty coordination, and quality assurance.',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
      },
    ],
  },
  'school.about.download': {
    heading: 'Download Our Institutional Profile',
    text: 'Get detailed information about our programs, faculty, facilities, and student outcomes in our comprehensive institutional profile document.',
    buttonLabel: 'Download PDF Profile',
    fileUrl: '',
    note: 'PDF • 2.4 MB • Updated November 2025',
  },
};
