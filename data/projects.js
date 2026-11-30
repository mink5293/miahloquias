/* ==========================================================================
   Portfolio content: edit this file to change what the site shows.

   DISCIPLINES  -> the Web and App doors ("Explore my work and credentials", Home and Work pages).
   PROJECTS     -> every project card, case study and timeline entry.
   CERTIFICATES -> the third door and certificates.html (at the end of this file).
   HOME_FEATURED -> the 3 projects previewed on the home page (just before TOOLS).
   TOOLS        -> the "Tools I've used" strip on the home page (logos in assets/img/tools/).

   Project fields
   - id          unique, lowercase, used in links: projects.html#case-litera opens the case study
   - title       full project name
   - short       short name used on the timeline
   - context     course, client or label (e.g. "4th-year capstone")
   - featured    true for the capstone: shows the "Capstone" badge
   - award       optional: an award the project won, shown as a badge (e.g. "First Place")
   - disciplines any of: "web", "app"
   - stage       "early" | "middle" | "final"  (Journey timeline group)
   - journeyOrder position on the Journey timeline (1 = earliest)
   - journeyLabel optional short line under the name on the Journey timeline
                 (defaults to context; keep it short so the cards stay one size)
   - year        leave "" unless you know the exact year
   - device      "laptop" | "phone" | "tablet" | "icon"  (frame used on the card;
                 "icon" shows the cover on its own, e.g. an app logo)
   - cover       image shown inside the device frame on the card (one of the images)
   - coverCrop   optional: { top: 0.1, bottom: 0.05 } trims that fraction of the cover's
                 height (e.g. browser tabs or a taskbar in a screenshot). The laptop frame
                 always shows the full width and takes its height from what is left.
   - images      gallery images for the case study: { src, w, h, alt }
   - placeholder optional: "kapenero" draws a styled coffee-theme screen instead of an image
   - links       optional: [{ label: "Live site", href: "https://..." }]
   ========================================================================== */

window.DISCIPLINES = [
  {
    id: "web",
    label: "Web Development",
    short: "Web",
    icon: "globe",
    tagline: "Websites and web platforms for real clients, from Figma design to working screens.",
    does: [
      "User flows, wireframes and design systems in Figma",
      "Responsive, accessible HTML, CSS and JavaScript",
      "Booking, records and dashboard systems",
      "Logins, admin panels, QR codes and SMS alerts"
    ]
  },
  {
    id: "app",
    label: "App Development",
    short: "App",
    icon: "phone",
    tagline: "Mobile apps built around real roles and tasks.",
    does: [
      "Mobile UI design for students, staff and patients",
      "Firebase Auth and Firestore data",
      "Role-based navigation and dashboards",
      "Notifications, uploads and approvals"
    ]
  }
];

/* Journey timeline stages. Rename these to real years (e.g. "2022 to 2023") once you have them. */
window.STAGES = [
  { id: "early",  label: "Early years",  note: "Learning the foundations: designing app screens for a startup concept and an HCI class." },
  { id: "middle", label: "Middle years", note: "Building for real people: a tourism booking system, a café website and an OJT app." },
  { id: "final",  label: "Final year",   note: "Systems for real offices and schools, ending with a defended capstone." }
];

