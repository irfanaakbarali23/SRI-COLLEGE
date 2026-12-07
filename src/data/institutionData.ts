export const INSTITUTION_INFO = {
  officialName: 'SRI College of Pharmacy and Polytechnic',
  officialNameUpper: 'SRI COLLEGE OF PHARMACY AND POLYTECHNIC',
  seoTitle: 'SRI College of Pharmacy and Polytechnic | Official Website',
  tabTitle: 'SRI College of Pharmacy and Polytechnic',
  trustName: 'Vandavasi Sambuvarayar Educational Trust',
  trustFullTitle: 'Vandavasi Sambuvarayar Educational and Charitable Trust',
  trustEstablished: 1998,
  locationShort: 'Birudhur, Vandavasi – 604 408, Tamil Nadu',
  addressLines: [
    'No. 321/15, Melmaruvathur Road,',
    'Birudhur, Vandavasi – 604 408,',
    'Thiruvannamalai District,',
    'Tamil Nadu, South India.',
  ],
  fullAddressSingleLine:
    'No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408, Thiruvannamalai District, Tamil Nadu, South India',
  mobileDisplay: '+91 99 623 623 99',
  mobileHref: 'tel:+919962362399',
  whatsappHref: 'https://wa.me/919962362399',
  primaryEmail: 'sricollegeofpharmacy@gmail.com',
  secondaryEmail: 'sriinstitutions@yahoo.com',
  googleMapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+321%2F15%2C+Melmaruvathur+Road%2C+Birudhur%2C+Vandavasi+604408%2C+Tamil+Nadu%2C+India',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=No.%20321%2F15,%20Melmaruvathur%20Road,%20Birudhur,%20Vandavasi%20604408,%20Tamil%20Nadu,%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
  // Official institutional crest logo
  customLogoUrl: '/assets/aistudio/image_a5a7f7ff.png',
};

export const INSTITUTION_IMAGES = {
  heroCampus: '/src/assets/images/hero_pharmacy_campus_1796623565775.jpg',
  pharmacyLab: '/src/assets/images/pharmacy_lab_students_1796623565798.jpg',
  polytechnicLab: '/src/assets/images/polytechnic_engineering_lab_1796623566059.jpg',
  digitalLibrary: '/src/assets/images/campus_digital_library_1796623566322.jpg',
  pharmacognosyBench: '/src/assets/images/pharmacognosy_research_1796623566200.jpg',
  seminarHall: '/src/assets/images/campus_seminar_auditorium_1796623566746.jpg',
};

export const HERO_CONTENT = {
  heading: 'Empowering Future Healthcare and Technical Professionals',
  subheading:
    'Welcome to SRI College of Pharmacy and Polytechnic – Building Knowledge, Developing Skills, and Shaping Successful Careers.',
  description:
    'Committed to quality education, practical learning, professional excellence, research, innovation, and social responsibility.',
};

export const ABOUT_CONTENT = {
  heading: 'About SRI College of Pharmacy and Polytechnic',
  description:
    'SRI College of Pharmacy and Polytechnic is an educational institution committed to providing quality education, developing practical knowledge, encouraging professional skills, and preparing students for future career opportunities in pharmacy and technical fields.',
  overviewParagraphs: [
    'Situated at Birudhur near Vandavasi in Thiruvannamalai District, Tamil Nadu, SRI College of Pharmacy and Polytechnic serves aspiring learners from rural and semi-urban communities as well as across the region with structured academic programs in pharmaceutical sciences and polytechnic disciplines.',
    'Guided by the Vandavasi Sambuvarayar Educational Trust (established in 1998), the institution emphasizes disciplined academic development, hands-on laboratory training, ethical conduct, and active social responsibility to nurture competent graduates ready for healthcare and technical roles.',
  ],
  pillars: [
    {
      title: 'Quality Education',
      description:
        'Structured classroom instruction, curriculum-aligned study resources, and dedicated faculty mentorship across pharmacy and technical streams.',
    },
    {
      title: 'Practical Learning',
      description:
        'Supervised laboratory sessions, experimental skill building, and hands-on technical workshops connecting theory directly to practice.',
    },
    {
      title: 'Professional Development',
      description:
        'Training in communication, professional ethics, workplace readiness, and lifelong learning for healthcare and engineering careers.',
    },
  ],
};

