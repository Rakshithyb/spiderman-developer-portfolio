export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  description: string;
  tags: string[];
  techStackLabel: string;
  githubUrl: string;
  liveUrl?: string;
  gradientBg: string;
  badge?: string;
  caseStudyAvailable?: boolean;
  caseStudyUrl?: string;
  accentColor?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: string;
  credentialId?: string;
  tags: string[];
  techStackLabel: string;
  verificationUrl: string;
  gradientBg: string;
}

export interface TechStackCategory {
  id: string;
  category: string;
  title: string;
  description: string;
  skills: { name: string; level: string }[];
  techStackLabel: string;
  gradientBg: string;
  githubUrl: string;
}

export interface TechIconItem {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  glowColor: string;
  iconType: string;
}

// REAL PROJECTS FROM RAKSHITH YB'S RESUME
export const SHOWCASE_PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "AUTHPRIVACYCHAIN",
    subtitle: "Secure Data & Cryptographic Access System",
    slug: "authprivacychain",
    category: "CRYPTOGRAPHY / SECURITY",
    description:
      "Data protection platform leveraging AES/RSA encryption, master-key management, and recovery logic for sensitive credentials.",
    tags: ["Cryptography", "Encryption", "Python", "Flask", "React", "Master-Key"],
    techStackLabel: "CRYPTOGRAPHY + REACT + FLASK",
    githubUrl: "https://github.com/Rakshithyb/AuthPrivacyChain",
    liveUrl: "#",
    gradientBg: "from-red-950/60 via-neutral-900/90 to-black",
    badge: "SECURITY",
    caseStudyAvailable: false,
    caseStudyUrl: "/projects/authprivacychain",
    accentColor: "#FF3B30",
  },
  {
    number: "02",
    title: "DISASTERLENS AI",
    subtitle: "AI-Based Natural Disaster Prediction",
    slug: "disasterlens",
    category: "AI / MACHINE LEARNING",
    description:
      "Machine learning intelligence platform using scikit-learn & SHAP, deployed via Flask REST API with live Weather & News API integrations.",
    tags: ["Python", "scikit-learn", "SHAP", "Flask", "SQLite", "REST API"],
    techStackLabel: "PYTHON + SCIKIT-LEARN + FLASK",
    githubUrl: "https://github.com/Rakshithyb/DisasterLens",
    liveUrl: "#",
    gradientBg: "from-neutral-900/90 via-red-950/40 to-black",
    badge: "AI / ML",
    caseStudyAvailable: false,
    caseStudyUrl: "/projects/disasterlens",
    accentColor: "#FF3B30",
  },
  {
    number: "03",
    title: "SMART STUDENT ASSISTANT",
    subtitle: "AI Learning Platform",
    slug: "smart-student-assistant",
    category: "AI / FULL-STACK",
    description:
      "Intelligent educational assistant platform automating student learning workflows, query resolution, and personalized study paths via REST APIs.",
    tags: ["Python", "Flask", "MongoDB", "REST APIs", "AI Learning"],
    techStackLabel: "FLASK + MONGODB + PYTHON",
    githubUrl: "https://github.com/Rakshithyb",
    liveUrl: "#",
    gradientBg: "from-neutral-950 via-neutral-900 to-red-950/50",
    badge: "AI PLATFORM",
    caseStudyAvailable: false,
    caseStudyUrl: "#",
    accentColor: "#FF3B30",
  },
  {
    number: "04",
    title: "CUSTOM ONLINE JUDGE",
    subtitle: "Sandboxed Code Execution Platform",
    slug: "custom-online-judge",
    category: "SYSTEMS / DEVOPS",
    description:
      "Automated code evaluation platform for competitive programming featuring isolated sandboxed execution, test-case evaluation, and real-time stats.",
    tags: ["Python", "Flask", "MongoDB", "REST APIs", "Docker", "Linux"],
    techStackLabel: "FLASK + MONGODB + DOCKER",
    githubUrl: "https://github.com/Rakshithyb",
    liveUrl: "#",
    gradientBg: "from-red-950/50 via-neutral-900 to-black",
    badge: "SYSTEMS",
    caseStudyAvailable: false,
    caseStudyUrl: "#",
    accentColor: "#FF3B30",
  },
];

