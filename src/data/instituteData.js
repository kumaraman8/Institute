/**
 * Structured mock / fallback data for EduSphere Institute of Technology.
 * Notice how everything is plain JSON (no JSX or imported icon components),
 * matching the exact shape you would receive from a real backend API.
 */

export const CATEGORIES_DATA = [
  {
    title: "College / Degree Course",
    count: "6 Courses",
    iconName: "GraduationCap",
    bg: "bg-indigo-50",
    color: "text-indigo-600",
    ring: "group-hover:ring-indigo-200",
  },
  {
    title: "Graphic Designing Course",
    count: "12 Courses",
    iconName: "Palette",
    bg: "bg-pink-50",
    color: "text-pink-600",
    ring: "group-hover:ring-pink-200",
  },
  {
    title: "Open School Admission",
    count: "2 Courses",
    iconName: "BookOpenCheck",
    bg: "bg-amber-50",
    color: "text-amber-600",
    ring: "group-hover:ring-amber-200",
  },
  {
    title: "All Programming Course",
    count: "10 Courses",
    iconName: "Code2",
    bg: "bg-sky-50",
    color: "text-[#006ea6]",
    ring: "group-hover:ring-sky-200",
  },
  {
    title: "E-Accounting Course",
    count: "7 Courses",
    iconName: "Calculator",
    bg: "bg-emerald-50",
    color: "text-emerald-600",
    ring: "group-hover:ring-emerald-200",
  },
  {
    title: "Certificate Course",
    count: "16 Courses",
    iconName: "Award",
    bg: "bg-purple-50",
    color: "text-purple-600",
    ring: "group-hover:ring-purple-200",
  },
  {
    title: "Diploma Course",
    count: "10 Courses",
    iconName: "ScrollText",
    bg: "bg-blue-50",
    color: "text-[#2f57ef]",
    ring: "group-hover:ring-blue-200",
  },
  {
    title: "Professional Course",
    count: "7 Courses",
    iconName: "Briefcase",
    bg: "bg-rose-50",
    color: "text-rose-600",
    ring: "group-hover:ring-rose-200",
  },
];

export const COURSES_DATA = [
  {
    id: "agd",
    code: "ED-AGD-101",
    title: "Advance Diploma In Graphic Designing",
    category: "Diploma Course",
    discount: "-11% Off",
    duration: "12 Months",
    rating: 5,
    reviews: 5,
    iconName: "Layers",
    gradient: "from-[#006ea6] via-[#1c85bd] to-[#2f57ef]",
    description:
      "Master Photoshop, Illustrator, CorelDRAW, UI layouts, and print branding with live agency projects.",
  },
  {
    id: "adpr",
    code: "ED-HWD-204",
    title: "Advance Diploma In Hardware & Printer Repairing",
    category: "Diploma Course",
    discount: "-11% Off",
    duration: "6 Months",
    rating: 4,
    reviews: 3,
    iconName: "Printer",
    gradient: "from-[#2f57ef] via-[#5e54d6] to-[#7366ff]",
    description:
      "Hands-on chip-level hardware diagnostics, laptop servicing, and laser/inkjet printer troubleshooting.",
  },
  {
    id: "adca",
    code: "ED-DCA-302",
    title: "Advance Diploma In Computer Application (ADCA)",
    category: "Diploma Course",
    discount: "-36% Off",
    duration: "12 Months",
    rating: 5,
    reviews: 12,
    iconName: "Monitor",
    gradient: "from-[#005885] via-[#006ea6] to-[#38bdf8]",
    description:
      "Complete 1-year career program covering MS Office, Tally Prime with GST, Web Basics, and IT Tools.",
  },
  {
    id: "fullstack",
    code: "ED-WEB-405",
    title: "Full Stack Web Development (MERN)",
    category: "All Programming Course",
    discount: "-25% Off",
    duration: "6 Months",
    rating: 5,
    reviews: 19,
    iconName: "Code",
    gradient: "from-[#1e3a8a] via-[#2f57ef] to-[#6366f1]",
    description:
      "Build real-world web apps with HTML5, Tailwind CSS, JavaScript, React, Node.js, and MongoDB.",
  },
  {
    id: "tally",
    code: "ED-ACC-501",
    title: "E-Accounting & Tally Prime with GST",
    category: "E-Accounting Course",
    discount: "-20% Off",
    duration: "4 Months",
    rating: 5,
    reviews: 9,
    iconName: "Calculator",
    gradient: "from-[#047857] via-[#006ea6] to-[#0284c7]",
    description:
      "Practical accounting workflows, GST return filing, TDS, payroll management, and business invoicing.",
  },
  {
    id: "dm",
    code: "ED-DGM-608",
    title: "Digital Marketing & Video Editing Pro",
    category: "Professional Course",
    discount: "-30% Off",
    duration: "6 Months",
    rating: 5,
    reviews: 14,
    iconName: "Video",
    gradient: "from-[#7c3aed] via-[#a855f7] to-[#ec4899]",
    description:
      "SEO, Meta & Google Ads, eCommerce growth, Premiere Pro, and After Effects practical training.",
  },
];

