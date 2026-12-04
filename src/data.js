export const SKILLS = [
  // Development Skills
  { name: "Current Golang Developer", category: "back-end", card: "Development Skills" },
  { name: "JavaScript", category: "front-end", card: "Development Skills" },
  { name: "React", category: "front-end", card: "Development Skills" },
  { name: "Node.js", category: "back-end", card: "Development Skills" },
  { name: "Express.js", category: "frameworks", card: "Development Skills" },
  { name: "Java", category: "back-end", card: "Development Skills" },
  { name: "Laravel + Vite (PHP)", category: "frameworks", card: "Development Skills" },
  { name: "Flask (Python)", category: "frameworks", card: "Development Skills" },
  { name: "MERN Stack", category: "frameworks", card: "Development Skills" },
  { name: "MVC Architecture", category: "back-end", card: "Development Skills" },
  { name: "JWT", category: "back-end", card: "Development Skills" },
  { name: "React Native", category: "front-end", card: "Development Skills" },
  { name: "Firebase / Firestore", category: "databases", card: "Development Skills" },
  { name: "C#", category: "back-end", card: "Development Skills" },
  { name: "OAuth", category: "back-end", card: "Development Skills" },
  { name: ".NET 8", category: "frameworks", card: "Development Skills" },
  { name: "Java Swing", category: "front-end", card: "Development Skills" },
  { name: "WinForms", category: "front-end", card: "Development Skills" },
  { name: "Tailwind CSS", category: "front-end", card: "Development Skills" },
  { name: "Gin (Go)", category: "frameworks", card: "Development Skills" },
  { name: "Python", category: "back-end", card: "Development Skills" },
  { name: "Random Forest / ML", category: "back-end", card: "Development Skills" },
  // Tools
  { name: "Git", category: "tools", card: "Tools" },
  { name: "GitHub", category: "tools", card: "Tools" },
  { name: "MySQL", category: "databases", card: "Tools" },
  { name: "MongoDB", category: "databases", card: "Tools" },
  { name: "Vercel", category: "tools", card: "Tools" },
  { name: "Netlify", category: "tools", card: "Tools" },
  { name: "Claude", category: "ai tools", card: "Tools" },
  { name: "Codex", category: "ai tools", card: "Tools" },
  { name: "Cursor", category: "ai tools", card: "Tools" },
  { name: "Google Antigravity", category: "ai tools", card: "Tools" },
  { name: "GLM", category: "ai tools", card: "Tools" },
  { name: "High LLM tools & prompting proficiency", category: "ai tools", card: "Development Skills" },
  // IT Support
  { name: "Troubleshooting", category: "it support", card: "IT Support" },
  { name: "OS Installation", category: "it support", card: "IT Support" },
  { name: "Hardware Assembly", category: "it support", card: "IT Support" },
  { name: "Basic Networking", category: "it support", card: "IT Support" },
  // Administrative
  { name: "Payroll Management", category: "administrative", card: "Administrative" },
  { name: "Timekeeping", category: "administrative", card: "Administrative" },
  { name: "Data Encoding", category: "administrative", card: "Administrative" },
  { name: "Checker", category: "administrative", card: "Administrative" },
  { name: "Procurement Coordination", category: "administrative", card: "Administrative" },
  { name: "Microsoft Office", category: "administrative", card: "Administrative" },
];

export const SKILL_CARDS = ["Development Skills", "Tools", "IT Support", "Administrative"];