export const FEATURED_PROJECTS = SHOWCASE_PROJECTS;

// 11 Real Certificates from 04_ASSETS/certifications
export const SHOWCASE_CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-cyberops",
    title: "CISCO CYBEROPS ASSOCIATE",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "CYBERSECURITY & THREAT OPS",
    tags: ["CyberOps", "Threat Analysis", "Incident Response", "Security Monitoring"],
    techStackLabel: "CYBER OPS + THREAT ANALYSIS",
    verificationUrl: "/certificates/CyberOps_Associate_certificate.pdf",
    gradientBg: "from-red-950/60 via-neutral-900 to-black",
  },
  {
    id: "cert-ccna-ensa",
    title: "CCNA: ENTERPRISE NETWORKING, SECURITY & AUTOMATION",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "ENTERPRISE NETWORKING & SECURITY",
    tags: ["Enterprise Security", "Network Automation", "VPNs", "WAN Technologies"],
    techStackLabel: "CCNA + ENTERPRISE SECURITY",
    verificationUrl: "/certificates/CCNA-_Enterprise_Networking-_Security-_and_Automation_certificate_.pdf",
    gradientBg: "from-neutral-900 via-red-950/50 to-black",
  },
  {
    id: "cert-jr-cyber-analyst",
    title: "JUNIOR CYBERSECURITY ANALYST CAREER PATH",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "CYBERSECURITY CAREER PATH",
    tags: ["Security Analysis", "Vulnerability Management", "Network Defense", "SIEM"],
    techStackLabel: "CYBERSECURITY ANALYST",
    verificationUrl: "/certificates/Junior_Cybersecurity_Analyst_Career_Path_certificate.pdf",
    gradientBg: "from-red-950/50 via-neutral-950 to-black",
  },
  {
    id: "cert-python-2",
    title: "PYTHON ESSENTIALS 2",
    issuer: "Python Institute & Cisco",
    issueDate: "2026",
    category: "ADVANCED PROGRAMMING",
    tags: ["Object-Oriented Python", "Modules & Packages", "String Processing", "Exceptions"],
    techStackLabel: "PYTHON 2 + OOP + MODULES",
    verificationUrl: "/certificates/Python_Essentials_2_certificate.pdf",
    gradientBg: "from-amber-950/40 via-neutral-900 to-black",
  },
  {
    id: "cert-python-1",
    title: "PYTHON ESSENTIALS 1",
    issuer: "Python Institute & Cisco",
    issueDate: "2026",
    category: "PROGRAMMING FUNDAMENTALS",
    tags: ["Python Syntax", "Control Flow", "Data Structures", "Functions"],
    techStackLabel: "PYTHON 1 + CORE LOGIC",
    verificationUrl: "/certificates/Python_Essentials_1_.pdf",
    gradientBg: "from-yellow-950/30 via-neutral-900 to-black",
  },
  {
    id: "cert-apply-ai",
    title: "APPLY AI: ANALYZE CUSTOMER DATA",
    issuer: "Cisco AI Academy",
    issueDate: "2026",
    category: "ARTIFICIAL INTELLIGENCE & DATA",
    tags: ["AI Analytics", "Customer Data", "Predictive Modeling", "Machine Learning"],
    techStackLabel: "AI ANALYTICS + DATA SCIENCE",
    verificationUrl: "/certificates/Apply_AI-_Analyze_Customer_.pdf",
    gradientBg: "from-blue-950/50 via-neutral-900 to-black",
  },
  {
    id: "cert-ccna-srwe",
    title: "CCNA: SWITCHING, ROUTING & WIRELESS ESSENTIALS",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "ROUTING & SWITCHING",
    tags: ["VLANs", "STP", "EtherChannel", "Wireless LANs", "Routing Protocols"],
    techStackLabel: "CCNA + ROUTING & SWITCHING",
    verificationUrl: "/certificates/CCNA-_Switching-_Routing-_and_Wireless_Essentials_certificate_.pdf",
    gradientBg: "from-neutral-950 via-red-950/40 to-black",
  },
  {
    id: "cert-ccna-itn",
    title: "CCNA: INTRODUCTION TO NETWORKS",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "COMPUTER NETWORKING",
    tags: ["OSI Model", "TCP/IP", "IPv4/IPv6 Addressing", "Ethernet"],
    techStackLabel: "CCNA + NETWORK ARCHITECTURE",
    verificationUrl: "/certificates/CCNA-_Introduction_to_Networks_certificate.pdf",
    gradientBg: "from-red-950/40 via-neutral-900 to-black",
  },
  {
    id: "cert-data-science",
    title: "INTRODUCTION TO DATA SCIENCE",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "DATA SCIENCE & ANALYTICS",
    tags: ["Data Analytics", "Python Data Science", "Visualization", "Data Pipeline"],
    techStackLabel: "DATA SCIENCE + PYTHON",
    verificationUrl: "/certificates/Introduction_to_Data_Science_certificate_.pdf",
    gradientBg: "from-emerald-950/40 via-neutral-900 to-black",
  },
  {
    id: "cert-packet-tracer-2",
    title: "EXPLORING NETWORKING WITH CISCO PACKET TRACER",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "NETWORK SIMULATION & LABS",
    tags: ["Packet Tracer", "Topology Design", "Network Simulation", "Troubleshooting"],
    techStackLabel: "PACKET TRACER + NETWORKING",
    verificationUrl: "/certificates/Exploring_Networking_with_Cisco_Packet_Tracer_certificate_.pdf",
    gradientBg: "from-cyan-950/40 via-neutral-900 to-black",
  },
  {
    id: "cert-packet-tracer-1",
    title: "GETTING STARTED WITH CISCO PACKET TRACER",
    issuer: "Cisco Networking Academy",
    issueDate: "2026",
    category: "NETWORK FUNDAMENTALS",
    tags: ["Cisco Simulation", "Network Basics", "Device Configuration", "CLI"],
    techStackLabel: "PACKET TRACER + SIMULATION",
    verificationUrl: "/certificates/Getting_Started_with_Cisco_Packet_Tracer_certificate_.pdf",
    gradientBg: "from-neutral-900 via-neutral-950 to-red-950/30",
  },
];