export const ACHIEVEMENTS_DATA = [
  {
    target: 150,
    suffix: "+",
    label: "Placement Partners",
    iconName: "Building2",
    iconBg: "bg-sky-50 text-[#006ea6]",
    staggered: false,
  },
  {
    target: 8,
    suffix: "+",
    label: "Years of Excellence",
    iconName: "Trophy",
    iconBg: "bg-amber-50 text-amber-600",
    staggered: true,
  },
  {
    target: 100,
    suffix: "+",
    label: "Courses Offered",
    iconName: "Laptop",
    iconBg: "bg-indigo-50 text-[#2f57ef]",
    staggered: false,
  },
  {
    target: 10000,
    suffix: "+",
    label: "Students Trained",
    iconName: "GraduationCap",
    iconBg: "bg-pink-50 text-pink-600",
    staggered: true,
  },
];

export const TESTIMONIALS_DATA = [
  {
    name: "Rohit Sharma",
    role: "Student",
    initials: "RS",
    avatarBg: "from-[#006ea6] to-[#2f57ef]",
    text: "EduSphere Institute of Technology completely transformed my confidence with computers. The trainers explain every concept with live lab exercises, and the ADCA & Tally Prime projects helped me secure an accounting executive role right after completion.",
  },
  {
    name: "Jyoti Verma",
    role: "Student",
    initials: "JV",
    avatarBg: "from-[#ec4899] to-[#8b5cf6]",
    text: "यहाँ के सभी शिक्षक बहुत सहयोगी हैं। प्रैक्टिकल लैब में हर छात्र को अलग सिस्टम मिलता है जिससे काम सीखना बहुत आसान हो जाता है। ग्राफिक डिजाइनिंग सीखकर आज मैं फ्रीलांस प्रोजेक्ट्स कर रही हूँ।",
  },
  {
    name: "Alisha Khan",
    role: "Student",
    initials: "AK",
    avatarBg: "from-[#2f57ef] to-[#38bdf8]",
    text: "Joining the Full Stack Web Development course at EduSphere was the best decision of my academic journey. From HTML & Tailwind to React projects, every class felt practical and career-oriented.",
  },
  {
    name: "Prachi Gupta",
    role: "Student",
    initials: "PG",
    avatarBg: "from-[#7c3aed] to-[#ec4899]",
    text: "The supportive learning environment, regular assessments, and interview preparation sessions set EduSphere apart. Even beginners with zero prior computer background quickly become comfortable building real work.",
  },
  {
    name: "Ragini Tiwari",
    role: "Student",
    initials: "RT",
    avatarBg: "from-[#059669] to-[#006ea6]",
    text: "मैंने यहाँ से E-Accounting और GST का कोर्स किया। प्रैक्टिकल रिटर्न फाइलिंग और इनवॉइसिंग की प्रैक्टिस की वजह से मुझे ऑफिस में काम करने में बिल्कुल दिक्कत नहीं हुई।",
  },
  {
    name: "Pooja Chauhan",
    role: "Student",
    initials: "PC",
    avatarBg: "from-[#f59e0b] to-[#ef4444]",
    text: "Small batch sizes ensure personal attention for every student. Whenever I got stuck during practical assignments, the faculty patiently walked me through the solution step by step.",
  },
  {
    name: "Sachin Kumar",
    role: "Student",
    initials: "SK",
    avatarBg: "from-[#006ea6] to-[#0d9488]",
    text: "एडुस्फीयर इंस्टीट्यूट में सिर्फ किताबें नहीं पढ़ाई जातीं बल्कि असली काम करना सिखाया जाता है। सर्टिफिकेट और प्लेसमेंट सपोर्ट दोनों बहुत बढ़िया हैं।",
  },
];

export const PARTNERS_DATA = [
  { name: "ISO 9001:2015 Certified", iconName: "ShieldCheck" },
  { name: "Skill India Aligned", iconName: "Award" },
  { name: "TechCore Labs", iconName: "Cpu" },
  { name: "Global Digital Academy", iconName: "Globe" },
  { name: "CareerBridge Partners", iconName: "Briefcase" },
  { name: "DesignCraft Studio", iconName: "Layers" },
  { name: "FinBooks GST Council", iconName: "Landmark" },
  { name: "EduSphere Placement Cell", iconName: "Sparkles" },
];