window.PROJECTS = [
  {
    id: "litera",
    journeyOrder: 8,
    journeyLabel: "Capstone, defended",
    title: "LitEra: AI-Powered Adaptive Reading Assessment",
    short: "LitEra",
    context: "4th-year capstone, defended",
    featured: true,
    disciplines: ["web"],
    stage: "final",
    year: "4th year",
    device: "laptop",
    summary: "A web platform that helps Grade 3 teachers run CRLA reading assessments and match every learner with the right story.",
    role: "Full-stack developer, in a team of 5",
    tags: ["Web platform", "AI-assisted", "Dashboard", "Responsive UI", "Team of 5"],
    problem: "Grade 3 teachers run the CRLA (Comprehensive Rapid Literacy Assessment) by hand. Recording results, sorting learners into reading profiles and tracking progress across assessment rounds takes hours of paperwork, and it is hard to pick the right reading material for each learner.",
    solution: "LitEra lets teachers record assessments in one place. The system identifies each learner's CRLA reading profile, tracks progress across rounds and suggests leveled stories. The AI only suggests: the teacher always makes the final decision. Learners get their own friendly view with an owl reading buddy.",
    features: [
      "Teacher records assessments and sees results instantly",
      "Identifies the 5 CRLA reading profiles",
      "Progress tracking across assessment rounds",
      "Leveled story suggestions (AI suggests, teacher decides)",
      "Learner view with an owl reading buddy",
      "Read-aloud recording and comprehension questions",
      "Piloted in 3 schools in Antique"
    ],
    cover: "assets/img/projects/litera-landing.webp",
    coverCrop: { top: 0.098, bottom: 0.054 },
    images: [
      { src: "assets/img/projects/litera-landing.webp", w: 1600, h: 900, alt: "LitEra landing page with the headline Read. Speak. Grow. and an illustrated owl reading with a child" },
      { src: "assets/img/projects/litera-1.webp", w: 1600, h: 900, alt: "LitEra learner view: the owl reading buddy celebrates with All done reading and a Next reader button" },
      { src: "assets/img/projects/litera-2.webp", w: 1600, h: 795, alt: "Five LitEra learner screens in sequence: home, read it out loud, questions, all done and practice the words" },
      { src: "assets/img/projects/litera-3.webp", w: 1586, h: 992, alt: "LitEra staff sign-in page with the line Every reader deserves a thoughtful next step" },
      { src: "assets/img/projects/litera-logo.webp", w: 1254, h: 1254, alt: "LitEra logo: a white owl above an open book on deep blue" }
    ],
    links: []
  },
  {
    id: "aics",
    journeyOrder: 6,
    title: "AICS Portal",
    short: "AICS Portal",
    context: "For PSWDO Antique",
    disciplines: ["web"],
    stage: "final",
    year: "",
    device: "laptop",
    summary: "A centralized web platform that digitizes crisis-assistance screening, validation and SMS updates for the provincial social welfare office.",
    role: "UI/UX design and web development",
    tags: ["Web platform", "Government", "SMS notifications", "Dashboard"],
    problem: "Assistance to Individuals in Crisis Situation (AICS) at PSWDO Antique relied on manual paperwork. Screening, validating beneficiaries and informing applicants about their requests was slow and hard to track.",
    solution: "The AICS Portal moves the whole process online: applicants submit and track requests from a dashboard, staff screen and validate beneficiaries in one system, and applicants receive SMS notifications as their request moves forward.",
    features: [
      "Digital beneficiary screening and validation",
      "Applicant dashboard with request tracking",
      "SMS notifications on status changes",
      "Secure staff login",
      "Replaces manual paperwork with one central record"
    ],
    cover: "assets/img/projects/aics-1.webp",
    images: [
      { src: "assets/img/projects/aics-1.webp", w: 1600, h: 765, alt: "AICS Portal landing page with the headline Empowering Communities Through Smarter Assistance" },
      { src: "assets/img/projects/aics-2.webp", w: 1600, h: 709, alt: "AICS Portal applicant dashboard with request details, recent activity and assistance history; personal details are covered" },
      { src: "assets/img/projects/aics-3.webp", w: 1600, h: 765, alt: "AICS Portal staff login screen" }
    ],
    links: []
  },
  {
    id: "agto",
    journeyOrder: 7,
    journeyLabel: "Hackathon winner",
    title: "AGTO: Explore Antique",
    short: "AGTO",
    context: "ITD Technolympics hackathon",
    award: "First Place and Best UI/UX",
    disciplines: ["app", "web"],
    stage: "final",
    year: "",
    device: "phone",
    summary: "A travel app for exploring Antique's 18 towns: find places to go, join open group trips, read tips from other travellers and plan a trip.",
    role: "UI/UX designer and frontend developer, in a team",
    tags: ["Figma", "React", "HTML", "CSS", "JavaScript"],
    problem: "Visitors planning a trip around Antique have to piece together where to go, which group trips are open and what is happening in each town.",
    solution: "AGTO puts it all in one app built for phones, with five tabs: Home, Explore, Kruhay, Joiner Pool and Planner. Visitors search destinations by town, type of place and entry, pick a departure from open joiner trips run by verified organizers, read practical tips in the Kruhay Feed, and see festivals such as Binirayan and Urukay.",
    features: [
      "Destination search by town, type of place and entry",
      "Joiner Pool: open group trips with dates, categories such as Up the ridge and By the water, and verified organizers with ratings",
      "Bookmarks to save a trip",
      "Kruhay Feed of practical tips from travellers who have been there",
      "Festival pages, such as the Binirayan and Urukay festivals",
      "Trip planner",
      "Five-tab bottom navigation for phones"
    ],
    cover: "assets/img/projects/agto-1.webp",
    images: [
      { src: "assets/img/projects/agto-1.webp", w: 900, h: 1950, alt: "AGTO home screen: Your next Antique adventure starts here, over an aerial photo of a beach, with a destination search for where to go, what to see and entry" },
      { src: "assets/img/projects/agto-2.webp", w: 900, h: 1950, alt: "AGTO Joiner Pool screen: Pick a departure, with trip filters and an open Mount Baloy Trek joiner climb by a verified organizer" },
      { src: "assets/img/projects/agto-3.webp", w: 900, h: 1950, alt: "AGTO home screen sections: Experience the culture, with the Binirayan and Urukay festivals, and the Kruhay Feed of traveller tips" },
      { src: "assets/img/projects/agto-logo.webp", w: 1700, h: 834, alt: "AGTO logo: a white hornbill on a teal app tile beside the AGTO wordmark" }
    ],
    links: []
  },
  {
    id: "aniniy",
    journeyOrder: 4,
    journeyLabel: "Tourism booking",
    title: "Anini-y Tourism Booking with QR Check-In",
    short: "Anini-y Tourism",
    context: "Booking and reservation system",
    disciplines: ["web"],
    stage: "middle",
    year: "",
    device: "laptop",
    summary: "One booking system for Anini-y's tourist spots, with live slot availability and QR code check-in.",
    role: "Frontend and web development",
    tags: ["Booking system", "QR codes", "Real-time slots", "Analytics"],
    problem: "Bookings for Anini-y, Antique tourist spots such as Nogas Island, Sira-an Hot Spring and Bantigue Marine Sanctuary were scattered, which led to double-bookings and little data for the LGU tourism office.",
    solution: "A centralized booking and reservation system shows real-time slot availability so a slot can't be booked twice. Guests get a QR code confirmation that staff scan at check-in, and the tourism office sees visitor analytics.",
    features: [
      "Bookings for Nogas Island, Sira-an Hot Spring and Bantigue Marine Sanctuary",
      "Real-time slot availability prevents double-booking",
      "QR code confirmation and check-in",
      "Analytics for the LGU tourism office"
    ],
    cover: "assets/img/projects/aniniy-1.webp",
    coverCrop: { top: 0.1, bottom: 0.1 },
    images: [
      { src: "assets/img/projects/aniniy-1.webp", w: 1600, h: 900, alt: "Anini-y Tourism home page with the headline Book Your Visit Now over an aerial view of an island with a lighthouse" },
      { src: "assets/img/projects/aniniy-2.webp", w: 1600, h: 900, alt: "Anini-y Tourism attraction cards for Nogas Island, Sira-an Hot Spring and Bantigue Marine Sanctuary with Book Now buttons" },
      { src: "assets/img/projects/aniniy-3.webp", w: 1038, h: 2400, alt: "Full-page view of the Anini-y Tourism site with featured attractions and stays" }
    ],
    links: []
  },
  {
    id: "ojt",
    journeyOrder: 5,
    title: "OJT Portal",
    short: "OJT Portal",
    context: "Mobile app",
    disciplines: ["app"],
    stage: "middle",
    year: "",
    device: "icon",
    summary: "A four-role mobile app that replaces paper logbooks for OJT attendance, hours, tasks, reports and evaluations.",
    role: "UI/UX design and app development",
    tags: ["Mobile app", "Firebase Auth", "Firestore", "Role-based routing"],
    problem: "OJT monitoring ran on paper logbooks, attendance sheets, spreadsheets and chat messages. Students, supervisors, coordinators and admins had no single place to see hours, submissions and progress.",
    solution: "One mobile app with four roles: Student, Supervisor, Coordinator and Admin. A single login uses Firebase Authentication, then reads the user's role and status from Firestore and routes them to the right dashboard. There is no public sign-up: admins create accounts for security.",
    features: [
      "Four roles, each with its own dashboard and permissions",
      "Attendance logging and rendered-hours tracking",
      "Task and accomplishment report submissions",
      "Supervisor validation and student evaluations",
      "Coordinator deployments and announcements",
      "Admin user management with role and status filters",
      "Firebase Auth + Firestore with role-based routing"
    ],
    cover: "assets/img/projects/ojt-logo.webp",
    images: [
      { src: "assets/img/projects/ojt-1.webp", w: 900, h: 2050, alt: "OJT Portal admin Users screen with search and role and status filters" },
      { src: "assets/img/projects/ojt-logo.webp", w: 814, h: 797, alt: "OJT Portal app icon: a friendly white polar bear on blue" }
    ],
    links: []
  },
  {
    id: "healcare",
    journeyOrder: 2,
    title: "HealCare+",
    short: "HealCare+",
    context: "Startup concept",
    disciplines: ["app"],
    stage: "early",
    year: "",
    device: "phone",
    summary: "A home-healthcare app concept for booking verified nurses for home visits, with a fast emergency flow.",
    role: "UI/UX design",
    tags: ["Mobile app", "Healthcare", "Startup concept", "Prototype"],
    problem: "Getting trusted nursing care at home is hard, especially in an emergency, when every second spent searching matters.",
    solution: "HealCare+ connects patients with verified registered nurses for home visits. An emergency care flow puts \"Find nurse now\" and a call shortcut one tap away, and a patient dashboard keeps services and bookings in one place.",
    features: [
      "Book verified nurses for home visits",
      "Emergency care flow with \"Find nurse now\"",
      "One-tap call shortcut",
      "Patient dashboard and services list"
    ],
    cover: "assets/img/projects/healcare-1.webp",
    images: [
      { src: "assets/img/projects/healcare-1.webp", w: 440, h: 956, alt: "HealCare+ welcome screen: Welcome to the Future of Home Healthcare, with Create Account and Sign in buttons" },
      { src: "assets/img/projects/healcare-2.webp", w: 540, h: 757, alt: "HealCare+ patient dashboard and guest page screens with popular services" },
      { src: "assets/img/projects/healcare-3.webp", w: 337, h: 730, alt: "HealCare+ emergency care screen with Find Nurse Now and Call 117 buttons" }
    ],
    links: []
  },
  {
    id: "irss",
    journeyOrder: 1,
    title: "IRSS: Intelligent Road Safety System",
    short: "IRSS",
    context: "HCI 102",
    disciplines: ["app"],
    stage: "early",
    year: "",
    device: "tablet",
    summary: "A driver-facing app UI with live road information, hazard alerts on a map and a clear speed display.",
    role: "UI/UX design",
    tags: ["App UI", "HCI", "Maps", "Driver safety"],
    problem: "Drivers need road and hazard information while their attention must stay on the road, so the interface has to be readable at a glance.",
    solution: "IRSS shows real-time road information and hazard alerts on a live map, with a large vehicle speed display and simple settings. \"Innovative solutions for safer roads ahead.\"",
    features: [
      "Real-time road information",
      "Hazard alerts on a live map",
      "Large, glanceable speed display",
      "Settings, privacy policy and terms of use"
    ],
    cover: "assets/img/projects/irss-1.webp",
    images: [
      { src: "assets/img/projects/irss-1.webp", w: 1600, h: 1000, alt: "IRSS welcome screen: Innovative solutions for safer roads ahead, with a Get started button" },
      { src: "assets/img/projects/irss-2.webp", w: 646, h: 397, alt: "IRSS driving view with speed display and live map" },
      { src: "assets/img/projects/irss-3.webp", w: 923, h: 570, alt: "IRSS settings screen with menu items and the Terms of Use" }
    ],
    links: []
  },
  {
    id: "kapenero",
    journeyOrder: 3,
    title: "Kapenero Coffee Shop Website",
    short: "Kapenero",
    context: "WS 101",
    disciplines: ["web"],
    stage: "middle",
    year: "",
    device: "laptop",
    summary: "A promotional website for a scenic open-air café in San Jose, Antique, with a digital menu and a 360° virtual tour.",
    role: "Design and frontend development",
    tags: ["HTML", "CSS", "Vanilla JS", "Pannellum 360°"],
    problem: "Kapenero, an open-air café in San Jose, Antique, needed a website that captures its scenic, bahay kubo-inspired setting and lets visitors browse the menu before they come.",
    solution: "A five-page static site with a bahay kubo-inspired design, a digital menu with category filters, a photo gallery with lightbox, a 360° virtual tour built with Pannellum and a contact form with validation, all in HTML, CSS and vanilla JavaScript.",
    features: [
      "Bahay kubo-inspired visual design",
      "Digital menu with category filters",
      "Gallery with keyboard-friendly lightbox",
      "360° virtual tour (Pannellum)",
      "Contact form with inline validation",
      "Responsive navigation with mobile menu"
    ],
    cover: "assets/img/projects/kapenero-1.webp",
    images: [
      { src: "assets/img/projects/kapenero-1.webp", w: 1600, h: 909, alt: "Kapenero home page with the headline Where Coffee Meets Nature over a photo of the café terrace, beside its neon coffee cup sign" }
    ],
    links: []
  }
];