export const TRUST_CONTENT = {
  heading: 'Vandavasi Sambuvarayar Educational Trust',
  establishedYear: '1998',
  description:
    'Vandavasi Sambuvarayar Educational and Charitable Trust was established in the year 1998. The trust aims to promote general, commercial, scientific, and technical education among poor and deserving students, develop educational institutions, encourage research, provide educational assistance, and contribute to the welfare and upliftment of society.',
  highlights: [
    {
      title: 'Established in 1998',
      detail: 'More than two decades of dedicated educational and charitable service in Tamil Nadu.',
    },
    {
      title: 'Educational Development',
      detail: 'Building and strengthening schools, technical institutes, and colleges for accessible learning.',
    },
    {
      title: 'Student Welfare',
      detail: 'Supporting deserving students with educational guidance, learning materials, and scholarships.',
    },
    {
      title: 'Research and Innovation',
      detail: 'Promoting fundamental and educational research, academic inquiry, and scholarly publications.',
    },
    {
      title: 'Community Service',
      detail: 'Extending healthcare awareness and public welfare initiatives across surrounding communities.',
    },
    {
      title: 'Charitable Activities',
      detail: 'Operating without profit motive for public benefit irrespective of caste, religion, or gender.',
    },
  ],
  objectives: [
    'To promote general, commercial, scientific, and technical education among poor and deserving students and to establish and manage charitable educational institutions irrespective of caste, religion, or gender.',
    'To improve and develop educational institutions.',
    'To establish, own, manage, or support elementary schools, secondary schools, higher secondary schools, colleges, technical institutes, research institutions, hospitals, nursing homes, and medical institutions for public welfare.',
    'To provide scholarships, prizes, educational fees, books, stationery, and other necessary educational materials to deserving students.',
    'To establish and manage libraries, hospitals, reading rooms, dormitories, recreation centres, and other educational facilities.',
    'To undertake and promote fundamental and educational research in various subjects, including publications.',
    'To procure donations, medicines, clothing, equipment, and financial or material assistance from government departments and other agencies.',
    'To award grants, scholarships, fellowships, and other financial assistance for educational advancement and research.',
    'To promote activities that benefit the general public without the intention of earning profit.',
    'To undertake other lawful activities that support and further the above objectives.',
  ],
};

export const VISION_MISSION = {
  vision:
    'To develop knowledgeable, competent, ethical, and socially responsible professionals through quality education, practical learning, research, innovation, and continuous development.',
  mission: [
    'To provide quality pharmacy and technical education.',
    'To develop practical and professional skills.',
    'To encourage research and innovation.',
    'To promote ethical and responsible practices.',
    'To support student growth and development.',
    'To contribute to public welfare and community development.',
  ],
};