export const EVENTS_DATA = [
  {
    id: "cert-dist",
    title: "Certificate Distribution Ceremony",
    date: "16 Mar",
    year: "2026",
    location: "EduSphere Main Campus",
    time: "10:00 am - 04:00 pm",
    image: "/images/hero/image_693ac564b53f7.png",
    tag: "Annual Ceremony",
  },
  {
    id: "skill-dev",
    title: "Skill Development & Career Workshop",
    date: "15 May",
    year: "2026",
    location: "Seminar Hall, EduSphere",
    time: "11:00 am - 02:00 pm",
    image: "/images/hero/image_69461fecb4485.png",
    tag: "Live Hands-On",
  },
  {
    id: "tech-expo",
    title: "Web & Design Project Expo 2026",
    date: "21 Jun",
    year: "2026",
    location: "Innovation Lab, EduSphere",
    time: "09:30 am - 03:30 pm",
    image: "/images/hero/image_693f9234e2feb.png",
    tag: "Student Showcase",
  },
  {
    id: "placement-drive",
    title: "Campus Placement & Interview Drive",
    date: "10 Jul",
    year: "2026",
    location: "EduSphere Placement Cell",
    time: "10:00 am - 05:00 pm",
    image: "/images/hero/image_693c16e8edc0f.png",
    tag: "Career Drive",
  },
];

export const STAFF_DATA = [
  {
    id: "radha",
    name: "Radha Sharma",
    role: "Center Manager / Senior Trainer",
    initials: "RS",
    gradient: "from-[#006ea6] to-[#2f57ef]",
    bio: "Guides student counseling, academic planning, and computer application batches with 8+ years of hands-on teaching experience.",
    phone: "+91 98110 00101",
    email: "admissions@edusphere.edu.in",
    specialty: "ADCA, Office Automation & Mentoring",
  },
  {
    id: "riya",
    name: "Riya Verma",
    role: "Front Desk / Academic Coordinator",
    initials: "RV",
    gradient: "from-[#ec4899] to-[#8b5cf6]",
    bio: "Coordinates batch schedules, student onboarding, exam registrations, and parent communication with a student-first approach.",
    phone: "+91 98110 00102",
    email: "support@edusphere.edu.in",
    specialty: "Student Onboarding & Counseling",
  },
  {
    id: "manshi",
    name: "Manshi Gupta",
    role: "Graphic Design & UI Instructor",
    initials: "MG",
    gradient: "from-[#7c3aed] to-[#ec4899]",
    bio: "Leads practical design studios covering Photoshop, Illustrator, CorelDRAW, branding systems, and social media creatives.",
    phone: "+91 98110 00103",
    email: "design@edusphere.edu.in",
    specialty: "Graphic Design & Video Editing",
  },
  {
    id: "ragini",
    name: "Ragini Tiwari",
    role: "E-Accounting & Tally Trainer",
    initials: "RT",
    gradient: "from-[#059669] to-[#006ea6]",
    bio: "Specializes in Tally Prime, GST compliance, TDS filing, and corporate financial accounting workflows for job readiness.",
    phone: "+91 98110 00104",
    email: "accounts@edusphere.edu.in",
    specialty: "Tally Prime, GST & Payroll",
  },
  {
    id: "arshad",
    name: "Arshad Khan",
    role: "Full Stack Programming Lead",
    initials: "AK",
    gradient: "from-[#1e3a8a] to-[#2f57ef]",
    bio: "Mentors students in C, C++, Python, JavaScript, React, and real-world software engineering projects for tech placements.",
    phone: "+91 98110 00105",
    email: "tech@edusphere.edu.in",
    specialty: "MERN Stack & Python Development",
  },
  {
    id: "kamal",
    name: "Kamal Kumar Sahu",
    role: "Hardware & Networking Specialist",
    initials: "KS",
    gradient: "from-[#0284c7] to-[#0f766e]",
    bio: "Trains learners on computer hardware assembly, printer diagnostics, chip-level troubleshooting, and networking setups.",
    phone: "+91 98110 00106",
    email: "hardware@edusphere.edu.in",
    specialty: "Hardware, Networking & Diagnostics",
  },
];