/* The projects previewed on the home page, in this order (project ids from PROJECTS). */
window.HOME_FEATURED = ["litera", "aics", "agto"];

/* Tools: the "Tools I've used" strip under the hero on index.html.
   logo  a file in assets/img/tools/, shown on a small white tile.
   full  true when the logo is already a filled square app icon (it then fills the tile).
   A tool with no logo gets a letter tile instead: abbr is its text, bg and fg its colours. */
window.TOOLS = [
  { name: "Java",             logo: "java.svg" },
  { name: "JavaScript",       logo: "javascript.svg" },
  { name: "HTML5",            logo: "html5.svg" },
  { name: "CSS3",             logo: "css3.svg" },
  { name: "Bootstrap",        logo: "bootstrap.svg" },
  { name: "React.js",         logo: "react.svg" },
  { name: "MySQL",            logo: "mysql.svg" },
  { name: "Figma",            logo: "figma.svg" },
  { name: "Canva",            logo: "canva.svg" },
  { name: "Microsoft Office", logo: "microsoft-office.svg" },
  { name: "Google Workspace", logo: "google.svg" },
  { name: "PHP",              logo: "php.svg" },
  { name: "Python",           logo: "python.svg" },
  // AI tools (agentic development)
  { name: "Claude",           logo: "claude.svg" },
  { name: "ChatGPT",          logo: "chatgpt.svg" },
  { name: "Gemini",           logo: "gemini.svg" },
  { name: "Kimi",             logo: "kimi.svg" },
  { name: "Higgsfield",       logo: "higgsfield.png", full: true },
  { name: "Notion",           logo: "notion.svg" }
];