export interface AcademicProgram {
  id: string;
  category: 'pharmacy' | 'polytechnic';
  name: string;
  shortCode: string;
  confirmationStatus: 'Confirmed by Institution' | 'Pending Institutional Confirmation';
  description: string;
  duration: string;
  eligibility: string;
  intake: string;
  approvalPlaceholder: string;
  image?: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'd-pharm',
    category: 'pharmacy',
    name: 'Diploma in Pharmacy (D.Pharm)',
    shortCode: 'D.Pharm',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Foundational diploma program focusing on pharmaceutics, pharmaceutical chemistry, pharmacognosy, pharmacology, and community pharmacy practice.',
    duration: '[Editable: Confirm Duration, e.g., 2 Years]',
    eligibility: '[Editable: Confirm 10+2 Science PCB/PCM Eligibility Norms]',
    intake: '[Editable: Confirm Approved Annual Intake]',
    approvalPlaceholder: '[Editable: Add PCI / State Board Affiliation Code]',
    image: INSTITUTION_IMAGES.pharmacyLab,
  },
  {
    id: 'b-pharm',
    category: 'pharmacy',
    name: 'Bachelor of Pharmacy (B.Pharm)',
    shortCode: 'B.Pharm',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Undergraduate degree curriculum in pharmaceutical sciences, drug formulation, medicinal chemistry, clinical pharmacology, and quality assurance.',
    duration: '[Editable: Confirm Duration, e.g., 4 Years / 8 Semesters]',
    eligibility: '[Editable: Confirm 10+2 / Lateral Entry Eligibility Criteria]',
    intake: '[Editable: Confirm Approved Annual Intake]',
    approvalPlaceholder: '[Editable: Add University Affiliation & PCI Approval Reference]',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
  },
  {
    id: 'other-pharmacy',
    category: 'pharmacy',
    name: 'Additional Pharmacy Programs',
    shortCode: 'Pharmacy Track',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Reserved placeholder for any additional officially offered pharmacy certificate, degree, or postgraduate program confirmed by the management.',
    duration: '[Editable: Program Duration Placeholder]',
    eligibility: '[Editable: Program Eligibility Placeholder]',
    intake: '[Editable: Intake Placeholder]',
    approvalPlaceholder: '[Editable: Official Regulatory Approval Details]',
  },
  {
    id: 'poly-mech',
    category: 'polytechnic',
    name: 'Diploma in Mechanical Engineering',
    shortCode: 'DME',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Technical diploma track covering engineering drawing, manufacturing processes, thermal engineering, workshop practice, and CAD fundamentals.',
    duration: '[Editable: Confirm Diploma Duration]',
    eligibility: '[Editable: Confirm SSLC / 10th / HSC Eligibility]',
    intake: '[Editable: Confirm Approved Intake]',
    approvalPlaceholder: '[Editable: Add DOTE / AICTE Approval Reference]',
    image: INSTITUTION_IMAGES.polytechnicLab,
  },
  {
    id: 'poly-eee',
    category: 'polytechnic',
    name: 'Diploma in Electrical and Electronics Engineering',
    shortCode: 'DEEE',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Practical technical education in electrical circuits, power systems, electrical machines, industrial automation, and safety standards.',
    duration: '[Editable: Confirm Diploma Duration]',
    eligibility: '[Editable: Confirm SSLC / 10th / HSC Eligibility]',
    intake: '[Editable: Confirm Approved Intake]',
    approvalPlaceholder: '[Editable: Add DOTE / AICTE Approval Reference]',
  },
  {
    id: 'poly-cse',
    category: 'polytechnic',
    name: 'Diploma in Computer Engineering',
    shortCode: 'DCE',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Technical curriculum focused on programming fundamentals, database management, computer hardware, networking, and web technologies.',
    duration: '[Editable: Confirm Diploma Duration]',
    eligibility: '[Editable: Confirm SSLC / 10th / HSC Eligibility]',
    intake: '[Editable: Confirm Approved Intake]',
    approvalPlaceholder: '[Editable: Add DOTE / AICTE Approval Reference]',
  },
  {
    id: 'poly-civil',
    category: 'polytechnic',
    name: 'Diploma in Civil Engineering',
    shortCode: 'D.Civil',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Hands-on training in surveying, construction materials, structural drafting, estimation, and sustainable civil infrastructure practices.',
    duration: '[Editable: Confirm Diploma Duration]',
    eligibility: '[Editable: Confirm SSLC / 10th / HSC Eligibility]',
    intake: '[Editable: Confirm Approved Intake]',
    approvalPlaceholder: '[Editable: Add DOTE / AICTE Approval Reference]',
  },
  {
    id: 'poly-ece',
    category: 'polytechnic',
    name: 'Diploma in Electronics and Communication Engineering',
    shortCode: 'DECE',
    confirmationStatus: 'Pending Institutional Confirmation',
    description:
      'Applied technical training in analog and digital electronics, microcontrollers, communication systems, and electronic testing instrumentation.',
    duration: '[Editable: Confirm Diploma Duration]',
    eligibility: '[Editable: Confirm SSLC / 10th / HSC Eligibility]',
    intake: '[Editable: Confirm Approved Intake]',
    approvalPlaceholder: '[Editable: Add DOTE / AICTE Approval Reference]',
  },
];