export const SHOWCASE_TECHSTACK: TechStackCategory[] = [
  {
    id: "stack-1",
    category: "FRONTEND CORE",
    title: "Modern UI & Interactive Web",
    description:
      "Crafting performant web interfaces, responsive layouts, high-DPI canvas animations, and reactive state management.",
    skills: [
      { name: "Python & C++", level: "Expert" },
      { name: "JavaScript & React", level: "Expert" },
      { name: "HTML5 & CSS3", level: "Expert" },
      { name: "REST API Integration", level: "Advanced" },
    ],
    techStackLabel: "PYTHON + JAVASCRIPT + REACT",
    gradientBg: "from-red-950/40 via-neutral-900 to-black",
    githubUrl: "https://github.com/Rakshithyb",
  },
  {
    id: "stack-2",
    category: "BACKEND & CYBERSECURITY",
    title: "Flask, SQL & Network Security",
    description:
      "Engineering REST APIs, database schemas, cryptographic key recovery, and hands-on penetration testing / vulnerability assessment.",
    skills: [
      { name: "Flask & REST APIs", level: "Advanced" },
      { name: "MongoDB & SQL", level: "Advanced" },
      { name: "OWASP Top 10 & Crypto", level: "Advanced" },
      { name: "Cisco Enterprise Security", level: "Advanced" },
    ],
    techStackLabel: "FLASK + SQL + CYBERSECURITY",
    gradientBg: "from-neutral-900 via-neutral-950 to-red-950/40",
    githubUrl: "https://github.com/Rakshithyb",
  },
  {
    id: "stack-3",
    category: "AI / ML & SYSTEM TOOLS",
    title: "scikit-learn, Linux & Git",
    description:
      "Training predictive machine learning models with scikit-learn & SHAP, managing Kali Linux / Packet Tracer labs, and Git version control.",
    skills: [
      { name: "scikit-learn & SHAP", level: "Advanced" },
      { name: "NumPy & Pandas", level: "Advanced" },
      { name: "Kali Linux & Metasploit", level: "Advanced" },
      { name: "Git & Cisco Packet Tracer", level: "Expert" },
    ],
    techStackLabel: "PYTHON + SCIKIT-LEARN + LINUX",
    gradientBg: "from-red-950/30 via-neutral-900 to-black",
    githubUrl: "https://github.com/Rakshithyb",
  },
];