/* Certificates: the third door and certificates.html.
   Images are in assets/img/certificates/: name.webp (large) and name-sm.webp (cards, thumbnails).
   - kind   "Award" | "Completion" | "Participation" | "Attendance"
   - short  shorter name used in lists */
window.CERTIFICATES = [
  {
    id: "hackathon",
    title: "First Place and Best UI/UX",
    short: "Hackathon: First Place and Best UI/UX",
    kind: "Award",
    note: "Won with my team for our app AGTO. I designed its UI and built the frontend.",
    event: "ITD Technolympics: Hackathon, ITD Week 2026",
    issuer: "St. Anthony's College, Information Technology Department",
    date: "October 13, 2026",
    images: [
      { src: "assets/img/certificates/hackathon-best-uiux.webp", thumb: "assets/img/certificates/hackathon-best-uiux-sm.webp", w: 1580, h: 1118, alt: "Certificate of Recognition for Best UI/UX in the ITD Technolympics Hackathon during ITD Week 2026, given on October 13, 2026" },
      { src: "assets/img/certificates/hackathon-awards.webp", thumb: "assets/img/certificates/hackathon-awards-sm.webp", w: 1536, h: 765, alt: "The First Place and Best UI/UX certificates from the ITD Technolympics Hackathon side by side" }
    ]
  },
  {
    id: "masterkey",
    title: "MASTERKEY: Governing Data, Ensuring Quality, Mastering Information",
    short: "MASTERKEY data webinar, WVSU",
    kind: "Participation",
    event: "Webinar via Zoom",
    issuer: "West Visayas State University, College of ICT",
    date: "October 24, 2026",
    images: [
      { src: "assets/img/certificates/masterkey-webinar.webp", thumb: "assets/img/certificates/masterkey-webinar-sm.webp", w: 1600, h: 1132, alt: "Certificate of Participation from West Visayas State University for the MASTERKEY webinar on October 24, 2026, presented to Miah Mae C. Loquias" }
    ]
  },
  {
    id: "bootcamp",
    title: "Startup Summer Bootcamp",
    short: "Five-week Startup Summer Bootcamp",
    kind: "Completion",
    event: "Five weeks, June 16 to July 18, 2025",
    issuer: "St. Anthony's College, Information Technology Department",
    date: "July 18, 2025",
    images: [
      { src: "assets/img/certificates/startup-bootcamp.webp", thumb: "assets/img/certificates/startup-bootcamp-sm.webp", w: 1580, h: 1222, alt: "Certificate of Completion for the five-week Startup Summer Bootcamp at St. Anthony's College, presented to Miah Mae C. Loquias on July 18, 2025" }
    ]
  },
  {
    id: "startup-awareness",
    title: "Startup Awareness: Startup Orientation",
    short: "Startup orientation, DICT",
    kind: "Attendance",
    event: "Held at St. Anthony's College",
    issuer: "DICT Region VI",
    date: "April 8, 2025",
    images: [
      { src: "assets/img/certificates/startup-awareness.webp", thumb: "assets/img/certificates/startup-awareness-sm.webp", w: 1600, h: 1131, alt: "Certificate of Attendance from DICT Region VI for the Startup Awareness orientation at St. Anthony's College on April 8, 2025, given to Miah Mae C. Loquias" }
    ]
  }
];