export interface DepartmentItem {
  id: string;
  stream: 'pharmacy' | 'polytechnic';
  name: string;
  confirmationStatus: 'Subject to Institutional Confirmation' | 'Confirmed';
  shortDescription: string;
  focusAreas: string[];
  labPlaceholder: string;
  facultyPlaceholder: string;
  image?: string;
}

export const PHARMACY_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'pharmaceutics',
    stream: 'pharmacy',
    name: 'Department of Pharmaceutics',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Focuses on dosage form design, pharmaceutical formulation, dispensing principles, and physical pharmaceutics.',
    focusAreas: [
      'Tablet, capsule, liquid, and semi-solid formulation principles',
      'Dispensing and compounding laboratory practices',
      'Physical pharmacy and biopharmaceutics concepts',
    ],
    labPlaceholder: '[Editable: List confirmed Pharmaceutics Laboratory equipment & capacity]',
    facultyPlaceholder: '[Editable: Add Head of Department & confirmed faculty roster]',
    image: INSTITUTION_IMAGES.pharmacyLab,
  },
  {
    id: 'pharmaceutical-chemistry',
    stream: 'pharmacy',
    name: 'Department of Pharmaceutical Chemistry',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Covers medicinal chemistry, inorganic and organic pharmaceutical analysis, and chemical quality evaluation.',
    focusAreas: [
      'Titrimetric and instrumental pharmaceutical analysis',
      'Synthesis and characterization of medicinal compounds',
      'Pharmacopoeial purity and assay standards',
    ],
    labPlaceholder: '[Editable: List confirmed Pharmaceutical Chemistry Lab instruments]',
    facultyPlaceholder: '[Editable: Add confirmed Department Faculty details]',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
  },
  {
    id: 'pharmacology',
    stream: 'pharmacy',
    name: 'Department of Pharmacology',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Examines drug mechanisms, therapeutic applications, toxicology, anatomy, and human physiology.',
    focusAreas: [
      'Human anatomy, physiology, and pathophysiology',
      'Pharmacodynamics, pharmacokinetics, and rational drug use',
      'Experimental pharmacology and clinical safety awareness',
    ],
    labPlaceholder: '[Editable: Add Pharmacology simulation & experimental lab details]',
    facultyPlaceholder: '[Editable: Add confirmed Department Faculty details]',
  },
  {
    id: 'pharmacognosy',
    stream: 'pharmacy',
    name: 'Department of Pharmacognosy',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Studies medicinal plants, natural product chemistry, herbal drug standardization, and phytochemistry.',
    focusAreas: [
      'Macroscopic and microscopic crude drug identification',
      'Phytochemical extraction and screening techniques',
      'Traditional medicinal systems and herbal quality control',
    ],
    labPlaceholder: '[Editable: Add Pharmacognosy museum & extraction lab details]',
    facultyPlaceholder: '[Editable: Add confirmed Department Faculty details]',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
  },
  {
    id: 'pharmacy-practice',
    stream: 'pharmacy',
    name: 'Department of Pharmacy Practice',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Develops patient counseling, hospital pharmacy management, prescription review, and community health skills.',
    focusAreas: [
      'Patient medication counseling and adherence support',
      'Hospital and clinical pharmacy operations',
      'Public health awareness and pharmacovigilance basics',
    ],
    labPlaceholder: '[Editable: Add Drug Information Center / Practice Lab details]',
    facultyPlaceholder: '[Editable: Add confirmed Department Faculty details]',
  },
];

