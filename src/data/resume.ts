export type WorkItem = {
    company: string;
    href?: string;
    badges: string[];
    badgeVariant?: "ongoing" | "default";
    location: string;
    title: string;
    start: string;
    end: string;
    description: string;
    highlights?: string[];
    topics?: string[];
    technologies?: string[];
    logoMonogram?: string;
    logoUrl?: string;
    logoImageClassName?: string;
};

export type EducationItem = {
    school: string;
    href?: string;
    degree: string;
    logoUrl?: string;
    logoImageClassName?: string;
    start: string;
    end: string;
    location?: string;
    grade?: string;
    coursework?: string[];
    logoMonogram?: string;
};

export type SkillItem = {
    name: string;
    icon?: string;
    invertInDark?: boolean;
};

export type ProjectLink = {
    type: "Website" | "Source";
    href: string;
};

export type ProjectItem = {
    title: string;
    slug: string;
    dates: string;
    category: "Mobile" | "Backend" | "AI" | "Open Source";
    tagline: string;
    description: string;
    technologies: string[];
    links: ProjectLink[];
    image?: string;
    imageAlt?: string;
};

export type AchievementItem = {
    title: string;
    subtitle?: string;
    badge: string;
    date: string;
    location: string;
    description: string;
    technologies?: string[];
    href?: string;
};

export type CertificationItem = {
    title: string;
    issuer: string;
    date: string;
};

