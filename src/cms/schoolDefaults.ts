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
      { icon: 'graduation-cap', title: 'Admission', description: 'Start your journey with us', link: '/admission' },
      { icon: 'book-open', title: 'Academics', description: 'Explore our programs', link: '/academic' },
      { icon: 'user', title: 'Student portal', description: 'Access your resources', link: 'https://portal.waths.com.ng/' },
      { icon: 'heart', title: 'Online giving', description: 'Support our mission', link: '' },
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
        icon: 'graduation-cap',
        title: 'University Affiliation',
        description: 'WAGGOM Theological Seminary is an approved affiliate of the University of Calabar, with all programs recognized by the NUC',
      },
      {
        icon: 'book-open',
        title: 'Academics Oversight',
        description: 'Our academic standards are guided by the Chancellor/President, Governing Board, and Academic Council to ensure excellence and integrity.',
      },
      {
        icon: 'users',
        title: 'Institutional Partnership',
        description: 'WATHS partners with ministries, churches, and educational institutions to support training, conferences, and community development.',
      },
      {
        icon: 'globe',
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

  // ---------- Phase 2 ----------
  "school.academic.search": {
    "searchPlaceholder": "Search courses, programs or keywords...",
    "allLevelsLabel": "All Levels",
    "allDepartmentsLabel": "All Departments"
  },
  "school.academic.departments": {
    "heading": "Academic Departments",
    "countLabel": "Departments",
    "viewCoursesLabel": "View Courses",
    "coursesTitle": "Available Courses",
    "emptyText": "No departments found matching your criteria.",
    "items": [
      {
        "icon": "church",
        "title": "Theology",
        "description": "Comprehensive study of systematic theology, biblical interpretation, and pastoral ministry.",
        "tags": "Pastoral Theology\nOld Testament Studies\nNew Testament Studies\nChurch Leadership & Governance",
        "courses": [
          {
            "code": "THE 101",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Introduction to Systematic Theology",
            "description": "Foundational study of Christian doctrines and theological methods.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "No Prerequisites"
          },
          {
            "code": "THE 201",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Old Testament Exegesis",
            "description": "Critical study of Old Testament texts and interpretation methods.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "THE 101"
          },
          {
            "code": "THE 301",
            "level": "Undergraduate",
            "type": "Elective",
            "title": "New Testament Greek",
            "description": "Introduction to biblical Greek for textual study.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "LIS 201"
          },
          {
            "code": "LIS 501",
            "level": "Master's",
            "type": "Core",
            "title": "Advance Systematic Theology",
            "description": "In-depth exploration of contemporary theological issues.",
            "credits": 4,
            "semester": 1,
            "prerequisite": "Bachelors in theology or Related..."
          },
          {
            "code": "LIS 601",
            "level": "Master's",
            "type": "Core",
            "title": "Pastoral Theology & Practice",
            "description": "Integration of theological knowledge with pastoral ministry.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "THE 501"
          }
        ]
      },
      {
        "icon": "book-open",
        "title": "Religion & Religious Studies",
        "description": "Exploration of world religions, religious education, ethics, and pastoral care in diverse contexts.",
        "tags": "Religious Education\nAfrican Traditional Religion\nEthics\nPastoral Counselling",
        "courses": [
          {
            "code": "REL 101",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Introduction to World Religions",
            "description": "Study of major world religions and their belief systems.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "No Prerequisites"
          }
        ]
      },
      {
        "icon": "heart",
        "title": "Christian Education & Psychology",
        "description": "Integrating Christian principles with educational theory, counseling psychology, and guidance.",
        "tags": "Counselling Psychology\nChristian Education\nGuidance & Counselling",
        "courses": [
          {
            "code": "PSY 201",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Christian Counseling Foundations",
            "description": "Principles of counseling based on Christian worldview.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "No Prerequisites"
          }
        ]
      },
      {
        "icon": "library",
        "title": "Library & Information Studies",
        "description": "Professional training in library management, information systems, and theological research resources.",
        "tags": "Library Management\nInformation Sciences\nTheological Research Methods",
        "courses": [
          {
            "code": "LIS 301",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Introduction to Library Science",
            "description": "Fundamentals of library organization and information management.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "No Prerequisites"
          },
          {
            "code": "LIS 301",
            "level": "Undergraduate",
            "type": "Core",
            "title": "Cataloging & Classification",
            "description": "System for organizing and classifying library materials.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "LIS 201"
          },
          {
            "code": "LIS 201",
            "level": "Undergraduate",
            "type": "Elective",
            "title": "Digital information System",
            "description": "Managing digital resources and electronic libraries.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "LIS 301"
          },
          {
            "code": "LIS 411",
            "level": "Master's",
            "type": "Elective",
            "title": "Theological Research Methods",
            "description": "Advanced research methodologies for theological studies.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "Bachelors degree"
          }
        ]
      },
      {
        "icon": "scale",
        "title": "Law & English",
        "description": "Study of civil law, legal principles, and English language & literary studies for ministry and society.",
        "tags": "Civil Law\nEnglish & Literary Studies\nLegal Ethics",
        "courses": [
          {
            "code": "LAW 101",
            "level": "Certificate",
            "type": "Core",
            "title": "Introduction to Civil Law",
            "description": "Basic study of civil law and legal principles.",
            "credits": 3,
            "semester": 1,
            "prerequisite": "English 101"
          }
        ]
      }
    ]
  },
  "school.academic.quick_links": {
    "heading": "Quick Links",
    "items": [
      {
        "icon": "calendar",
        "title": "Academic Calendar",
        "subtitle": "View important dates and deadlines",
        "link": "/academic-calendar"
      },
      {
        "icon": "file-text",
        "title": "Academic Policies",
        "subtitle": "Rules and regulations for students",
        "link": "/academic-policies"
      },
      {
        "icon": "book-open",
        "title": "Student Handbook",
        "subtitle": "Comprehensive guide for students",
        "link": "/student-handbook"
      }
    ]
  },
  "school.academic.brochure": {
    "heading": "Request Academic Brochure",
    "text": "Get detailed information about all our programs, admission requirements, and campus life.",
    "buttonLabel": "Request Brochure",
    "buttonLink": "",
    "note": "Instant download • Updated Nov 2024"
  },
  "school.academic.highlights": {
    "heading": "Program Highlights",
    "emptyText": "No programs match your search.",
    "items": [
      {
        "title": "B.A. in Religious & Cultural Studies",
        "duration": "4-year program",
        "type": "Full-time",
        "level": "Undergraduate",
        "description": "Comprehensive undergraduate degree combining theology, cultural studies and practical ministry training"
      },
      {
        "title": "Master's Degree",
        "duration": "2-4 year program",
        "type": "Multiple specialization",
        "level": "Masters",
        "description": "Advanced degree in Biblical Studies, Theology, Missions, Christian Education, and Counselling Psychology."
      },
      {
        "title": "Short/Certificate Programs",
        "duration": "1-2 years program",
        "type": "Focused ministry training",
        "level": "Certificate",
        "description": "Intensive certificate programs for working pastors and ministry leaders seeking specialized skills."
      }
    ]
  },
  "school.calendar.header": {
    "heading": "Academic Calendar",
    "text": "2025 / 2026 Academic Year"
  },
  "school.calendar.semesters": {
    "items": [
      {
        "semester": "First Semester",
        "group": "Pre-Semester Activities",
        "date": "Aug 18-22, 2025",
        "event": "Faculty Pre-Semester Retreat & Planning"
      },
      {
        "semester": "First Semester",
        "group": "Pre-Semester Activities",
        "date": "Aug 25-29, 2025",
        "event": "Student Registration & Orientation"
      },
      {
        "semester": "First Semester",
        "group": "Academic Activities",
        "date": "Sep 1, 2025",
        "event": "Lectures Begin"
      },
      {
        "semester": "First Semester",
        "group": "Academic Activities",
        "date": "Oct 20-24, 2025",
        "event": "Mid-Semester Examinations"
      },
      {
        "semester": "First Semester",
        "group": "Academic Activities",
        "date": "Oct 27-31, 2025",
        "event": "Mid-Semester Break"
      },
      {
        "semester": "First Semester",
        "group": "Examinations & Wrap-Up",
        "date": "Dec 8-12, 2025",
        "event": "Final Examinations"
      },
      {
        "semester": "First Semester",
        "group": "Examinations & Wrap-Up",
        "date": "Dec 15, 2025",
        "event": "Semester Break Begins"
      },
      {
        "semester": "Second Semester",
        "group": "Pre-Semester Activities",
        "date": "Jan 12-16, 2026",
        "event": "Student Registration"
      },
      {
        "semester": "Second Semester",
        "group": "Academic Activities",
        "date": "Jan 19, 2026",
        "event": "Lectures Begin"
      },
      {
        "semester": "Second Semester",
        "group": "Academic Activities",
        "date": "Mar 9-13, 2026",
        "event": "Mid-Semester Examinations"
      },
      {
        "semester": "Second Semester",
        "group": "Academic Activities",
        "date": "Apr 3-6, 2026",
        "event": "Easter Break"
      },
      {
        "semester": "Second Semester",
        "group": "Examinations & Wrap-Up",
        "date": "May 11-15, 2026",
        "event": "Final Examinations"
      },
      {
        "semester": "Second Semester",
        "group": "Examinations & Wrap-Up",
        "date": "May 22, 2026",
        "event": "End of Academic Year / Graduation Ceremony"
      }
    ]
  },
  "school.calendar.special": {
    "heading": "Special Seminary Events",
    "subtitle": "(Year-Round)",
    "items": [
      {
        "date": "Nov 10 -14, 2025",
        "event": "Missions Emphasis Week"
      },
      {
        "date": "Feb 16 -20, 2026",
        "event": "Spiritual Emphasis Week"
      },
      {
        "date": "Mar 30 - Apr 2, 2026",
        "event": "Founder's Week Celebrations"
      },
      {
        "date": "May 21, 2026",
        "event": "Alumni Homecoming"
      }
    ]
  },
  "school.policies.header": {
    "heading": "Academic Policies",
    "text": "Standards that uphold excellence, integrity, and spiritual formation"
  },
  "school.policies.items": {
    "items": [
      {
        "icon": "user",
        "title": "A. Admission Policies",
        "points": "Eligibility requirements\nApplication process rules\nDocument submission\nTransfer student guidelines\nReadmission & Deferred admission"
      },
      {
        "icon": "scale",
        "title": "B. Academic Regulations",
        "points": "Course registration & Add/Drop\nClass attendance & probation\nCourse load limits\nGrading system & GPA rules"
      },
      {
        "icon": "file-text",
        "title": "C. Examination Policies",
        "points": "Exam eligibility & conduct\nMake-up exam rules\nAcademic dishonesty / consequences for violations"
      },
      {
        "icon": "graduation-cap",
        "title": "D. Graduation Policies",
        "points": "Required credit units\nFinal clearance rules\nFees & obligations\nConvocation attendance"
      },
      {
        "icon": "shield",
        "title": "E. Code of Conduct & Ethics",
        "points": "Expected student behavior\nRespect and decorum\nDress code requirements\nCommunity life expectations"
      },
      {
        "icon": "file-text",
        "title": "F. Attendance & Participation",
        "points": "Class attendance percentage\nChapel attendance\nMinistry practicum"
      },
      {
        "icon": "book-open",
        "title": "G. Plagiarism & Integrity",
        "points": "Definition of plagiarism\nRules on citation\nPenalties for dishonesty"
      },
      {
        "icon": "scale",
        "title": "H. Disciplinary Policies",
        "points": "Levels of violations\nDisciplinary procedures\nAppeal process"
      },
      {
        "icon": "hand-heart",
        "title": "I. Financial Policies",
        "points": "Tuition payment timelines\nRefund policy\nScholarships & financial aid\nLate registration fees"
      },
      {
        "icon": "globe",
        "title": "J. Technology & Data Privacy",
        "points": "Use of student portal\nUse of seminary resources\nStudent data privacy"
      },
      {
        "icon": "library",
        "title": "K. Library Policies",
        "points": "Borrowing rules & fines\nAccess to digital resources"
      },
      {
        "icon": "heart",
        "title": "L. Health, Safety & Security",
        "points": "Emergency procedures\nCampus access rules\nField ministry conduct"
      }
    ]
  },
  "school.policies.actions": {
    "downloadLabel": "Download Full Policy (PDF)",
    "downloadLink": "",
    "helpLabel": "Ask a Question (Help Desk)",
    "helpLink": ""
  },
  "school.admission.hero": {
    "badge": "Now Accepting Applications",
    "heading": "Begin Your Journey at WAGGOM Theological Seminary",
    "text": "Apply for Undergraduate, Master's, and Certificate Programs. Equip yourself for transformative ministry and servant leadership.",
    "buttonLabel": "Start Application",
    "buttonLink": "/admission#online-application",
    "stats": [
      {
        "number": "500+",
        "label": "Students Enrolled"
      },
      {
        "number": "25+",
        "label": "Programs Offered"
      },
      {
        "number": "34+",
        "label": "Years of Excellence"
      }
    ],
    "image": "/images/admissionImage.png"
  },
  "school.admission.process": {
    "heading": "Admission Process",
    "text": "Follow these simple steps to complete your application and join our community of scholars",
    "items": [
      {
        "icon": "file-text",
        "title": "Fill Application Form",
        "text": "Complete the online application with your personal, academic, and program information."
      },
      {
        "icon": "download",
        "title": "Submit Required Document",
        "text": "Upload certificates, transcripts, ID, and pastoral recommendation letters."
      },
      {
        "icon": "users",
        "title": "Screening / Interview",
        "text": "Participate in our admission screening process and interview with faculty."
      },
      {
        "icon": "award",
        "title": "Admission Decision & Acceptance",
        "text": "Receive your admission decision and confirm your acceptance to begin your journey."
      }
    ]
  },
  "school.admission.requirements": {
    "heading": "Admission Requirement",
    "text": "Clear and straightforward requirements for each program level",
    "items": [
      {
        "icon": "graduation-cap",
        "title": "Undergraduate Program",
        "points": "SSCE/GCE O’Level with 5 credits including English\nValid identification document\nPastoral recommendation letter\nCompleted application form\nApplication fee payment"
      },
      {
        "icon": "book",
        "title": "Masters Program",
        "points": "Bachelor's degree in related field\nOfficial academic transcripts\nTwo academic/pastoral reference letters\nStatement of purpose\nMinimum CGPA of 2.5 or equivalent\nApplication fee payment"
      },
      {
        "icon": "certificate",
        "title": "Certificate Program",
        "points": "Basic literacy and educational background\nPastoral endorsement (recommended)\nValid identification document\nMinistry experience (preferred)\nCompleted application form\nApplication fee payment"
      }
    ]
  },
  "school.admission.programs": {
    "deadlineLabel": "Application Deadline:",
    "deadlineText": "Rolling admissions throughout the year. Early application is encouraged. For specific intake dates, please contact the admissions office.",
    "heading": "Programs to Choose From",
    "text": "Select the program that aligns with your calling and educational goals",
    "tuitionLabel": "Tuition Fee",
    "chargesLabel": "Additional Charges",
    "items": [
      {
        "icon": "graduation-cap",
        "title": "Undergraduate Program",
        "duration": "4 Years",
        "mode": "On-Campus & Online",
        "tuition": "₦100,000",
        "courses": "B.A. Religious & Cultural Studies\nB.A. Theology\nB.Th. Pastoral Ministry",
        "charges": "Application Fee: ₦5,000\nExamination Fee: ₦5,000\nLibrary & ICT Fee: ₦5,000\nHostel Fee (Optional): ₦5,000 / semester"
      },
      {
        "icon": "book",
        "title": "Masters Program",
        "duration": "2–4 Years",
        "mode": "On-Campus & Online",
        "tuition": "₦200,000",
        "courses": "M.A. Theology\nM.A. Biblical Studies\nM.A. Missions & Evangelism\nM.A. Christian Education\nM.A. Pastoral Counseling",
        "charges": "Application Fee: ₦5,000\nExamination Fee: ₦5,000\nLibrary & ICT Fee: ₦5,000\nHostel Fee (Optional): ₦5,000 / semester"
      },
      {
        "icon": "certificate",
        "title": "Certificate Program",
        "duration": "1–2 Years",
        "mode": "Flexible",
        "tuition": "₦150,000",
        "courses": "Certificate in Ministry Leadership\nCertificate in Missions & Church Planting\nCertificate in Biblical Studies\nCertificate in Pastoral Training\nCertificate in Christian Counseling",
        "charges": "Application Fee: ₦5,000\nExamination Fee: ₦5,000\nLibrary & ICT Fee: ₦5,000"
      }
    ]
  },
  "school.admission.application": {},
  "school.more.contact": {
    "heading": "Get In Touch",
    "text": "We are here to help and answer any questions you might have. We look forward to hearing from you",
    "address": "13-5 WAGGOM Avenue, Off Agalaba Road,\nOisigioma, Aba, Abia State",
    "phone": "+234-09045675676",
    "email": "info@waths.edu",
    "mapLat": 5.115,
    "mapLng": 7.372,
    "mapZoom": 16,
    "linksHeading": "Helpful Links",
    "links": [
      {
        "label": "How do I apply?",
        "url": "/admission#online-application"
      },
      {
        "label": "What are the tuition fees?",
        "url": "/admission#program-to-choose-from"
      },
      {
        "label": "View Academic Calendar",
        "url": "/academic-calendar"
      }
    ]
  },
  "school.news.header": {
    "heading": "News & Updates",
    "text": "Stay informed with the latest news, announcements, and press releases from the seminary.",
    "categories": [
      {
        "label": "News"
      },
      {
        "label": "Announcements"
      },
      {
        "label": "Press Release"
      }
    ]
  },
};