export const POLYTECHNIC_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-mechanical',
    stream: 'polytechnic',
    name: 'Department of Mechanical Engineering',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Builds core competencies in machine shop operations, thermal systems, metrology, and mechanical drafting.',
    focusAreas: [
      'Workshop practice, machining, and welding fundamentals',
      'Engineering graphics and computer-aided drafting',
      'Fluid mechanics and thermal engineering labs',
    ],
    labPlaceholder: '[Editable: Confirm Mechanical Workshop & Lathe/CAD Lab details]',
    facultyPlaceholder: '[Editable: Add confirmed HOD & lecturer roster]',
    image: INSTITUTION_IMAGES.polytechnicLab,
  },
  {
    id: 'dept-eee',
    stream: 'polytechnic',
    name: 'Department of Electrical and Electronics Engineering',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Trains diploma students in electrical wiring, DC/AC machines, power electronics, and instrumentation.',
    focusAreas: [
      'Electrical circuits, measurements, and wiring safety',
      'Electrical machines and transformer testing',
      'Power systems and industrial control fundamentals',
    ],
    labPlaceholder: '[Editable: Confirm Electrical Machines & Circuits Lab details]',
    facultyPlaceholder: '[Editable: Add confirmed HOD & lecturer roster]',
  },
  {
    id: 'dept-computer',
    stream: 'polytechnic',
    name: 'Department of Computer Engineering',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Prepares technical students in software programming, hardware maintenance, networking, and databases.',
    focusAreas: [
      'Structured and object-oriented programming',
      'Computer hardware assembly and system administration',
      'Database systems and network configuration',
    ],
    labPlaceholder: '[Editable: Confirm Computer Lab workstation specifications]',
    facultyPlaceholder: '[Editable: Add confirmed HOD & lecturer roster]',
    image: INSTITUTION_IMAGES.digitalLibrary,
  },
  {
    id: 'dept-civil',
    stream: 'polytechnic',
    name: 'Department of Civil Engineering',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Develops practical skills in land surveying, construction material testing, and building drawing.',
    focusAreas: [
      'Surveying instruments and field leveling exercises',
      'Concrete, soil, and material strength testing',
      'Building planning, estimation, and drafting',
    ],
    labPlaceholder: '[Editable: Confirm Survey & Material Testing Lab details]',
    facultyPlaceholder: '[Editable: Add confirmed HOD & lecturer roster]',
  },
  {
    id: 'dept-ece',
    stream: 'polytechnic',
    name: 'Department of Electronics and Communication Engineering',
    confirmationStatus: 'Subject to Institutional Confirmation',
    shortDescription:
      'Focuses on electronic circuit design, digital logic, embedded controllers, and communication systems.',
    focusAreas: [
      'Analog and digital electronics troubleshooting',
      'Microcontroller interfacing and PCB testing',
      'Telecommunication and signal fundamentals',
    ],
    labPlaceholder: '[Editable: Confirm Electronics & Microprocessor Lab details]',
    facultyPlaceholder: '[Editable: Add confirmed HOD & lecturer roster]',
    image: INSTITUTION_IMAGES.polytechnicLab,
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  category: 'laboratories' | 'academic' | 'campus';
  confirmationNote: string;
  description: string;
  image?: string;
  imageType: 'Illustrative Reference' | 'Campus Asset Placeholder';
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'pharmacy-labs',
    title: 'Pharmacy Laboratories',
    category: 'laboratories',
    confirmationNote: 'Editable — Verify specific lab capacities with Institution',
    description:
      'Dedicated laboratory spaces designed for pharmaceutics, pharmaceutical chemistry, pharmacology, and pharmacognosy practicals.',
    image: INSTITUTION_IMAGES.pharmacyLab,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'technical-labs',
    title: 'Technical Laboratories',
    category: 'laboratories',
    confirmationNote: 'Editable — Confirm active diploma workshop equipment',
    description:
      'Applied engineering laboratories and workshops supporting hands-on diploma experimentation, measurement, and fabrication.',
    image: INSTITUTION_IMAGES.polytechnicLab,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'computer-lab',
    title: 'Computer Laboratory',
    category: 'laboratories',
    confirmationNote: 'Editable — Confirm workstation count & software',
    description:
      'Computing facility equipped for programming coursework, technical documentation, and digital pharmaceutical references.',
    image: INSTITUTION_IMAGES.digitalLibrary,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'digital-library',
    title: 'Digital Library',
    category: 'academic',
    confirmationNote: 'Editable — Confirm print volumes & e-journal access',
    description:
      'Quiet reading room and library resources providing reference textbooks, periodicals, and academic study materials.',
    image: INSTITUTION_IMAGES.digitalLibrary,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    category: 'academic',
    confirmationNote: 'Editable — Confirm audio-visual classroom count',
    description:
      'Well-ventilated lecture halls structured for interactive classroom instruction, visual presentations, and academic discussions.',
    imageType: 'Campus Asset Placeholder',
  },
  {
    id: 'seminar-hall',
    title: 'Seminar Hall',
    category: 'academic',
    confirmationNote: 'Editable — Confirm seating capacity & AV setup',
    description:
      'Academic venue for guest lectures, technical workshops, pharmacy awareness seminars, and student symposia.',
    image: INSTITUTION_IMAGES.seminarHall,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'research-facilities',
    title: 'Research Facilities',
    category: 'laboratories',
    confirmationNote: 'Editable — Confirm analytical & project research units',
    description:
      'Laboratory benches and reference support encouraging faculty-guided student project work and foundational inquiry.',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
    imageType: 'Illustrative Reference',
  },
  {
    id: 'student-recreation',
    title: 'Student Recreation Facilities',
    category: 'campus',
    confirmationNote: 'Editable — Confirm available student common areas',
    description:
      'Supportive campus spaces aligned with the Trust objective of maintaining reading rooms, common areas, and recreation centres.',
    imageType: 'Campus Asset Placeholder',
  },
  {
    id: 'transportation',
    title: 'Transportation',
    category: 'campus',
    confirmationNote: 'Editable — Confirm bus routes & coverage in Vandavasi region',
    description:
      'Student commuting support connecting Birudhur campus with Vandavasi and neighboring towns (confirm active route schedule with office).',
    imageType: 'Campus Asset Placeholder',
  },
  {
    id: 'sports-cultural',
    title: 'Sports and Cultural Facilities',
    category: 'campus',
    confirmationNote: 'Editable — Confirm playground & indoor activity facilities',
    description:
      'Campus provisions for physical recreation, student cultural activities, and annual collegiate programs.',
    imageType: 'Campus Asset Placeholder',
  },
  {
    id: 'campus-environment',
    title: 'Campus Environment',
    category: 'campus',
    confirmationNote: 'Birudhur, Vandavasi – 604 408',
    description:
      'A calm, green academic setting on Melmaruvathur Road, Birudhur, conducive to focused study and disciplined student growth.',
    image: INSTITUTION_IMAGES.heroCampus,
    imageType: 'Illustrative Reference',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: 'Student-Centred Learning',
    description:
      'Academic mentoring and structured guidance focused on individual comprehension and steady student progress.',
  },
  {
    title: 'Quality Education',
    description:
      'Curriculum-aligned instruction in pharmaceutical and technical disciplines grounded in academic clarity.',
  },
  {
    title: 'Practical Training',
    description:
      'Emphasis on laboratory sessions and applied technical exercises so students build real hands-on competence.',
  },
  {
    title: 'Professional Development',
    description:
      'Preparation in workplace discipline, communication, and technical readiness for evolving healthcare and engineering sectors.',
  },
  {
    title: 'Research Opportunities',
    description:
      'Encouraging scientific curiosity, literature study, and project work aligned with the Trust research mandate.',
  },
  {
    title: 'Supportive Learning Environment',
    description:
      'Accessible faculty support, scholarship guidance under Trust welfare initiatives, and peaceful campus surroundings.',
  },
  {
    title: 'Ethical Values',
    description:
      'Instilling professional integrity, patient-safety mindfulness, and accountable technical practice.',
  },
  {
    title: 'Community Awareness',
    description:
      'Engaging students in public health literacy, rural outreach, and socially responsible service.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Campus'
    | 'Pharmacy Laboratories'
    | 'Polytechnic Laboratories'
    | 'Classrooms'
    | 'Events'
    | 'Students'
    | 'Cultural Activities'
    | 'Seminars'
    | 'Celebrations';
  image?: string;
  sourceLabel: 'Illustrative Educational Photography' | 'Actual College Photograph (Upload Pending)';
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-campus-1',
    title: 'Academic Campus Exterior View',
    category: 'Campus',
    image: INSTITUTION_IMAGES.heroCampus,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative architectural representation — replace with actual Birudhur campus photograph.',
  },
  {
    id: 'gal-pharm-lab-1',
    title: 'Pharmaceutical Analytical Practical Session',
    category: 'Pharmacy Laboratories',
    image: INSTITUTION_IMAGES.pharmacyLab,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative pharmacy laboratory session showing titration and volumetric analysis.',
  },
  {
    id: 'gal-students-1',
    title: 'Laboratory Coat Practical Training',
    category: 'Students',
    image: INSTITUTION_IMAGES.pharmacyLab,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative student practical learning in pharmaceutical sciences.',
  },
  {
    id: 'gal-poly-lab-1',
    title: 'Electronics & Technical Testing Workbench',
    category: 'Polytechnic Laboratories',
    image: INSTITUTION_IMAGES.polytechnicLab,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative polytechnic laboratory testing circuits and instrumentation.',
  },
  {
    id: 'gal-library-1',
    title: 'Central Library & Digital Study Wing',
    category: 'Classrooms',
    image: INSTITUTION_IMAGES.digitalLibrary,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative academic library and digital study environment.',
  },
  {
    id: 'gal-pharmacognosy-1',
    title: 'Pharmacognosy & Phytochemistry Bench',
    category: 'Pharmacy Laboratories',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative crude drug and botanical formulation workbench.',
  },
  {
    id: 'gal-seminar-1',
    title: 'Seminar Hall & Symposium Auditorium',
    category: 'Seminars',
    image: INSTITUTION_IMAGES.seminarHall,
    sourceLabel: 'Illustrative Educational Photography',
    caption: 'Illustrative auditorium configured for academic seminars and guest lectures.',
  },
  {
    id: 'gal-events-placeholder',
    title: 'Institutional Events & Celebrations Archive',
    category: 'Events',
    sourceLabel: 'Actual College Photograph (Upload Pending)',
    caption: 'Reserved slot for verified college event photographs from Birudhur campus.',
  },
  {
    id: 'gal-cultural-placeholder',
    title: 'Cultural Activities & Annual Day Gallery',
    category: 'Cultural Activities',
    sourceLabel: 'Actual College Photograph (Upload Pending)',
    caption: 'Reserved slot for actual student cultural program photographs.',
  },
  {
    id: 'gal-celebrations-placeholder',
    title: 'National & Institutional Celebrations',
    category: 'Celebrations',
    sourceLabel: 'Actual College Photograph (Upload Pending)',
    caption: 'Reserved slot for verified campus celebration and pharmacist day photographs.',
  },
];

