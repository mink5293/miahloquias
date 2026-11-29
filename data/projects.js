/* ==========================================================================
   Portfolio content: edit this file to change what the site shows.

   DISCIPLINES  -> the two doors in the "Magic happens behind the doors" section.
   PROJECTS     -> every project card, case study and timeline entry.

   Project fields
   - id          unique, lowercase, used in links: #project-litera scrolls to the card, #case-litera opens the case study
   - title       full project name
   - short       short name used on the timeline
   - context     course, client or label (e.g. "4th-year capstone")
   - disciplines any of: "web", "app"
   - stage       "early" | "middle" | "final"  (Journey timeline group)
   - journeyOrder position on the Journey timeline (1 = earliest)
   - year        leave "" unless you know the exact year
   - device      "laptop" | "phone" | "tablet"  (frame used on the card)
   - cover       image shown inside the device frame on the card
   - coverCrop   optional: { top: 0.1, bottom: 0.05, x: 50 } trims that fraction of the
                 cover's height (e.g. browser tabs or a taskbar in a screenshot);
                 x picks the visible part left to right (0 = left, 50 = centre, 100 = right)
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
  { id: "early",  label: "Early years",  note: "Learning the foundations: HTML, CSS, JavaScript and human-computer interaction." },
  { id: "middle", label: "Middle years", note: "Designing for real people: startup concepts and a booking system for local tourism." },
  { id: "final",  label: "Final year",   note: "Systems for real offices and schools, ending with a defended capstone." }
];

window.PROJECTS = [
  {
    id: "litera",
    journeyOrder: 7,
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
    id: "aniniy",
    journeyOrder: 4,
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
    coverCrop: { top: 0.1, bottom: 0.054, x: 50 },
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
    stage: "final",
    year: "",
    device: "phone",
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
    cover: "assets/img/projects/ojt-1.webp",
    images: [
      { src: "assets/img/projects/ojt-1.webp", w: 900, h: 2050, alt: "OJT Portal admin Users screen with search and role and status filters" },
      { src: "assets/img/projects/ojt-logo.webp", w: 814, h: 797, alt: "OJT Portal app icon: a friendly white polar bear on blue" }
    ],
    links: []
  },
  {
    id: "healcare",
    journeyOrder: 3,
    title: "HealCare+",
    short: "HealCare+",
    context: "Startup concept",
    disciplines: ["app"],
    stage: "middle",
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
    journeyOrder: 2,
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
    journeyOrder: 1,
    title: "Kapenero Coffee Shop Website",
    short: "Kapenero",
    context: "WS 101",
    disciplines: ["web"],
    stage: "early",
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
