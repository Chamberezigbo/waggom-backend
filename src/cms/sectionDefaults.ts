import { SCHOOL_DEFAULTS } from './schoolDefaults.js';
import { SHARED_SECTION_KEYS } from './sectionSchemas.js';

/**
 * Default content for every church website section: the content the site
 * showed before it became admin-editable. Used by the seed (to create missing
 * sections) and by "Reset to default" in the admin portal.
 *
 * Paths starting with /images/ point to images bundled with the church
 * frontend (wegom-frontend/public/images).
 */
const CHURCH_DEFAULTS: Record<string, Record<string, unknown>> = {
  'layout.header': {
    logo: '/images/logo.png',
    logoAlt: 'WAGGOM logo',
    showDonate: true,
    donateLabel: 'Donate',
    donateLink: '/more#support-the-ministry',
  },
  'layout.footer': {
    logo: '/images/logo.png',
    tagline: 'The Way to God Gospel Ministry — reaching the unreached with the Gospel of Jesus Christ since 1981.',
    address: '3–5 Waggom Avenue, Off Agalaba Road, Osisioma Industrial Layout, Aba, Abia State, Nigeria',
    phone: '+234 902 092 7872',
    email: 'info@waggom.org',
    links: [
      { column: 'About', label: 'Who We Are', url: '/about#who-we-are' },
      { column: 'About', label: 'Our Beliefs', url: '/about#our-beliefs' },
      { column: 'About', label: 'Our Activities', url: '/about#our-activities' },
      { column: 'About', label: 'Leadership', url: '/about#leadership' },
      { column: 'Ministry', label: 'Missions', url: '/more#missions' },
      { column: 'Ministry', label: 'Prayer Department', url: '/more#prayer-department' },
      { column: 'Ministry', label: 'Partner With Us', url: '/more#partner-with-us' },
      { column: 'Ministry', label: 'Support the Ministry', url: '/more#support-the-ministry' },
      { column: 'Education', label: 'Waggom Academy (WAAC)', url: '/more#education' },
      { column: 'Education', label: 'Waggom Model Seminary (WAMS)', url: '/more#education' },
      { column: 'Education', label: 'School of Missions', url: '/more#missions' },
      { column: 'Connect', label: 'News & Updates', url: '/news-updates' },
      { column: 'Connect', label: 'Testimonies', url: '/more#testimonies' },
      { column: 'Connect', label: 'Gallery', url: '/more#gallery' },
      { column: 'Connect', label: 'Contact Us', url: '/more#contact-us' },
    ],
    copyright: 'WAGGOM. All Rights Reserved',
  },
  'layout.seo': {
    title: 'WAGGOM Theological Seminary - Training Leaders for Ministry',
    description:
      'WAGGOM Theological Seminary offers quality theological education and ministry training programs. Join us to train, serve, and lead in the Church.',
    keywords: 'theological seminary, ministry training, Christian education, Bible studies, pastoral training',
    url: 'https://waggomseminary.com',
    image: '',
  },

  'home.hero': {
    autoplaySeconds: 4,
    slides: [
      { image: '/images/featured-img-1.jpg', title: 'Train. Serve. Lead.', subtitle: 'Serve the Church', description: 'train and raise end-time diplomats' },
      { image: '/images/featured-img-3.jpg', title: 'Train. Serve. Lead.', subtitle: 'Serve the Church', description: 'train and raise end-time diplomats' },
      { image: '/images/featured-img-2.jpg', title: 'Train. Serve. Lead.', subtitle: 'Serve the Church', description: 'train and raise end-time diplomats' },
    ],
  },
  'home.features': {
    items: [
      { icon: 'graduation-cap', title: 'Admission', description: 'Start your journey with us', link: '' },
      { icon: 'book-open', title: 'Academics', description: 'Explore our programs', link: '' },
      { icon: 'user', title: 'Student portal', description: 'Access your resources', link: '' },
      { icon: 'heart', title: 'Online giving', description: 'Support our mission', link: '/more#support-the-ministry' },
    ],
  },
  'home.stats': {
    heading: 'Excellence in Biblical Education',
    text: 'For over three decades, we have been equipping men and women for ministry and service in God’s kingdom.',
    items: [
      { icon: 'students', value: 850, suffix: '+', title: 'Students', subtitle: 'From around the world' },
      { icon: 'book', value: 25, suffix: '+', title: 'Programs', subtitle: 'Undergraduate & Graduate' },
      { icon: 'certificate', value: 34, suffix: '+', title: 'Years', subtitle: 'Of faithful ministry training' },
    ],
  },
  'home.news_ticker': {
    label: 'NEWS',
    count: 5,
    buttonText: 'See All News',
  },
  'home.programs': {
    heading: 'Featured Programs',
    text: 'Discover programs designed to deepen your faith, sharpen your mind, and prepare you for faithful ministry',
    items: [
      {
        image: '/images/featured-img-3.jpg',
        title: 'Bachelor of Art in Religious & Cultural Studies',
        description: 'Focus: Socio-Cultural Studies, Social-Psychological Studies, Christian Studies, Islamic Studies.....',
        duration: '4 Years',
        durationTwo: '',
        mode: 'On-Campus',
      },
      {
        image: '/images/featured-img-2.jpg',
        title: 'Short & Specialised Ministry Program',
        description: 'Pastoral leadership, counseling, marriage enrichment, women’s empowerment, and Christian education.....',
        duration: '1-2 Years',
        durationTwo: '',
        mode: 'On-Campus',
      },
      {
        image: '/images/featured-img-1.jpg',
        title: 'Master’s Degree Program',
        description: 'Concentrations: Biblical Studies (Old/New Testament), Theology, Missions, Christian Education......',
        duration: '2 Years(Full-time)',
        durationTwo: '3-4 Years(Part-time)',
        mode: 'On-Campus',
      },
    ],
  },
  'home.testimonials': {
    heading: 'Student Testimonies',
    text: 'Hear from our students about their transformational experiences',
    items: [
      {
        text: "The faculty here poured into my life and helped me discover God's calling. The theological depth combined with practical ministry experience prepared me to serve with confidence and humility.",
        name: 'Sarah Mitchell',
        role: "M.Div Graduate '24",
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      },
      {
        text: 'The community at this institution has been transformative. The blend of academic rigor and spiritual formation has equipped me for meaningful ministry.',
        name: 'James Rodriguez',
        role: "M.A. Theology '23",
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      },
      {
        text: 'I came seeking knowledge and found a calling. The professors mentor with wisdom and the curriculum challenged me to grow in faith and understanding.',
        name: 'Rachel Kim',
        role: "B.A. Biblical Studies '25",
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      },
    ],
  },
  'home.events': {
    heading: 'Upcoming Events',
    text: 'Join us for upcoming events and experience our vibrant community',
    perPage: 8,
    emptyText: 'There are no upcoming events scheduled at the moment. Check back soon!',
  },

  'about.who_we_are': {
    heading: 'Who We Are',
    body:
      'Welcome to The Way to God Gospel Ministry (WAGGOM). We are an interdenominational Christian ministry, a family of believers from different church backgrounds united by a common passion for Christ and His kingdom.\n\n' +
      'Founded on September 14, 1981, WAGGOM is a missions-oriented ministry with a vision to reach the unreached with the Gospel of Jesus Christ and to help existing denominations grow into the full image and stature of our Lord Jesus Christ.',
    quote: '"And I, if I be lifted up from the earth, will draw all men unto me."',
    quoteRef: 'John 12:32',
    buttonText: 'Our Beliefs',
    image1: '/images/featured-img-3.jpg',
    image2: '/images/featured-img-2.jpg',
    image3: '/images/featured-img-1.jpg',
  },
  'about.beliefs': {
    heading: 'Our Beliefs',
    text: 'Our faith is firmly rooted in the teachings of the Holy Scriptures',
    items: [
      { title: 'The Holy Scriptures', description: 'We believe that the Bible is the infallible Word of God, eternally reliable in all matters concerning the Christian faith and life.', verse: '2 Timothy 3:16' },
      { title: 'The Trinity', description: 'We believe in the Divine Trinity, God the Father, God the Son, and God the Holy Spirit—three distinct persons perfectly united as one God.', verse: 'Matthew 3:16–17; Matthew 28:19' },
      { title: 'Repentance', description: 'We believe in true repentance, which involves godly sorrow for sin and a sincere turning away from it.', verse: 'Romans 5:1; 1 Corinthians 6:11' },
      { title: 'Justification by Grace', description: 'We believe in justification and the remission of sins through God’s grace, enabling believers to stand guiltless before Him.', verse: 'Ephesians 2:5–8' },
      { title: 'The Baptism of the Holy Spirit', description: 'We believe in the baptism of the Holy Spirit, with speaking in tongues as one of its evidences.', verse: 'Acts 1:8; Mark 16:17' },
      { title: 'The Church', description: 'We believe that the Church is the body of Christ, and all believers are united in Him.', verse: 'Romans 12:5' },
      { title: 'Water Baptism', description: 'We believe in water baptism by immersion after repentance and full surrender to Jesus Christ.', verse: 'Matthew 28:19; Acts 8:28–38' },
      { title: 'Divine Healing', description: 'We believe that divine healing is available to God’s children through the finished work of Christ on the cross.', verse: 'Isaiah 53:4–5; James 5:14–16' },
      { title: 'Life After Death', description: 'We believe in the immortality and consciousness of the spirit after physical death.', verse: 'Ecclesiastes 12:7' },
      { title: 'The Second Coming of Christ', description: 'We believe in the second coming of our Lord Jesus Christ, the rapture of the Church, and the bodily resurrection of both the just and the unjust.', verse: 'Acts 1:9–11; 1 Thessalonians 4:15–17' },
      { title: 'Heaven and Hell', description: 'We believe that Heaven is the eternal dwelling place for God’s children, while Hell is the eternal destiny for those who reject Him.', verse: 'Matthew 25:41–46; Luke 16:24' },
    ],
  },
  'about.activities': {
    heading: 'Our Activities',
    text: 'Join us at the WAGGOM Temple of Praise for any of our fellowship gatherings',
    items: [
      { icon: 'calendar', title: 'General Fellowship', schedule: 'Every Thursday', time: '5:00 PM', description: 'Join us for our weekly fellowship gathering at the WAGGOM Temple of Praise.' },
      { icon: 'clock', title: 'General Prayer and Fasting', schedule: 'First Saturday of every month', time: '9:00 AM', description: 'A dedicated time of corporate prayer and fasting before the Lord.' },
      { icon: 'moon', title: 'Power Night', schedule: 'Second Friday of every month', time: '10:00 PM', description: 'An intense night of prayer, worship, and spiritual encounter.' },
      { icon: 'music', title: 'Hour of Praises', schedule: 'Third and Fourth Saturdays of every month', time: '', description: 'A time of joyful praise and worship, lifting the name of the Lord in song.' },
    ],
  },
  'about.leadership': {
    heading: 'Leadership Team',
    text: 'Dedicated leaders committed to academic excellence, spiritual formation, and the advancement of WAGGOM’s mission.',
    items: [
      { image: '/images/leader-chairman.jpeg', name: 'The Most Rev. Isaac Chijioke Nwaobia, Ph.D., JP, FCBA', role: 'Chairman, Governing Board', description: 'Provides overall governance, policy direction, and spiritual oversight for the Seminary' },
      { image: '/images/Prof-udo.png', name: 'Ven. Prof. Udo E. Obioma', role: 'President', description: 'Leads institutional vision, administration, and strategic development.' },
      { image: '/images/leader-provost.png', name: 'Dr. (Mrs.) Glory C. Obioma', role: 'Provost', description: 'Oversees academic programs, faculty coordination, and quality assurance.' },
    ],
  },

  'more.missions': {
    heading: 'WAGGOM Missions',
    quote: '"You shall be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth."',
    quoteRef: 'Acts 1:8',
    text: 'Every believer is called to be a witness of Jesus Christ, beginning from their immediate environment and extending to the farthest parts of the world. At WAGGOM, missions is at the heart of what we do.',
    body:
      'We believe that having received the free gift of salvation, we must also share the good news of hope and redemption with others. Our approach to missions is holistic, combining the preaching of the Gospel with compassionate outreach — bringing hope to the poor, healing to the brokenhearted, deliverance to the captives, sight to the blind, and freedom to the oppressed.\n\n' +
      "With active missionaries serving in mission fields across interior regions of Nigeria, we are committed to fulfilling Christ's mandate of taking the Gospel to the ends of the earth.\n\n" +
      'In partnership with Waggom Theological Seminary (WATHS), we operate a School of Missions, where individuals are trained and equipped for the work of end-time missions. Students participate in annual outreach missions to the hinterlands, gaining practical experience and developing a passion for souls.',
    items: [
      { icon: 'globe', title: 'Gospel Outreach', description: 'Preaching the Gospel to the unreached in interior regions of Nigeria and beyond.' },
      { icon: 'heart', title: 'Compassionate Ministry', description: 'Bringing hope, healing, and freedom through holistic outreach to the marginalized.' },
      { icon: 'users', title: 'School of Missions', description: 'Training and equipping individuals for the work of end-time missions through WATHS.' },
      { icon: 'map-pin', title: 'Field Missions', description: 'Annual outreach missions to the hinterlands with signs, miracles, and powerful testimonies.' },
    ],
    contactText: 'For more information about missions:',
    email: 'missions@waggom.org',
    phone: '+234 701 507 6974',
  },
  'more.education': {
    heading: 'Education',
    text: 'WAGGOM is committed to raising godly leaders through quality education',
    items: [
      {
        icon: 'book-open',
        name: 'Waggom Academy (WAAC)',
        motto: '',
        description:
          'Our basic learning center, providing education from Crèche to Primary School. With highly qualified teachers and a nurturing environment, we ensure that every child receives excellent academic training while developing a strong spiritual foundation.',
        note: 'Next academic session begins in September.',
        email: 'waac@waggom.org',
      },
      {
        icon: 'graduation-cap',
        name: 'Waggom Model Seminary (WAMS)',
        motto: 'Righteousness and Knowledge',
        description:
          'Our secondary school program runs from Junior Secondary School (JS1) to Senior Secondary School (SS3). We are passionate about raising teenagers who will stand for righteousness and make positive impact in society. Our curriculum integrates academic excellence with character formation and spiritual development.',
        note: 'Enroll your child today for the next academic session.',
        email: 'wams@waggom.org',
      },
    ],
  },
  'more.prayer': {
    heading: 'Prayer Department',
    text: 'Prayer is the engine room of the ministry',
    body: 'We have devoted men and women committed to strategic prayer and prophetic intercession, believing that God still answers prayers and performs miracles today.',
    quote: '"Jesus Christ is the same yesterday, today, and forever."',
    quoteRef: 'Hebrews 13:8',
    bodyTwo:
      'Whatever your need may be, we believe God can meet you at the point of your need. You can send your prayer requests or share testimonies with us.',
    phone: '+234 703 983 1056',
    email: 'prayer@waggom.org',
  },
  'more.partner': {
    heading: 'Partner With Us',
    text: 'You can become part of this mission in several ways',
    items: [
      { icon: 'globe', title: 'Adopt a Mission Field', description: "Pray consistently for God's move in a specific region." },
      { icon: 'user', title: 'Adopt a Missionary', description: 'Encourage, support, and pray for one of our missionaries.' },
      { icon: 'heart', title: 'Become a Missionary', description: 'Serve as a part-time or full-time missionary.' },
      { icon: 'wrench', title: 'Sponsor Mission Projects', description: 'Support outreach programs and mission initiatives.' },
    ],
    contactText: 'For more information:',
    email: 'missions@waggom.org',
    phone: '+234 701 507 6974',
  },
  'more.support': {
    heading: 'Support the Ministry-Give Online',
    text: 'Your generous contribution helps us advance our mission to spread the gospel',
    categories: [{ label: 'Tithe' }, { label: 'Offering' }, { label: 'Thanksgiving' }, { label: 'Special project' }],
    amounts: [{ label: '₦1000' }, { label: '₦2000' }, { label: '₦3000' }, { label: '₦4000' }],
    categoriesTitle: 'Choose Your Giving Category',
    amountTitle: 'Select Amount',
    customAmountPlaceholder: 'Enter Amount',
    nameLabel: 'Full Name',
    namePlaceholder: 'Enter Full Name',
    anonymousLabel: 'Give Anonymously',
    noteLabel: 'Optional Note',
    paymentTitle: 'Payment Method',
    paymentMethods: [
      { label: 'Debit/Credit Card' },
      { label: 'USSD' },
      { label: 'Bank Transfer' },
      { label: 'Direct Bank Deposit' },
    ],
    instructions: '',
  },
  'more.testimonies': {
    heading: 'Community Testimonies',
    text: 'Read and share stories of transformation and encouragement from our community',
    buttonText: 'Share your testimony',
    emptyTitle: 'No testimonies yet',
    emptyText: 'Be the first to share your experience and inspire others in the community.',
  },
  'more.gallery': {
    heading: 'Media Gallery',
    images: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ image: `/images/media-img-${n}.jpg`, caption: '' })),
  },
  'more.contact': {
    heading: 'Get In Touch',
    text: 'We are here to help and answer any questions you might have. We look forward to hearing from you',
    address: '3–5 Waggom Avenue, Off Agalaba Road,\nOsisioma Industrial Layout, Aba, Abia State, Nigeria',
    phone: '+234 902 092 7872',
    email: 'info@waggom.org',
    mapLat: 5.115,
    mapLng: 7.372,
    mapZoom: 16,
    linksHeading: 'Helpful Links',
    links: [
      { label: 'Fellowship Schedule', url: '/about#our-activities' },
      { label: 'Our Missions', url: '/more#missions' },
      { label: 'Partner With Us', url: '/more#partner-with-us' },
    ],
  },

  'news.header': {
    heading: 'News & Updates',
    text: 'Stay informed with the latest news, announcements, and press releases from the seminary.',
    categories: [{ label: 'News' }, { label: 'Announcements' }, { label: 'Press Release' }],
  },
  'events.header': {
    heading: 'Events Calendar',
    text: 'Browse all upcoming events and plan your schedule',
  },
};

/** Defaults of every section of both websites (school keys start with `school.`). */
/** The school's More and News sections start as copies of the church's; school defaults override them. */
const SCHOOL_COPY_DEFAULTS = Object.fromEntries(
  SHARED_SECTION_KEYS.map((key) => [`school.${key}`, structuredClone(CHURCH_DEFAULTS[key] ?? {})]),
);

export const SECTION_DEFAULTS: Record<string, Record<string, unknown>> = {
  ...CHURCH_DEFAULTS,
  ...SCHOOL_COPY_DEFAULTS,
  ...SCHOOL_DEFAULTS,
};