export interface EventItem {
  id: string;
  title: string;
  category:
    | 'College Events'
    | 'Pharmacy Awareness Programs'
    | 'Technical Workshops'
    | 'Seminars'
    | 'Guest Lectures'
    | 'Cultural Programs'
    | 'Student Activities'
    | 'Community Health Awareness Programs'
    | 'Educational Competitions';
  dateLabel: string;
  status: 'Scheduled Template (Editable)' | 'Pending Official Date';
  shortDescription: string;
  fullDetails: string;
  image?: string;
}

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-pharmacy-awareness',
    title: 'Community Pharmacy & Rational Medicine Awareness Program',
    category: 'Pharmacy Awareness Programs',
    dateLabel: '[Editable: Confirm Upcoming Academic Calendar Date]',
    status: 'Pending Official Date',
    shortDescription:
      'Outreach initiative educating local communities around Vandavasi on safe medication practices and healthcare literacy.',
    fullDetails:
      'This program slot is prepared for the institution’s official Pharmacy Awareness outreach calendar. Update with verified venue, coordinator name, and confirmed date before publishing live.',
    image: INSTITUTION_IMAGES.pharmacyLab,
  },
  {
    id: 'evt-tech-workshop',
    title: 'Applied Technical Skills & Instrumentation Workshop',
    category: 'Technical Workshops',
    dateLabel: '[Editable: Confirm Semester Workshop Schedule]',
    status: 'Pending Official Date',
    shortDescription:
      'Hands-on departmental training module focused on laboratory instrumentation, safety, and practical diagnostics.',
    fullDetails:
      'Prepared for confirmed Polytechnic departmental workshops. Add resource speaker details, student batch eligibility, and confirmed timetable from the academic office.',
    image: INSTITUTION_IMAGES.polytechnicLab,
  },
  {
    id: 'evt-academic-seminar',
    title: 'Academic Seminar & Guest Lecture Series',
    category: 'Seminars',
    dateLabel: '[Editable: Confirm Guest Speaker & Date]',
    status: 'Pending Official Date',
    shortDescription:
      'Invited talks by pharmaceutical practitioners and technical specialists bridging academic study with industry expectations.',
    fullDetails:
      'Dedicated institutional calendar slot for Seminars and Guest Lectures held in the Seminar Hall. Replace this placeholder with official circulars once finalized.',
    image: INSTITUTION_IMAGES.seminarHall,
  },
  {
    id: 'evt-health-camp',
    title: 'Community Health Awareness Program',
    category: 'Community Health Awareness Programs',
    dateLabel: '[Editable: Confirm Outreach Date]',
    status: 'Pending Official Date',
    shortDescription:
      'Student and faculty participation in public welfare and preventive health awareness aligned with Trust objectives.',
    fullDetails:
      'Aligned with Vandavasi Sambuvarayar Educational Trust’s commitment to public welfare and community service. Enter verified camp details when scheduled.',
    image: INSTITUTION_IMAGES.pharmacognosyBench,
  },
  {
    id: 'evt-cultural-program',
    title: 'Annual Cultural & Student Activity Program',
    category: 'Cultural Programs',
    dateLabel: '[Editable: Confirm Annual Calendar Date]',
    status: 'Scheduled Template (Editable)',
    shortDescription:
      'Co-curricular showcase celebrating student talent, educational competitions, and campus community spirit.',
    fullDetails:
      'Placeholder entry for verified cultural programs, educational competitions, and student association activities at SRI College of Pharmacy and Polytechnic.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What courses are offered by the institution?',
    answer:
      'SRI College of Pharmacy and Polytechnic is structured to offer Pharmacy Education (such as D.Pharm and B.Pharm) and Polytechnic Diploma Education. Prospective applicants are advised to confirm the currently active intake and approved courses directly with the Admission Office at +91 99 623 623 99.',
  },
  {
    question: 'How can I apply for admission?',
    answer:
      'You can submit an Admission Enquiry directly through the online form on our Admissions page, call our admission desk at +91 99 623 623 99, or visit the campus in person at No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408.',
  },
  {
    question: 'What are the eligibility requirements?',
    answer:
      'Eligibility depends on the specific Pharmacy or Polytechnic program selected and applicable statutory board or university norms. Exact cutoffs, qualifying subjects, and document requirements are shared upon enquiry and confirmed in the official prospectus.',
  },
  {
    question: 'Where is the college located?',
    answer:
      'The campus is located at No. 321/15, Melmaruvathur Road, Birudhur, Vandavasi – 604 408, Thiruvannamalai District, Tamil Nadu, South India.',
  },
  {
    question: 'How can I contact the admission office?',
    answer:
      'You may call +91 99 623 623 99, message via WhatsApp on the same number, or send an email to sricollegeofpharmacy@gmail.com or sriinstitutions@yahoo.com.',
  },
  {
    question: 'Does the institution offer pharmacy and polytechnic education?',
    answer:
      'Yes, SRI College of Pharmacy and Polytechnic, managed by Vandavasi Sambuvarayar Educational Trust (established in 1998), brings together pharmacy and technical polytechnic education under one institution. Confirm individual branch availability for the current academic year with our office.',
  },
];