export const PROJECTS = [
  { id: "1a8b3f", title: "G-estudio", desc: "A modern web application custom-built for client requirements.", stack: "Web · JavaScript · UI/UX", repo: "https://github.com/janrey070103/g-estudio", live: "https://g-estudio.vercel.app/", images: ["images/system-images/g-estudio/studio.png"] },
  { id: "a1f92c", title: "Virsprout", desc: "A PHP-based system for tracking donors, contributions, and outreach for a nonprofit organization.", stack: "PHP · MySQL · Google OAuth", repo: "https://github.com/janrey070103/virsprout_v2", live: "https://virsprout.infinityfreeapp.com/", images: ["images/system-images/Virsprout/admin-dashboard.png", "images/system-images/Virsprout/donation-management.png", "images/system-images/Virsprout/homepage.png", "images/system-images/Virsprout/landing-page.png", "images/system-images/Virsprout/login.png", "images/system-images/Virsprout/volunteer_management.png"] },
  { id: "f3a901", title: "ValueAuto", desc: "An AI-powered car price prediction system estimates vehicle values using a machine-learning model and web-based user workflows.", stack: "Gin · Python · Random Forest", repo: "https://github.com/janrey070103/ValueAuto-first-machine-learning-project-", images: ["images/system-images/CarPricePrediction/LandingPage.png", "images/system-images/CarPricePrediction/Carcomparisons.png", "images/system-images/CarPricePrediction/aimodelmetrics.png", "images/system-images/CarPricePrediction/analyticsdashboard.png", "images/system-images/CarPricePrediction/cardepreciation.png", "images/system-images/CarPricePrediction/marketpriceanalysis.png"] },
  { id: "7bd410", title: "JBLCF QR-Based Attendance", desc: "Attendance tracking with JWT/bcrypt auth, role-based access control, and validated photo uploads.", stack: "React · Go · JWT", repo: "https://github.com/janrey070103/JBLCF-B", images: ["images/system-images/Jblcf/admin_dashboard.png", "images/system-images/Jblcf/classes.png", "images/system-images/Jblcf/login.png", "images/system-images/Jblcf/qr_generate.png", "images/system-images/Jblcf/qr_scan.png"] },
  { id: "e2c885", title: "Edu-Pay Verify", desc: "A verification tool for education-related payments, with a separate client and server for auditability.", stack: "MongoDB · Express · React · Node", repo: "https://github.com/janrey070103/edupay-verify", images: ["images/system-images/Edu-Pay/dashboard.png", "images/system-images/Edu-Pay/digital_exam_permit.png", "images/system-images/Edu-Pay/exam_schedule.png", "images/system-images/Edu-Pay/reports.png", "images/system-images/Edu-Pay/upload_receipt.png"] },
  { id: "0f5a3e", title: "CHMSU Task Management", desc: "Scheduling, requests, and real-time notifications for a small organization's internal workflow.", stack: "Laravel · Tailwind", repo: "https://github.com/janrey070103/CHMSU_SYSTEM", images: ["images/system-images/ChmsuSystem/dashboard.png", "images/system-images/ChmsuSystem/login.png", "images/system-images/ChmsuSystem/requests.png", "images/system-images/ChmsuSystem/submit-request.png", "images/system-images/ChmsuSystem/tasks.png"] },
  { id: "9c114b", title: "Subdivision Ownership", desc: "Tracking properties, owners, and sales for a residential subdivision.", stack: "Flask · SQLAlchemy · MySQL", repo: "https://github.com/janrey070103/subdivision_ownership", images: ["images/system-images/SubdivisionSystem/admin-dashboard.png", "images/system-images/SubdivisionSystem/login.png", "images/system-images/SubdivisionSystem/property-management.png", "images/system-images/SubdivisionSystem/reports-analytics.png", "images/system-images/SubdivisionSystem/user-dashboard.png"] },
  { id: "44e0d7", title: "Condo Rental Management", desc: "Billing, payments, and geo-fenced check-ins for rental unit management.", stack: "PHP · MySQL · Tailwind", repo: "https://github.com/janrey070103/Rental_Management", images: ["images/system-images/RentalSystem/dashboard.png", "images/system-images/RentalSystem/map_and_recommendations.png", "images/system-images/RentalSystem/bookings.png", "images/system-images/RentalSystem/payments.png", "images/system-images/RentalSystem/chat_system.png"] },
  { id: "b2f91a", title: "Student Grading Management", desc: "A comprehensive system for tracking and managing student grades and academic performance.", stack: "C# · ADO.NET · WinForms", repo: "https://github.com/janrey070103/student_grading_management", images: ["images/system-images/StudentSystem/student_MS.png"] },
];

