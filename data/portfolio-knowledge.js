(function (root, factory) {
    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.HARUI_KNOWLEDGE = factory();
    }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";

    return {
        assistant: {
            name: "HARUI",
            fullName: "Helpful Advanced Responsive Understanding Intelligence",
            tagline: "Your Intelligent Portfolio Companion",
            owner: "Om Naware",
            role: "AI Portfolio Assistant",
            welcomeMessage:
                "Hey! 👋 I'm HARUI, Om Naware's Portfolio Assistant. I can help you explore his skills, projects, education, certifications, and career journey. Feel free to ask me anything!"
        },

        personal: {
            name: "Om Naware",
            profession: "Aspiring Java Full Stack Developer",
            careerLevel: "Fresher / Entry-Level Developer",
            location: "Pune, Maharashtra, India",
            educationStatus: "B.Tech Computer Science and Engineering graduate (2026 batch)",
            careerObjective:
                "Seeking my first full-time opportunity in software development.",
            currentEmployment:
                "Not currently working; seeking a first full-time professional opportunity.",
            preferredRoles: [
                "Java Full Stack Developer",
                "Java Developer",
                "Software Developer",
                "Backend Developer"
            ],
            joiningAvailability:
                "Previously indicated immediate availability in job applications; confirm current availability before relying on it.",
            relocationWillingness:
                "Previously indicated willingness to relocate in job applications; confirm current preference before relying on it.",
            interests:
                "Programming, application development, databases, backend systems, and building practical software projects.",
            strengths:
                "Willingness to learn, a problem-solving mindset, and adaptability, supported by project-based development and a technical foundation in Java, SQL, Spring Boot, React.js, and databases.",
            javaMotivation:
                "Om's interest in Java began after noticing Java associated with mobile games, then exploring the language through programming books and Java application development.",
            learningApproach:
                "Studying programming concepts, practicing development, and building projects.",
            careerGoals:
                "Begin a software development career, strengthen full-stack development skills, and gain practical industry experience.",
            summary:
                "Fresher Java Full Stack Developer and 2026 Computer Science and Engineering graduate with hands-on experience in Java, Spring Boot, Spring Data JPA, Hibernate, REST APIs, React.js, JavaScript, HTML5, CSS3, and SQL. Focused on writing clean, reliable, and scalable code across academic, personal, and training projects.",
            email: "omnaware8@gmail.com",
            phone: "+91 9860611061",
            resumeUrl: "resume/Om_Naware_Java_Resume.pdf",
            links: {
                github: "https://github.com/omnaware",
                linkedin: "https://linkedin.com/in/om-naware-a9079723b",
                leetcode: "https://leetcode.com/u/OM2513/",
                credly: "https://credly.com/users/142-om-naware"
            }
        },

        education: [
            {
                id: "btech-cse",
                degree: "Bachelor of Technology (B.Tech) – Computer Science and Engineering",
                institution: "Shri Shankarprasad Agnihotri College of Engineering, Wardha",
                university: "RTMNU (Rashtrasant Tukadoji Maharaj Nagpur University)",
                duration: "2023 – 2026",
                scoreLabel: "CGPA",
                scoreValue: "7.1 / 10",
                status: "Completed (2026 batch)"
            },
            {
                id: "diploma-ce",
                degree: "Diploma – Computer Engineering",
                institution: "Government Polytechnic, Murtizapur",
                duration: "2021 – 2023",
                scoreLabel: "Percentage",
                scoreValue: "70.91%",
                board: "MSBTE",
                status: "Completed"
            },
            {
                id: "ssc",
                degree: "SSC (10th Standard)",
                institution: "Jagruthi Vidyalaya, Akola",
                duration: "2020",
                scoreLabel: "Percentage",
                scoreValue: "79.79%",
                status: "Completed"
            }
        ],

        training: [
            {
                id: "qspiders-jfs",
                title: "Java Full Stack Development Trainee",
                organization: "QSpiders Training Institute",
                duration: "June 2025 – Present",
                classification: "Training (Ongoing — not full-time employment)",
                technologies: [
                    "Java",
                    "Spring Boot",
                    "Spring MVC",
                    "Spring Data JPA",
                    "Hibernate",
                    "REST APIs",
                    "React.js",
                    "SQL"
                ],
                highlights: [
                    "Developing full-stack web applications using Java, Spring Boot, Spring MVC, Spring Data JPA, React.js, and RESTful APIs following OOP principles and layered architecture.",
                    "Building RESTful backend services with Spring Boot including request validation, exception handling, Spring Security, and JWT-based authentication and authorization.",
                    "Designing and managing relational databases with MySQL/PostgreSQL, Hibernate, and Spring Data JPA (JPQL, SQL joins), focusing on entity relationships, normalization, and query optimization.",
                    "Integrating React.js single-page applications with Spring Boot backends through REST APIs, alongside debugging, unit testing, and API testing."
                ]
            }
        ],

        skills: {
            programmingLanguages: ["Java", "JavaScript (ES6+)", "TypeScript", "SQL"],
            frontend: [
                "HTML5",
                "CSS3",
                "JavaScript ES6+",
                "React.js",
                "Bootstrap",
                "Tailwind CSS",
                "Single-Page Applications (SPA)"
            ],
            backend: [
                "Core Java",
                "Advanced Java",
                "Spring Boot",
                "Spring MVC",
                "Spring Data JPA",
                "Hibernate",
                "JDBC",
                "REST APIs",
                "Spring Security",
                "JWT",
                "Maven"
            ],
            databases: [
                "MySQL",
                "PostgreSQL",
                "Firebase Realtime Database",
                "SQL Joins",
                "Query Optimization",
                "Database Normalization"
            ],
            tools: [
                "Git",
                "GitHub",
                "VS Code",
                "Eclipse",
                "IntelliJ IDEA",
                "Android Studio",
                "Postman",
                "XAMPP"
            ],
            coreConcepts: [
                "Object-Oriented Programming (OOP)",
                "Data Structures and Algorithms",
                "Collections Framework",
                "Java 8 Features",
                "Exception Handling",
                "CRUD Operations",
                "Multithreading",
                "MVC Architecture",
                "Database Management",
                "API Development"
            ]
        },

        projects: [
            {
                id: "pbas",
                name: "PBAS – Performance Based Appraisal System",
                category: "Web Application",
                status: "Academic / Institutional Project",
                technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "MS Excel"],
                summary:
                    "A web-based performance evaluation and appraisal management system designed around UGC/MPSC criteria and government resolution (GR) references.",
                problemSolved:
                    "Automates criteria-based faculty/staff appraisal submissions and API score calculations that are traditionally tracked manually in spreadsheets.",
                architectureAndWorkflow:
                    "Server-rendered PHP web application backed by a MySQL relational database with structured login, dashboard views, criteria-based scoring, API score computation, and MS Excel data handling. Admin verification workflow is planned.",
                keyFeatures: [
                    "Login and role-oriented dashboard",
                    "UGC/MPSC criteria and GR-referenced evaluation structure",
                    "Criteria-based scoring and API score calculations",
                    "MS Excel integration support",
                    "Admin verification planned"
                ],
                whyCreated:
                    "Created to digitize academic performance appraisal workflows aligned with UGC/MPSC criteria and government resolution references.",
                challenges:
                    "Structuring multi-criteria appraisal rules and accurate API score calculations cleanly across PHP forms, MySQL tables, and MS Excel workflows.",
                learnings:
                    "Relational schema modeling in MySQL, server-side form processing in PHP, and translating multi-step appraisal rules into structured dashboards.",
                improvements:
                    "Completing the planned admin verification workflow, adding audit logs, and optionally migrating the backend to Spring Boot REST APIs.",
                excelPrototype: {
                    application: "MS Excel 2019",
                    formulas: ["IF", "VLOOKUP", "SUMPRODUCT"],
                    purpose:
                        "A prototype for structuring appraisal data and validating criteria-based score calculations before and alongside the web application."
                },
                criteriaNote:
                    "The project references Criteria I–III and API score calculations based on UGC/MPSC/state-government guidance. The exact definitions and scoring rules are not enumerated in this knowledge base.",
                reactVersionStatus:
                    "A React.js version using three Excel sheets is an area of interest/planning, not a confirmed completed implementation.",
                followUps: [
                    "What technologies power the PBAS project?",
                    "How does criteria-based scoring work in PBAS?",
                    "How could PBAS be upgraded with Spring Boot?"
                ]
            },
            {
                id: "dabbawala",
                name: "DabbaWala – Mess Management & Tiffin Delivery System",
                category: "Android & Backend Application",
                status: "Academic / Personal Project",
                technologies: [
                    "Java",
                    "Android Studio",
                    "Firebase Authentication",
                    "Firebase Realtime Database",
                    "MySQL",
                    "XAMPP",
                    "REST APIs",
                    "Google APIs"
                ],
                summary:
                    "An Android-based mess management and tiffin delivery application enabling users to discover mess services, schedule tiffins, customize meal preferences, and manage subscriptions.",
                problemSolved:
                    "Connects students and working professionals with local mess services while digitizing daily tiffin scheduling, meal customization, subscriptions, and billing.",
                architectureAndWorkflow:
                    "Hybrid backend architecture combining Firebase Authentication and Firebase Realtime Database (for secure auth and real-time customer/mess synchronization) with REST APIs backed by MySQL via XAMPP (for order management, billing, and mess operations), plus Google APIs integration.",
                keyFeatures: [
                    "Secure user authentication via Firebase Authentication",
                    "Real-time synchronization via Firebase Realtime Database",
                    "Tiffin scheduling and meal preference customization",
                    "Subscription management and billing via MySQL REST APIs",
                    "Admin dashboard for mess operations"
                ],
                whyCreated:
                    "Created to simplify discovering mess services, scheduling daily tiffins, customizing meals, and managing subscriptions on Android.",
                challenges:
                    "Coordinating real-time updates in Firebase Realtime Database alongside structured subscription/billing records stored in MySQL via REST APIs.",
                learnings:
                    "Android development in Java, integrating Firebase Auth/Realtime Database with REST APIs, and hybrid NoSQL + SQL data handling.",
                improvements:
                    "Consolidating the REST backend onto Spring Boot with JWT authentication and adding automated API tests.",
                followUps: [
                    "Why does DabbaWala use both Firebase and MySQL?",
                    "Explain the DabbaWala architecture.",
                    "What did Om learn from building DabbaWala?"
                ]
            },
            {
                id: "pc-remote",
                name: "PC Remote System",
                category: "Desktop & Mobile Networking Application",
                status: "Academic / Personal Project",
                technologies: [
                    "Java",
                    "Android Studio",
                    "Java TCP/IP Networking",
                    "Local Wi-Fi / Mobile Hotspot"
                ],
                summary:
                    "An Android-to-PC remote control system that lets a user control a desktop computer over local Wi-Fi or a mobile hotspot without cloud servers or HTTP APIs.",
                problemSolved:
                    "Provides low-latency wireless mouse, keyboard, media, presentation, and system power control from an Android phone directly on a local network without internet dependency.",
                architectureAndWorkflow:
                    "Direct client-server socket architecture in Java: the Android app acts as a TCP/IP client sending real-time control commands over local Wi-Fi or hotspot to a Java PC server application, which executes desktop input and system-level operations.",
                keyFeatures: [
                    "Wireless mouse and keyboard control",
                    "Media playback and presentation controls",
                    "System-level actions: shutdown, restart, sleep, and screen lock",
                    "Direct TCP/IP socket communication over local Wi-Fi/hotspot (no cloud or HTTP API)"
                ],
                whyCreated:
                    "Created to control a PC wirelessly from an Android phone over local Wi-Fi or hotspot without relying on internet or cloud services.",
                challenges:
                    "Designing a responsive TCP/IP client-server protocol in Java for low-latency mouse/keyboard events and handling local network socket disconnections.",
                learnings:
                    "Java TCP/IP socket programming, client-server protocol design, Android UI event handling, and desktop automation.",
                improvements:
                    "Adding encrypted local pairing/PIN authentication over the TCP socket and auto-discovery on the local subnet.",
                packageName: "com.example.pc_controller",
                securityNote: "No encryption implementation is documented for the current project.",
                followUps: [
                    "How does TCP/IP communication work in PC Remote?",
                    "Why use raw TCP/IP sockets instead of HTTP APIs?",
                    "How would you explain PC Remote in an interview?"
                ]
            },
            {
                id: "healthcare-ms",
                name: "Healthcare Management System",
                category: "Desktop Application",
                status: "Academic / Personal Project",
                technologies: ["Java", "Swing", "JFrame", "MySQL"],
                summary:
                    "A desktop-based Healthcare Management System built with Java Swing/JFrame for the user interface and MySQL for persistent data storage.",
                problemSolved:
                    "Organizes healthcare record management in a structured desktop GUI backed by a relational SQL database instead of manual paper records.",
                architectureAndWorkflow:
                    "Desktop client application written in Java using Swing and JFrame components connected to a MySQL database for storing and managing application records.",
                keyFeatures: [
                    "Java Swing and JFrame desktop graphical interface",
                    "MySQL relational database integration"
                ],
                whyCreated:
                    "Built to practice desktop Java GUI development with Swing/JFrame and relational database persistence in MySQL.",
                challenges:
                    "Connecting Swing event listeners cleanly to MySQL CRUD operations while keeping UI forms responsive.",
                learnings:
                    "Core Java OOP, Swing/JFrame layout management, and structured SQL database interaction.",
                improvements:
                    "Exposing the domain logic through a Spring Boot REST API with a React web frontend.",
                followUps: [
                    "Which Java technologies were used in Healthcare Management System?",
                    "How could this desktop app evolve into a web app?"
                ]
            },
            {
                id: "hotel-ms",
                name: "Hotel Management System",
                category: "Backend / Full-Stack API Project",
                status: "Academic / Training Project",
                technologies: [
                    "Spring Boot",
                    "Spring Data JPA",
                    "Hibernate",
                    "MySQL",
                    "REST APIs",
                    "Maven",
                    "Postman",
                    "JWT"
                ],
                summary:
                    "A Spring Boot backend system for hotel management built with Spring Data JPA, Hibernate, MySQL, REST APIs, and JWT-based security.",
                problemSolved:
                    "Demonstrates structured, secure RESTful backend API design with relational persistence and token-based authentication for hotel operations.",
                architectureAndWorkflow:
                    "Layered Spring Boot REST API built with Maven, using Hibernate and Spring Data JPA for MySQL persistence, JWT for authentication/authorization, and Postman for API testing.",
                keyFeatures: [
                    "RESTful API endpoints built with Spring Boot",
                    "Spring Data JPA and Hibernate ORM with MySQL",
                    "JWT authentication and authorization",
                    "API verification using Postman"
                ],
                whyCreated:
                    "Built to apply enterprise Java backend patterns using Spring Boot, Hibernate, Spring Data JPA, MySQL, and JWT authentication.",
                challenges:
                    "Configuring stateless JWT authentication alongside entity relationships in Hibernate/Spring Data JPA and verifying endpoints in Postman.",
                learnings:
                    "Layered Spring Boot architecture, JPA/Hibernate ORM mapping, Maven dependency management, and REST API security with JWT.",
                improvements:
                    "Adding Swagger/OpenAPI documentation, unit/integration tests, and a React.js frontend.",
                followUps: [
                    "How is JWT used in the Hotel Management System?",
                    "Which Spring ecosystem tools does this project showcase?",
                    "What interview questions might come up from this project?"
                ]
            },
            {
                id: "ai-exam-generator",
                name: "AI Exam Question Paper Generator",
                category: "AI Web Application",
                status: "Personal / AI Project",
                technologies: ["React", "Tailwind CSS", "Gemini AI"],
                summary:
                    "A modern web application built with React and Tailwind CSS that integrates Gemini AI to generate exam question papers.",
                problemSolved:
                    "Helps streamline the creation of structured exam question papers using generative AI through a clean, responsive React interface.",
                architectureAndWorkflow:
                    "Single-page frontend built with React and styled with Tailwind CSS, integrating Gemini AI for generating question paper content.",
                keyFeatures: [
                    "Responsive React and Tailwind CSS interface",
                    "Gemini AI integration for question generation"
                ],
                whyCreated:
                    "Created to explore building an AI-powered educational utility with React, Tailwind CSS, and the Gemini AI API.",
                challenges:
                    "Structuring clear prompts for Gemini AI and presenting generated exam papers cleanly in a responsive Tailwind UI.",
                learnings:
                    "Component-based React UI design, utility-first Tailwind CSS styling, and integrating generative AI workflows.",
                improvements:
                    "Routing Gemini requests through a serverless backend (like Vercel Functions) to keep API keys server-side and adding PDF export.",
                followUps: [
                    "Which frontend stack powers the AI Exam Question Paper Generator?",
                    "How could you secure the Gemini API key in production?"
                ]
            },
            {
                id: "ai-personal-doctor",
                name: "AI Personal Doctor Research Project",
                category: "AI / LLM Research Project",
                status: "Research Project",
                technologies: [
                    "Retrieval-Augmented Generation (RAG)",
                    "Large Language Models (LLM)",
                    "Ollama",
                    "Vector Database"
                ],
                summary:
                    "A research project exploring Retrieval-Augmented Generation (RAG) using local Large Language Models via Ollama and a Vector Database.",
                problemSolved:
                    "Explores grounding LLM responses in indexed reference data via a vector database while running models locally with Ollama.",
                architectureAndWorkflow:
                    "RAG research pipeline combining a Vector Database for semantic context retrieval with local LLM inference powered by Ollama.",
                keyFeatures: [
                    "Retrieval-Augmented Generation (RAG) architecture exploration",
                    "Local LLM inference via Ollama",
                    "Vector Database integration for context retrieval"
                ],
                whyCreated:
                    "Conducted as a research project to study how Retrieval-Augmented Generation (RAG) improves LLM grounding using local models and vector search.",
                challenges:
                    "Understanding document chunking, vector similarity retrieval, and coordinating retrieval context with local LLM inference in Ollama.",
                learnings:
                    "How RAG pipelines combine Vector Databases with LLMs and the trade-offs of running local models via Ollama.",
                improvements:
                    "Adding structured evaluation benchmarks for retrieval relevance and clear domain safety disclaimers.",
                followUps: [
                    "What is RAG and how is it used in this research project?",
                    "Why use Ollama with a Vector Database?"
                ]
            }
        ],

        additionalProjects: [
            {
                id: "safeguard",
                name: "SafeGuard – Personal Safety & Emergency Preparedness",
                category: "Website",
                status: "Portfolio Project",
                technologies: ["HTML", "CSS", "JavaScript", "Font Awesome"],
                summary:
                    "A personal safety and emergency preparedness website providing emergency helplines, safety guidelines, first-aid resources, nearby emergency services, and interactive safety checklists.",
                problemSolved:
                    "Provides visitors with organized personal safety and emergency preparedness information.",
                architectureAndWorkflow:
                    "A website built with HTML, CSS, and JavaScript. The portfolio does not document a backend or additional system architecture.",
                keyFeatures: [
                    "Emergency helplines",
                    "Safety guidelines",
                    "First-aid resources",
                    "Nearby emergency services",
                    "Interactive safety checklists"
                ],
                whyCreated:
                    "The portfolio describes SafeGuard as a personal safety and emergency preparedness website; it does not document a more specific motivation.",
                challenges: "",
                learnings: "",
                improvements: "",
                followUps: [
                    "Which technologies were used for SafeGuard?",
                    "What safety resources does SafeGuard provide?",
                    "Tell me about Om's other projects."
                ]
            }
        ],

        certifications: [
            {
                id: "cisco-modern-ai",
                name: "Introduction to Modern AI",
                issuer: "Cisco Networking Academy",
                issuedDate: "Sep 01, 2026",
                status: "Verified Certificate",
                file: "certificates/ai.pdf",
                skills: [
                    "AI & Machine Learning basics",
                    "Object detection & image segmentation concepts",
                    "LLM fundamentals & prompting",
                    "LLM chatbots, mock interviews & multi-agent collaboration",
                    "Tool use & multimodal prompting"
                ]
            },
            {
                id: "cisco-js-essentials-2",
                name: "JavaScript Essentials 2",
                issuer: "Cisco Networking Academy & OpenEDG JavaScript Institute",
                issuedDate: "Sep 03, 2026",
                status: "Verified Statement of Achievement",
                file: "certificates/js.pdf",
                skills: [
                    "Objects, prototypes & inheritance",
                    "Classes, properties, arrays & JSON conversion",
                    "Math & Regular Expressions",
                    "Asynchronous programming, callbacks & iterators",
                    "OOP & algorithmic problem analysis"
                ]
            },
            {
                id: "cisco-html-essentials",
                name: "HTML Essentials",
                issuer: "Cisco Networking Academy & JS Institute",
                issuedDate: "Sep 03, 2026",
                status: "Verified Statement of Achievement",
                file: "certificates/html.pdf",
                skills: [
                    "Semantic HTML & accessibility",
                    "Structured documents, lists, tables & multimedia",
                    "Web forms & input validation"
                ]
            },
            {
                id: "cisco-css-essentials",
                name: "CSS Essentials",
                issuer: "Cisco Networking Academy & JS Institute",
                issuedDate: "Sep 03, 2026",
                status: "Verified Statement of Achievement",
                file: "certificates/css.pdf",
                skills: [
                    "CSS selectors, box model & positioning",
                    "Flexbox, CSS Grid & responsive media queries",
                    "CSS transitions, animations, variables & Bootstrap"
                ]
            },
            {
                id: "accenture-forage",
                name: "Accenture North America Data Analytics and Visualization Job Simulation",
                issuer: "Accenture (via Forage)",
                issuedDate: "Sep 08, 2024",
                status: "Verified Certificate of Completion",
                file: "certificates/accenture.pdf",
                verificationCodes: {
                    enrolment: "KNGoeiaLw4uCeekKf",
                    user: "fRqZSzJwNzYx8y4q3"
                },
                skills: [
                    "Project Understanding",
                    "Data Cleaning & Modeling",
                    "Data Visualization & Storytelling",
                    "Presenting to the Client"
                ]
            },
            {
                id: "qspiders-ongoing",
                name: "Java Full Stack Development Certification",
                issuer: "QSpiders Training Institute",
                issuedDate: "Ongoing (June 2025 – Present)",
                status: "Ongoing Training",
                file: null,
                skills: [
                    "Core & Advanced Java",
                    "Spring Boot, Spring MVC, Spring Data JPA, Hibernate",
                    "REST APIs, Spring Security, JWT",
                    "React.js & SQL"
                ]
            }
        ],

        modes: [
            {
                id: "portfolio",
                label: "Portfolio",
                description: "Explore Om's background, skills, education, and certificates."
            },
            {
                id: "project",
                label: "Projects",
                description: "Deep-dive into architecture, tech stack, and features of all 7 projects."
            },
            {
                id: "recruiter",
                label: "Recruiter",
                description: "Candidate snapshot, role fit, verified training, resume & contact links."
            },
            {
                id: "interview",
                label: "Interview Prep",
                description: "Technical Q&A and how Om discusses his stack and projects."
            },
            {
                id: "career",
                label: "Career",
                description: "Target roles, career goals, strengths, and learning journey."
            }
        ],

        quickQuestions: [
            "Who is Om Naware?",
            "Tell me about his skills",
            "Show me his projects",
            "Explain the PBAS project",
            "Tell me about his Java knowledge",
            "Show education details",
            "View resume",
            "Open GitHub profile",
            "Contact Om"
        ]
    };
});