export const DATA = {
    name: "Udhay Adithya",
    firstName: "Udhay",
    initials: "UA",
    handle: "Udhay-Adithya",
    githubUsername: "Udhay-Adithya",
    url: "https://udhay-adithya.me",
    location: "Amaravati, Andhra Pradesh, India",
    email: "udhayxd@gmail.com",
    // Replace public/avatar.png with your own picture.
    avatarUrl: "/avatar.png",
    resumeUrl:
        "https://github.com/Udhay-Adithya/Udhay-Adithya/releases/latest/download/Adithya.Resume.pdf",
    about: "I'm a Flutter developer and open-source contributor who loves building mobile apps, backend systems and developer tools that solve real problems. I'm currently studying Computer Science at VIT-AP and contributing to open source.",
    heroBio: {
        prefix: "Flutter developer and open-source contributor building",
        highlights: ["mobile apps", "backend systems", "developer tooling"],
        suffix: "Currently studying Computer Science at VIT-AP.",
    },
    social: {
        github: {
            name: "GitHub",
            url: "https://github.com/Udhay-Adithya",
        },
        linkedin: {
            name: "LinkedIn",
            url: "https://linkedin.com/in/udhay-adithya",
        },
        x: {
            name: "X",
            url: "https://x.com/UdhayFtw",
        },
        email: {
            name: "Send Email",
            url: "mailto:udhayxd@gmail.com",
        },
    },
    work: [
        {
            company: "Google Summer of Code 2025",
            badges: ["Open Source"],
            location: "Remote",
            title: "Open-Source Contributor · API Dash",
            start: "May 2025",
            end: "Oct 2025",
            logoMonogram: "GS",
            description:
                "Developed DashBot, a modular AI assistant for API developers covering debugging, documentation, test generation and integration through natural-language instructions.",
            highlights: [
                "Implemented authentication support for Basic Auth, Bearer, JWT, API Key, Digest Auth, OAuth 1.0 and OAuth 2.0.",
                "Added pre-request and post-response scripting for dynamic tokens, timestamps and value chaining in a secure JavaScript sandbox.",
                "Built DashBot workflows covering debugging, documentation and API test generation.",
            ],
            topics: ["AI assistant", "API tooling", "Authentication", "Developer experience"],
            technologies: ["Dart", "Flutter", "OAuth 2.0", "JavaScript"],
        },
        {
            company: "Indominous Labs",
            badges: [],
            location: "Remote",
            title: "Junior Flutter Developer",
            start: "Jan 2025",
            end: "May 2025",
            logoMonogram: "IL",
            description:
                "Developed a construction site management mobile application that streamlined operations for organization owners through centralized control of multiple sites.",
            highlights: [
                "Built core features for attendance tracking, expense management and inventory control.",
                "Collaborated with cross-functional teams on feature design and implementation.",
                "Owned the development lifecycle from requirement gathering to deployment and code review.",
                "Reduced manual workload by 45% through process automation and improved resource allocation accuracy by 30%.",
            ],
            topics: ["Mobile apps", "Field operations", "Process automation"],
            technologies: ["Dart", "Flutter", "REST API"],
        },
        {
            company: "Digital Fortress Pvt. Ltd.",
            badges: [],
            location: "Amaravati, Andhra Pradesh",
            title: "Flutter Developer Intern",
            start: "Sep 2024",
            end: "May 2025",
            logoMonogram: "DF",
            description:
                "Developed MAuth-Ng, a password-free authenticator app using Flutter, reducing authentication time by 40% compared with traditional password-based systems.",
            highlights: [
                "Implemented multifactor authentication with facial recognition, TPM-based device verification, FIDO-compliant physical keys and optional TOTP.",
                "Designed user privacy controls for data management and built enterprise-ready security architecture.",
                "Enabled seamless integration with organizational security policies and campus-wide deployment at VIT-AP through IIEC.",
            ],
            topics: ["Security", "Authentication", "Privacy", "Enterprise mobile"],
            technologies: ["Dart", "Flutter", "REST API", "Authentication"],
        },
    ] as WorkItem[],
    education: [
        {
            school: "Vellore Institute of Technology – Andhra Pradesh (VIT-AP)",
            href: "https://vitap.ac.in/",
            degree: "B.Tech, Computer Science and Engineering",
            location: "Amaravati, Andhra Pradesh",
            start: "Sep 2023",
            end: "Jun 2027",
            grade: "CGPA: 8.32/10",
            coursework: [
                "Data Structures & Algorithms",
                "DBMS",
                "Operating Systems",
                "Computer Networks",
                "Machine Learning",
            ],
            logoMonogram: "VIT",
        },
    ] as EducationItem[],
    skills: [
        { name: "Flutter", icon: "flutter" },
        { name: "Dart", icon: "dart" },
        { name: "Python", icon: "python" },
        { name: "Kotlin", icon: "kotlin" },
        { name: "Java", icon: "java" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "Pydantic" },
        { name: "REST APIs" },
        { name: "Riverpod" },
        { name: "MVVM" },
        { name: "Jetpack Compose", icon: "android" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Firebase", icon: "firebase" },
        { name: "ObjectBox" },
        { name: "Docker", icon: "docker" },
        { name: "Google Cloud", icon: "googlecloud" },
        { name: "Rust", icon: "rust" },
        { name: "FFI" },
        { name: "MCP" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github", invertInDark: true },
    ] as SkillItem[],
    projects: [
        {
            title: "VIT-AP Student App",
            slug: "vitap-student-app",
            dates: "2023 – Present",
            category: "Mobile",
            tagline:
                "Open-source, offline-first student app used by 20,000+ students",
            description:
                "Built and maintain an open-source, offline-first student app used by 20,000+ users, including 13,000+ daily active users, for attendance, timetables, grades, exams and academic notifications. Integrated a Rust client for VTOP data retrieval and persisted records on-device with ObjectBox.",
            technologies: [
                "Flutter",
                "Dart",
                "Riverpod",
                "Rust",
                "FFI",
                "ObjectBox",
                "MVVM",
            ],
            links: [
                { type: "Website", href: "/projects/vitap-student-app" },
                {
                    type: "Source",
                    href: "https://github.com/VITAP-Student-Project/vitap_student_app",
                },
            ],
            image: "/images/projects/preview.png",
            imageAlt: "VIT-AP Student App preview",
        },
        {
            title: "VIT-AP VTOP API",
            slug: "vitap-vtop-api",
            dates: "2024 – Present",
            category: "Backend",
            tagline:
                "FastAPI service that normalizes VTOP data, with an MCP server for AI tools",
            description:
                "Built and deployed an API that extracts and normalizes VTOP data despite inconsistent upstream HTML and response structures. Added an MCP server so AI assistants and agent tools can access college data through the API and created a reusable Python client for sessions, authentication and parsing.",
            technologies: [
                "Python",
                "FastAPI",
                "Pydantic",
                "BeautifulSoup",
                "MCP",
                "Docker",
                "Google Cloud",
            ],
            links: [
                { type: "Website", href: "/projects/vitap-vtop-api" },
                {
                    type: "Source",
                    href: "https://github.com/Udhay-Adithya/vit_ap_vtop_api",
                },
            ],
        },
        {
            title: "ChefAI",
            slug: "chefai",
            dates: "2025 – Present",
            category: "AI",
            tagline:
                "Constraint-aware recipe search with hybrid retrieval and reranking",
            description:
                "Built a constraint-aware recipe search backend using 3-branch Reciprocal Rank Fusion, branch-level filtering and default-deny allergen and dietary safety checks. Fine-tuned a 150M-parameter ModernBERT cross-encoder on 260K synthetic pantry-feasibility pairs via Modal and published ONNX weights to Hugging Face.",
            technologies: [
                "FastAPI",
                "Qdrant",
                "ModernBERT",
                "Modal",
                "ONNX",
                "Python",
            ],
            links: [{ type: "Website", href: "/projects/chefai" }],
        },
    ] as ProjectItem[],
    achievements: [
        {
            title: "Google Summer of Code 2025",
            subtitle: "API Dash · DashBot",
            badge: "Completed",
            date: "2025",
            location: "Remote",
            description:
                "Selected contributor with API Dash; successfully completed a GSoC project building DashBot, a modular AI assistant for API developers, with authentication, scripting and test-generation workflows.",
            technologies: ["Dart", "Flutter", "OAuth 2.0", "JavaScript"],
        },
        {
            title: "VIT-AP Student App",
            subtitle: "20,000+ users · 13,000+ daily active users",
            badge: "20k+ users",
            date: "2023 – Present",
            location: "VIT-AP",
            description:
                "Built and maintain an open-source student app used across VIT-AP for attendance, timetables, grades, exams and academic notifications.",
            technologies: ["Flutter", "Dart", "Rust", "Riverpod", "ObjectBox"],
            href: "/projects/vitap-student-app",
        },
        {
            title: "5G & 6G Hackathon 2024",
            subtitle: "Department of Telecommunications, Ministry of Communications",
            badge: "Participant",
            date: "2024",
            location: "India",
            description:
                "Participated as part of Team DigitalFortress Pvt. Ltd. in the 5G & 6G Hackathon organised by the Department of Telecommunications, Ministry of Communications.",
        },
    ] as AchievementItem[],
    certifications: [
        {
            title: "Flutter & Dart – The Complete Guide",
            issuer: "Udemy",
            date: "Feb 2026",
        },
        {
            title: "TensorFlow 2: Deep Learning & Artificial Intelligence",
            issuer: "Udemy",
            date: "2025",
        },
        {
            title: "Kotlin Professional Certificate",
            issuer: "JetBrains · LinkedIn Learning",
            date: "",
        },
    ] as CertificationItem[],
} as const;