export const POSTS_DATA = [
  {
    id: "future-skills",
    featured: true,
    title: "Future-Ready Computer Skills Every Student Must Learn",
    excerpt:
      "Discover how combining office automation, cloud tools, coding fundamentals, and practical project experience builds a strong career foundation.",
    content:
      "In today's digital workplace, employers look beyond theoretical degrees. Students who practice real spreadsheets, presentation systems, accounting software, design tools, and web fundamentals step into interviews with demonstrable confidence. At EduSphere Institute of Technology, every module is paired with hands-on lab assignments.",
    date: "Dec 2026",
    category: "Career Skills",
    iconName: "Cpu",
    image: "/images/hero/image_693ac56c387f3.png",
  },
  {
    id: "in-demand",
    featured: false,
    title: "Most In-Demand Computer Courses in 2026",
    excerpt:
      "From Full Stack Web Development and E-Accounting with GST to Graphic Design—explore tracks with strong hiring demand.",
    content:
      "Practical diplomas like ADCA, MERN Web Development, Tally Prime with GST, and Digital Marketing continue to top local and remote hiring charts because businesses need job-ready execution from day one.",
    date: "Nov 2026",
    category: "Course Guide",
    iconName: "BookOpen",
    image: "/images/hero/image_693c16e8edc0f.png",
  },
  {
    id: "upgrade-skills",
    featured: false,
    title: "Upgrade Your Skills with Professional Computer Training",
    excerpt:
      "How structured mentorship and live practical labs accelerate career growth for students and working professionals.",
    content:
      "Structured lab practice, personal trainer feedback, and portfolio projects help learners turn basic computer familiarity into verified professional competence.",
    date: "Oct 2026",
    category: "Professional Growth",
    iconName: "Briefcase",
    image: "/images/hero/image_69461fecb4485.png",
  },
];

export const FAQ_DATA = [
  {
    q: "Do you provide certificates recognized by companies?",
    a: "Yes. Upon successful completion of your course and assessment at EduSphere Institute of Technology, you receive an ISO 9001:2015 certified verifiable certificate recognized for private and skill-based roles.",
  },
  {
    q: "Do you offer demo classes before admission?",
    a: "Yes! Prospective students can attend free demo sessions to experience our lab facilities, teaching methodology, and course structure before enrolling.",
  },
  {
    q: "Are the classes practical or only theory?",
    a: "Our training focuses heavily on practical lab execution—every student works on dedicated systems with live projects, assignments, and real software tools.",
  },
  {
    q: "What are the batch timings available?",
    a: "We offer flexible morning, afternoon, and evening batches as well as weekend tracks for college students and working professionals.",
  },
  {
    q: "Can beginners with no computer background join?",
    a: "Absolutely. Our courses start from foundational concepts and progress step-by-step to advanced professional tools with personal mentor guidance.",
  },
  {
    q: "Do you provide placement or interview assistance?",
    a: "Yes, we support students with resume building, portfolio preparation, mock interviews, and referrals through our placement partners.",
  },
  {
    q: "Is installment fee payment available?",
    a: "Yes, flexible monthly installment options are available for diploma and long-duration professional programs.",
  },
  {
    q: "Can students verify their certificates online?",
    a: "Yes, every issued certificate carries a unique verification code so employers and institutions can validate student credentials.",
  },
  {
    q: "How do I enroll in a course at EduSphere?",
    a: "Click the Enroll Now button in the header, choose your preferred course, or visit our campus for free academic counseling.",
  },
];

// Demo certificate registry used by the /verification page
export const SAMPLE_CERTIFICATES = [
  {
    code: "EDS-2026-1001",
    studentName: "Rohit Sharma",
    course: "Advance Diploma In Computer Application (ADCA)",
    issueDate: "16 Mar 2026",
    grade: "A+",
    status: "Verified",
  },
  {
    code: "EDS-2026-1002",
    studentName: "Alisha Khan",
    course: "Full Stack Web Development (MERN)",
    issueDate: "15 May 2026",
    grade: "A+",
    status: "Verified",
  },
  {
    code: "EDS-2026-1003",
    studentName: "Ragini Tiwari",
    course: "E-Accounting & Tally Prime with GST",
    issueDate: "21 Jun 2026",
    grade: "A",
    status: "Verified",
  },
];

export const INITIAL_INSTITUTE_DATA = {
  categories: CATEGORIES_DATA,
  courses: COURSES_DATA,
  achievements: ACHIEVEMENTS_DATA,
  testimonials: TESTIMONIALS_DATA,
  partners: PARTNERS_DATA,
  events: EVENTS_DATA,
  staff: STAFF_DATA,
  posts: POSTS_DATA,
  faqs: FAQ_DATA,
};