export const CERTIFICATIONS = [
  { id: "c-meta1", title: "Introduction to Front-end Development", issuer: "META", image: "images/certifications/IntroductiontoFrontendDevelopment-META.jpg", logo: "/images/certifications/logos/meta.svg", link: "https://www.coursera.org/account/accomplishments/verify/O4Q1L0RJKV6B?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c-meta2", title: "Introduction to Back-end Development", issuer: "META", image: "images/certifications/meta-introtoback-end.jpg", logo: "/images/certifications/logos/meta.svg", link: "https://www.coursera.org/account/accomplishments/verify/QRPDZGLGY42M?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c-ibm2", title: "Introduction to Software Engineering", issuer: "IBM", image: "images/certifications/ibm-introtosoftwareengineering.jpg", logo: "/images/certifications/logos/ibm.svg", link: "https://www.coursera.org/account/accomplishments/verify/NRJZNH0QWFFJ?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c-ibm1", title: "Generative AI: Prompt Engineering Basics", issuer: "IBM", image: "images/certifications/PromptEngineeringBasics-IBM.jpg", logo: "/images/certifications/logos/ibm.svg", link: "https://www.coursera.org/account/accomplishments/verify/PBSXAMI841YL?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c-google1", title: "Developing a Rest API with Go and Cloud Run", issuer: "Google Cloud", image: "images/certifications/googlecloud-developingarestapiwithgoandcloudrun.jpg", logo: "/images/certifications/logos/google-cloud.svg", link: "https://www.coursera.org/account/accomplishments/verify/YKNVZ37NTARU?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c-dell1", title: "Technical Support for Hardware", issuer: "Dell Technologies", image: "images/certifications/dell-technicalsupportforhardware.jpg", logo: "/images/certifications/logos/dell.svg", link: "https://www.coursera.org/account/accomplishments/verify/I9LBY8LLWPE8?utm_source=android&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { id: "c1", title: "OJT 486 Hours", issuer: "CHMSU", image: "images/certifications/COCOJT486Hours-CHMSU.jpe", logo: "/images/certifications/logos/chmsu_black.jpg" },
  { id: "c2", title: "Digital Arts: Creation of Vector Arts", issuer: "STI WNU", image: "images/certifications/DigitalArtsCreationofVectorArts-STIWNU.jpe", logo: "/images/certifications/logos/sti_black.jpg" },
  { id: "c3", title: "From Sketch to Screen", issuer: "STI WNU", image: "images/certifications/FromSketchtoScreen-STI.jpe", logo: "/images/certifications/logos/sti_black.jpg" },
  { id: "c4", title: "Maintaining Computer Systems and Networks", issuer: "TESDA", image: "images/certifications/MaintainingComputerSystemsandNetworks-TESDA.jpe", logo: "/images/certifications/logos/tesda_black.jpg" },
  { id: "c5", title: "Pre-Deployment Training & Workshop", issuer: "STI WNU", image: "images/certifications/Pre-DeploymentTraining&Workshop-STIWNU.jpe", logo: "/images/certifications/logos/sti_black.jpg" },
  { id: "c6", title: "Setting Up Computer Networks", issuer: "TESDA", image: "images/certifications/SettingUpComputerNetworks-TESDA.jpe", logo: "/images/certifications/logos/tesda_black.jpg" },
  { id: "c7", title: "Research Conversion", issuer: "STI WNU", image: "images/certifications/researchconversion-STIWNU.jpe", logo: "/images/certifications/logos/sti_black.jpg" },
];

export const EXPERIENCE = [
  {
    year: "2025 — Present · Negros Occidental",
    role: "Freelance Software and Web Developer — Students and Small Businesses",
    points: [
      "Deliver websites and web applications end to end for student and small-business clients, from requirements gathering through deployment and post-launch support.",
      "Build with React, Node.js, Laravel, and Go, and deploy to Vercel and Netlify from Git/GitHub repositories.",
      "Turn non-technical client requests into scoped features, then handle revisions and maintenance after launch.",
    ],
  },
  {
    year: "Sep — Nov 2026 · Negros Occidental",
    role: "Site Administrative Officer — Capangpangan Constructions",
    points: [
      "Processed payroll for site personnel, computing wages from verified attendance records.",
      "Monitored daily attendance and maintained accurate timekeeping records for site workers.",
      "Coordinated procurement of construction materials and supplies to keep site operations running.",
    ],
  },
  {
    year: "2026 · 486 hours · Negros Occidental",
    role: "IT On-the-Job Trainee — Carlos Hilado Memorial State University",
    points: [
      "Diagnosed and resolved hardware and software issues for university users to reduce downtime.",
      "Installed operating systems and provided day-to-day technical support across university workstations.",
    ],
  },
];

export const EDUCATION = [
  {
    year: "2022 — 2026",
    school: "STI West Negros University",
    degree: "Bachelor's Degree – B.S. Information Technology",
    achievements: [
      "2nd Runner-up, Rhythm Royale 2x Mustang Esports Player (Honor of Kings) – Programmer's Guild",
      "Lead Programmer (Capstone Project)"
    ]
  },
  {
    year: "2016 — 2022",
    school: "Negros Occidental High School",
    degree: "Junior/Senior High School"
  }
];

/* ---------------- AI response engine ---------------- */

export const TOPICS = [
  {
    match: ["skill", "tech", "stack", "language", "know"],
    reply: "I am currently a Golang developer! I also work across full-stack development with Laravel + PHP, the MERN stack, and Flask/Python, plus mobile with React Native and Firebase. On desktop I build with C# and .NET. I also have experience with machine learning using Python and Random Forest models, and I use Gin as my Go web framework.",
  },
  {
    match: ["project", "built", "portfolio", "work you"],
    reply: "A few recent builds: ValueAuto — an AI-powered car price prediction system using Gin and Python with a Random Forest ML model; a donor management platform for a nonprofit; a QR attendance system with JWT auth; a payment verification app on the MERN stack; and a real-time task management tool. Scroll up to the log for the full list.",
  },
  {
    match: ["experience", "background", "career", "job"],
    reply: "I've been freelancing as a full-stack developer since 2025, building sites and software for students and small businesses. I also completed a 486-hour IT on-the-job training program in hardware diagnostics and technical support.",
  },
  {
    match: ["education", "degree", "school", "study"],
    reply: "B.S. in Information Technology, 2022–2026, with coursework and a capstone project in full-stack web development.",
  },
  {
    match: ["contact", "email", "reach", "hire"],
    reply: "Use the contact block below! I highly prefer being contacted via my Gmail (gorrejanrey@gmail.com) or Phone Number. I usually reply within a day or two.",
  },
  {
    match: ["tool", "git", "database", "deploy"],
    reply: "Git and GitHub for version control, MySQL for most databases, and Vercel/Netlify for deployment. I also use LLM tooling regularly in my day-to-day workflow.",
  },
  {
    match: ["valueauto", "car price", "machine learning", "ml", "random forest", "gin"],
    reply: "ValueAuto is an AI-powered car price prediction system I built using Gin (Go) as the backend framework and Python with a Random Forest model for the ML prediction engine. It features a web-based interface for users to input vehicle details and get estimated market values.",
  },
  {
    match: ["hello", "hi", "hey"],
    reply: "Hey — I'm the assistant trained on this portfolio. Ask me about skills, projects, experience, or how to get in touch.",
  },
];

export function getReply(input) {
  const q = input.toLowerCase();
  for (const t of TOPICS) {
    if (t.match.some((k) => q.includes(k))) return t.reply;
  }
  return "Good question — try asking about my skills, projects, experience, or how to get in touch.";
}

export const QUICK_QUESTIONS = [
  "What are Jan Rey's skills?",
  "Tell me about Jan Rey's projects",
  "What's Jan Rey's experience?",
  "How can I reach Jan Rey?",
];

/* ---------------- Chat component ---------------- */