export const DAILY_TECH_STACK: TechIconItem[] = [
  { id: "python", name: "PYTHON", shortLabel: "PY", color: "#3776AB", glowColor: "rgba(55, 118, 171, 0.7)", iconType: "python" },
  { id: "javascript", name: "JAVASCRIPT", shortLabel: "JS", color: "#F7DF1E", glowColor: "rgba(247, 223, 30, 0.7)", iconType: "javascript" },
  { id: "react", name: "REACT", shortLabel: "REACT", color: "#61DAFB", glowColor: "rgba(97, 218, 251, 0.7)", iconType: "react" },
  { id: "html5", name: "HTML5", shortLabel: "HTML5", color: "#E34F26", glowColor: "rgba(227, 79, 38, 0.7)", iconType: "html5" },
  { id: "css3", name: "CSS3", shortLabel: "CSS3", color: "#1572B6", glowColor: "rgba(21, 114, 182, 0.7)", iconType: "css3" },
  { id: "nextjs", name: "NEXT.JS", shortLabel: "NEXT", color: "#FFFFFF", glowColor: "rgba(255, 255, 255, 0.7)", iconType: "nextjs" },
  { id: "nodejs", name: "NODE.JS", shortLabel: "NODE", color: "#339933", glowColor: "rgba(51, 153, 51, 0.7)", iconType: "nodejs" },
  { id: "tailwind", name: "TAILWIND", shortLabel: "TW", color: "#06B6D4", glowColor: "rgba(6, 182, 212, 0.7)", iconType: "tailwind" },
  { id: "firebase", name: "FIREBASE", shortLabel: "FB", color: "#FFCA28", glowColor: "rgba(255, 202, 40, 0.7)", iconType: "firebase" },
  { id: "git", name: "GIT", shortLabel: "GIT", color: "#F05032", glowColor: "rgba(240, 80, 50, 0.7)", iconType: "git" },
  { id: "github", name: "GITHUB", shortLabel: "GH", color: "#FFFFFF", glowColor: "rgba(255, 255, 255, 0.7)", iconType: "github" },
  { id: "vercel", name: "VERCEL", shortLabel: "VERCEL", color: "#FFFFFF", glowColor: "rgba(255, 255, 255, 0.7)", iconType: "vercel" },
  { id: "netlify", name: "NETLIFY", shortLabel: "NT", color: "#00C7B7", glowColor: "rgba(0, 199, 183, 0.7)", iconType: "netlify" },
  { id: "terminal", name: "TERMINAL", shortLabel: "TERM", color: "#4AF626", glowColor: "rgba(74, 246, 38, 0.7)", iconType: "terminal" },
  { id: "typescript", name: "TYPESCRIPT", shortLabel: "TS", color: "#3178C6", glowColor: "rgba(49, 120, 198, 0.7)", iconType: "typescript" },
];
