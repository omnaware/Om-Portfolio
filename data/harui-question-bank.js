(function (root, factory) {
    const bank = factory();

    if (typeof module === "object" && module.exports) {
        module.exports = bank;
    } else {
        root.HARUI_QUESTION_BANK = bank;
    }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";

    const rows = [
        ["personal_001", "personal", "portfolio", "Who is Om Naware?", ["who is om", "introduce om naware", "who is this developer", "portfolio owner"], "profile"],
        ["personal_002", "personal", "portfolio", "Tell me about Om.", ["about om", "tell me about om naware"], "profileLong"],
        ["personal_003", "personal", "portfolio", "Introduce Om Naware.", ["om introduction", "give me om's introduction"], "profile"],
        ["personal_004", "personal", "portfolio", "What is Om's professional background?", ["professional background", "developer background"], "professionalBackground"],
        ["personal_005", "career", "career", "What is Om's career objective?", ["career objective", "professional objective"], "careerObjective"],
        ["personal_006", "personal", "portfolio", "Is Om a fresher?", ["is om entry level", "does om have a first job"], "fresher"],
        ["personal_007", "personal", "portfolio", "What makes Om interested in software development?", ["why software development", "software interests"], "interests"],
        ["personal_008", "personal", "portfolio", "What are Om's strengths?", ["technical strengths", "om strengths"], "strengths"],
        ["personal_009", "career", "career", "What are Om's career goals?", ["future career goals", "professional goals"], "careerGoals"],
        ["personal_010", "recruiter", "recruiter", "Why should a company consider Om?", ["why hire om", "why should we hire om", "why should we hire him", "why hire him", "why consider om for a job", "what makes om a good hire", "what makes om suitable for this role", "why is om a good candidate", "why is om suitable for this role"], "whyCompany"],

        ["education_011", "education", "portfolio", "What is Om's highest qualification?", ["highest education", "highest degree"], "highestQualification"],
        ["education_012", "education", "portfolio", "Where did Om complete his B.Tech?", ["btech college", "where did om study computer science"], "btechCollege"],
        ["education_013", "education", "portfolio", "What is Om's B.Tech CGPA?", ["btech cgpa", "engineering cgpa"], "btechCgpa"],
        ["education_014", "education", "portfolio", "When did Om study B.Tech?", ["btech duration", "engineering study years"], "btechDuration"],
        ["education_015", "education", "portfolio", "Does Om have a diploma?", ["computer engineering diploma"], "diploma"],
        ["education_016", "education", "portfolio", "What is Om's diploma percentage?", ["diploma marks", "diploma score"], "diplomaScore"],
        ["education_017", "education", "portfolio", "When did Om complete his diploma?", ["diploma year", "diploma duration"], "diplomaYear"],
        ["education_018", "education", "portfolio", "What is Om's SSC percentage?", ["10th percentage", "ssc marks"], "sscPercentage"],
        ["education_019", "education", "portfolio", "Which university is associated with Om's B.Tech?", ["btech university", "nagpur university"], "university"],
        ["education_020", "education", "portfolio", "What is Om's educational stream?", ["engineering stream", "degree subject"], "educationStream"],

        ["skills_021", "skills", "portfolio", "What programming languages does Om know?", ["programming languages", "coding languages"], "programmingLanguages"],
        ["skills_022", "skills", "portfolio", "Does Om know Java?", ["java skill", "java knowledge", "tell me about his java knowledge", "tell me about om's java knowledge", "how good is om in java", "how good is om at java", "explain om's java skills"], "javaSkill"],
        ["skills_023", "skills", "portfolio", "Does Om know Spring Boot?", ["spring boot skill", "springboot knowledge"], "springBootSkill"],
        ["skills_024", "skills", "portfolio", "Does Om know React.js?", ["react skill", "reactjs knowledge"], "reactSkill"],
        ["skills_025", "skills", "portfolio", "Does Om know SQL?", ["sql skill", "sql knowledge"], "sqlSkill"],
        ["skills_026", "skills", "portfolio", "Which databases does Om know?", ["database skills", "databases"], "databases"],
        ["skills_027", "skills", "portfolio", "Does Om know Hibernate?", ["hibernate skill"], "hibernateSkill"],
        ["skills_028", "skills", "portfolio", "Does Om know Spring Data JPA?", ["jpa skill", "spring data jpa knowledge"], "jpaSkill"],
        ["skills_029", "skills", "portfolio", "Does Om know REST APIs?", ["rest api skill", "rest knowledge"], "restSkill"],
        ["skills_030", "skills", "portfolio", "Does Om know JWT?", ["jwt skill", "token authentication skill"], "jwtSkill"],
        ["skills_031", "skills", "portfolio", "Does Om know HTML and CSS?", ["html css skill", "frontend basics"], "htmlCssSkill"],
        ["skills_032", "skills", "portfolio", "Does Om know JavaScript?", ["javascript skill", "js knowledge"], "javascriptSkill"],
        ["skills_033", "skills", "portfolio", "Does Om know Git and GitHub?", ["git github skill", "source control"], "gitSkill"],
        ["skills_034", "skills", "portfolio", "Does Om know Postman?", ["postman skill", "api testing tool"], "postmanSkill"],
        ["skills_035", "skills", "interview", "Does Om know Data Structures and Algorithms?", ["dsa", "data structures and algorithms"], "dsaSkill"],
        ["skills_036", "skills", "interview", "What Java concepts does Om know?", ["core java concepts", "java topics"], "javaConceptSkills"],
        ["skills_037", "skills", "portfolio", "Does Om know TypeScript?", ["typescript skill"], "typescriptSkill"],
        ["skills_038", "skills", "portfolio", "Which development tools does Om use?", ["developer tools", "ide tools"], "tools"],
        ["skills_039", "skills", "portfolio", "Does Om know Spring Security?", ["spring security skill"], "springSecuritySkill"],
        ["skills_040", "skills", "portfolio", "What is Om's primary technology stack?", ["primary tech stack", "main stack"], "primaryStack"],

        ["training_041", "training", "portfolio", "Is Om currently undergoing training?", ["current training", "is om a trainee"], "trainingStatus"],
        ["training_042", "training", "portfolio", "When did Om join QSpiders?", ["qspiders start date", "training start"], "trainingStart"],
        ["training_043", "training", "portfolio", "What is Om learning at QSpiders?", ["qspiders technologies", "training curriculum"], "trainingTechnologies"],
        ["training_044", "training", "recruiter", "Is QSpiders employment?", ["is training employment", "qspiders work experience"], "trainingEmployment"],
        ["training_045", "certifications", "portfolio", "Which certifications does Om have?", ["certificates", "credentials", "certification list"], "certifications"],
        ["training_046", "certifications", "portfolio", "Is Om's QSpiders certification completed?", ["qspiders certificate status", "is qspiders certification complete"], "qspidersCertification"],
        ["training_047", "certifications", "recruiter", "What did Om learn from the Accenture simulation?", ["accenture job simulation", "forage simulation"], "accentureSimulation"],

        ["projects_048", "projects", "project", "How many main projects are listed in Om's portfolio?", ["number of projects", "how many projects"], "projectCount"],
        ["projects_049", "projects", "project", "Which project uses Spring Boot?", ["spring boot project"], "springBootProject"],
        ["projects_050", "projects", "project", "Which project uses Firebase?", ["firebase project"], "firebaseProject"],
        ["projects_051", "projects", "project", "Which project uses Android Studio?", ["android studio projects", "android development projects"], "androidProjects"],
        ["projects_052", "projects", "project", "Which project uses React.js?", ["react projects", "reactjs project"], "reactProject"],
        ["projects_053", "projects", "project", "Which project uses PHP?", ["php project"], "phpProject"],
        ["projects_054", "projects", "project", "Which project uses TCP/IP?", ["tcp ip project", "networking project"], "tcpProject"],
        ["projects_055", "projects", "project", "Which project uses RAG?", ["rag project", "retrieval augmented generation project"], "ragProject"],
        ["projects_056", "projects", "project", "Which project uses Java Swing?", ["swing project", "jframe project"], "swingProject"],
        ["projects_057", "projects", "project", "Which project is related to hotel management?", ["hotel project"], "hotelProject"],
        ["projects_058", "projects", "project", "Which project is related to food delivery?", ["tiffin app", "food delivery project"], "foodProject"],
        ["projects_059", "projects", "project", "What is Om's most relevant backend project?", ["backend project example", "best backend project"], "backendProjects"],
        ["projects_060", "projects", "project", "Which project demonstrates networking concepts?", ["networking concepts project"], "networkingProject"],

        ["java_061", "technical", "interview", "What is Java?", ["define java", "java programming language"], "javaDefinition"],
        ["java_062", "technical", "interview", "What is OOP?", ["object oriented programming", "oop definition"], "oop"],
        ["java_063", "technical", "interview", "What is JVM?", ["java virtual machine"], "jvm"],
        ["java_064", "technical", "interview", "What is JDK?", ["java development kit"], "jdk"],
        ["java_065", "technical", "interview", "What is JRE?", ["java runtime environment"], "jre"],
        ["java_066", "technical", "interview", "Difference between JDK, JRE, and JVM?", ["jdk jre jvm difference"], "jdkJreJvm"],
        ["java_067", "technical", "interview", "What is inheritance?", ["inheritance in java"], "inheritance"],
        ["java_068", "technical", "interview", "What is polymorphism?", ["polymorphism in java"], "polymorphism"],
        ["java_069", "technical", "interview", "What is encapsulation?", ["encapsulation in java"], "encapsulation"],
        ["java_070", "technical", "interview", "What is abstraction?", ["abstraction in java"], "abstraction"],
        ["java_071", "technical", "interview", "Difference between abstract class and interface?", ["abstract class vs interface"], "abstractInterface"],
        ["java_072", "technical", "interview", "Difference between ArrayList and LinkedList?", ["arraylist vs linkedlist"], "arrayListLinkedList"],
        ["java_073", "technical", "interview", "What is HashMap?", ["hash map in java"], "hashMap"],
        ["java_074", "technical", "interview", "What is exception handling?", ["exceptions in java"], "exceptionHandling"],
        ["java_075", "technical", "interview", "What is multithreading?", ["multiple threads"], "multithreading"],
        ["java_076", "technical", "interview", "What is Java 8 Stream API?", ["java streams", "stream api"], "streamApi"],
        ["java_077", "technical", "interview", "What is a lambda expression?", ["java lambda"], "lambda"],
        ["java_078", "technical", "interview", "What is Spring Boot?", ["define spring boot"], "springBootDefinition"],
        ["java_079", "technical", "interview", "What is dependency injection?", ["di in spring", "dependency injection"], "dependencyInjection"],
        ["java_080", "technical", "interview", "What is Hibernate?", ["hibernate orm"], "hibernateDefinition"],
        ["java_081", "technical", "interview", "What is JPA?", ["java persistence api"], "jpaDefinition"],
        ["java_082", "technical", "interview", "Difference between JPA and Hibernate?", ["jpa vs hibernate"], "jpaHibernate"],
        ["java_083", "technical", "interview", "What is REST API?", ["restful api definition"], "restDefinition"],
        ["java_084", "technical", "interview", "What is JWT?", ["json web token"], "jwtDefinition"],
        ["java_085", "technical", "interview", "What is Maven?", ["maven build tool"], "maven"],

        ["frontend_086", "technical", "interview", "What is React?", ["react.js definition", "react library"], "reactDefinition"],
        ["frontend_087", "technical", "interview", "What is a component?", ["react component"], "component"],
        ["frontend_088", "technical", "interview", "What are React props?", ["props in react"], "props"],
        ["frontend_089", "technical", "interview", "What is React state?", ["state in react"], "reactState"],
        ["frontend_090", "technical", "interview", "What is useState?", ["react usestate hook"], "useState"],
        ["frontend_091", "technical", "interview", "What is useEffect?", ["react useeffect hook"], "useEffect"],
        ["frontend_092", "technical", "interview", "What is JSX?", ["javascript xml"], "jsx"],
        ["frontend_093", "technical", "interview", "What is the Virtual DOM?", ["virtual dom in react"], "virtualDom"],
        ["frontend_094", "technical", "interview", "What is Tailwind CSS?", ["tailwind definition"], "tailwind"],
        ["frontend_095", "technical", "interview", "What is responsive design?", ["responsive web design"], "responsiveDesign"],

        ["recruiter_096", "recruiter", "recruiter", "Is Om currently working?", ["current employment status", "is om employed"], "currentEmployment"],
        ["recruiter_097", "recruiter", "recruiter", "Is Om available for immediate joining?", ["immediate joining", "joining availability"], "joiningAvailability"],
        ["recruiter_098", "recruiter", "recruiter", "Is Om willing to relocate?", ["relocation", "willing to move"], "relocation"],
        ["recruiter_099", "recruiter", "recruiter", "Which roles is Om interested in?", ["preferred roles", "target job roles"], "preferredRoles"],
        ["recruiter_100", "recruiter", "recruiter", "Is Om looking for his first job?", ["first job", "first full time job"], "firstJob"],
        ["recruiter_101", "recruiter", "recruiter", "Does Om have professional employment experience?", ["professional experience", "employment history"], "employmentExperience"],
        ["recruiter_102", "recruiter", "recruiter", "What is Om's notice period?", ["notice period", "notice duration"], "noticePeriod"],
        ["recruiter_103", "recruiter", "recruiter", "What is Om's expected salary?", ["salary expectations", "expected compensation", "om salary"], "salary"],
        ["recruiter_104", "recruiter", "recruiter", "Is Om open to Java backend roles?", ["java backend role", "backend job interest"], "backendRoles"],
        ["recruiter_105", "recruiter", "recruiter", "Is Om interested in full-stack development?", ["full stack interest", "java full stack career"], "fullStackInterest"],
        ["recruiter_106", "recruiter", "recruiter", "Can a recruiter download Om's resume?", ["download resume", "recruiter resume"], "resume"],
        ["recruiter_107", "contact", "recruiter", "How can recruiters contact Om?", ["recruiter contact", "contact candidate"], "contact"],

        ["career_108", "career", "career", "Why did Om choose Java?", ["why java", "how om got interested in java"], "javaMotivation"],
        ["career_109", "career", "career", "Why does Om want to become a Java Developer?", ["why java developer", "why java career"], "javaCareer"],
        ["career_110", "career", "career", "What technologies is Om learning?", ["current learning technologies", "what is om studying"], "learningTechnologies"],
        ["career_111", "career", "career", "What are Om's future goals?", ["future goals", "career plans"], "careerGoals"],
        ["career_112", "career", "career", "Is Om interested in AI?", ["artificial intelligence interest", "ai projects"], "aiInterest"],
        ["career_113", "career", "career", "Does Om practice coding?", ["coding practice", "leetcode practice"], "codingPractice"],
        ["career_114", "career", "career", "What is Om's approach to learning?", ["learning approach", "how does om learn"], "learningApproach"],

        ["portfolio_115", "contact", "portfolio", "What is Om's GitHub profile?", ["github profile", "github link"], "github"],
        ["portfolio_116", "contact", "portfolio", "What is Om's LinkedIn profile?", ["linkedin profile", "linkedin link"], "linkedin"],
        ["portfolio_117", "contact", "portfolio", "What is Om's LeetCode profile?", ["leetcode profile", "leetcode link"], "leetcode"],
        ["portfolio_118", "contact", "portfolio", "What is Om's Credly profile?", ["credly profile", "credly link"], "credly"],
        ["portfolio_119", "projects", "project", "Where can I see Om's projects?", ["view portfolio projects", "see his projects"], "projectLinks"],
        ["portfolio_120", "resume", "recruiter", "Where can I download Om's resume?", ["resume download link", "view om's cv"], "resume"],

        ["advanced_001", "recruiter", "recruiter", "Explain Om's technical profile in 30 seconds.", ["30 second summary", "quick technical profile"], "shortSummary"],
        ["advanced_002", "recruiter", "recruiter", "Give a recruiter-friendly summary of Om.", ["recruiter summary", "candidate summary"], "recruiterSummary"],
        ["advanced_003", "recruiter", "recruiter", "Give a detailed technical summary of Om.", ["detailed developer summary", "technical profile summary"], "detailedSummary"],
        ["advanced_004", "recruiter", "recruiter", "What makes Om suitable for an entry-level Java Developer position?", ["entry level java role fit", "why suitable for junior java developer"], "roleFit"],
        ["advanced_005", "projects", "project", "Compare PBAS and Hotel Management System.", ["compare pbas and hotel project", "pbas vs hotel system"], "comparePbasHotel"],
        ["advanced_006", "projects", "project", "Compare DabbaWala and Hotel Management System.", ["compare dabbawala and hotel project", "tiffin app vs hotel system"], "compareDabbaHotel"],
        ["advanced_007", "projects", "project", "Which projects demonstrate backend development?", ["backend development projects", "projects showing backend"], "backendProjects"],
        ["advanced_008", "projects", "project", "Which projects demonstrate frontend development?", ["frontend projects", "projects showing user interface"], "frontendProjects"],
        ["advanced_009", "projects", "project", "Which projects demonstrate database integration?", ["database projects", "projects with database integration"], "databaseProjects"],
        ["advanced_010", "projects", "project", "Which projects demonstrate Android development?", ["android projects", "projects built for android"], "androidProjects"],
        ["advanced_011", "projects", "project", "Which projects demonstrate AI concepts?", ["ai projects", "artificial intelligence projects"], "aiProjects"],
        ["advanced_012", "projects", "project", "Explain the technologies used across Om's projects.", ["technology overview across projects", "project technology summary"], "projectTechnologyOverview"],
        ["advanced_013", "technical", "interview", "What is the difference between frontend and backend development?", ["frontend vs backend"], "frontendBackend"],
        ["advanced_014", "technical", "interview", "Explain the typical flow of a Spring Boot REST API.", ["spring boot api flow", "request flow in spring"], "springApiFlow"],
        ["advanced_015", "technical", "interview", "Explain how React communicates with a backend API.", ["react backend integration", "frontend api communication"], "reactApi"],
        ["advanced_016", "technical", "interview", "What is database normalization?", ["database normalisation", "normalization in sql"], "normalization"],
        ["advanced_017", "technical", "interview", "What is an SQL JOIN?", ["sql joins", "join in database"], "sqlJoin"],
        ["advanced_018", "technical", "interview", "What is the difference between SQL and NoSQL?", ["sql vs nosql", "relational vs non relational database"], "sqlNoSql"],
        ["advanced_019", "technical", "interview", "What is authentication?", ["define authentication"], "authentication"],
        ["advanced_020", "technical", "interview", "What is authorization?", ["define authorization"], "authorization"],
        ["advanced_021", "technical", "interview", "What is the difference between authentication and authorization?", ["authentication vs authorization"], "authnAuthz"],
        ["advanced_022", "technical", "interview", "What is API testing?", ["testing an api", "api testing definition"], "apiTesting"],
        ["advanced_023", "technical", "interview", "What is MVC architecture?", ["model view controller"], "mvc"],
        ["advanced_024", "technical", "interview", "What is layered architecture?", ["layered application architecture"], "layeredArchitecture"],
        ["advanced_025", "technical", "interview", "What is CRUD?", ["create read update delete"], "crud"],
        ["advanced_026", "technical", "interview", "What is the difference between PUT and PATCH?", ["put vs patch"], "putPatch"],
        ["advanced_027", "technical", "interview", "What is the difference between GET and POST?", ["get vs post"], "getPost"],
        ["advanced_028", "technical", "interview", "What is JSON?", ["javascript object notation"], "json"],
        ["advanced_029", "technical", "interview", "What is RAG architecture?", ["rag architecture", "retrieval augmented generation architecture"], "ragDefinition"],
        ["advanced_030", "technical", "interview", "What is the difference between an LLM and a traditional application?", ["llm vs traditional software", "language model vs normal application"], "llmTraditional"],
        ["advanced_031", "technical", "interview", "What is a vector embedding?", ["embedding in ai", "vector representation"], "embedding"],
        ["advanced_032", "technical", "interview", "What is a vector database?", ["vector db", "vector store"], "vectorDatabase"],
        ["advanced_033", "technical", "interview", "What is prompt engineering?", ["prompt design", "prompting"], "promptEngineering"],
        ["advanced_034", "technical", "interview", "What is Firebase Authentication?", ["firebase auth"], "firebaseAuth"],
        ["advanced_035", "technical", "interview", "What is Firebase Realtime Database?", ["firebase realtime db"], "firebaseRealtimeDatabase"],
        ["advanced_036", "technical", "interview", "What is TCP/IP communication?", ["tcp ip networking", "transmission control protocol internet protocol"], "tcpIp"],
        ["advanced_037", "technical", "interview", "What is client-server architecture?", ["client server model"], "clientServer"],
        ["advanced_038", "technical", "interview", "What is the difference between local network and cloud communication?", ["local network vs cloud", "lan vs cloud"], "localVsCloud"],
        ["advanced_039", "technical", "interview", "What is Git?", ["git version control"], "git"],
        ["advanced_040", "technical", "interview", "What is the difference between Git and GitHub?", ["git vs github"], "gitGithub"]
    ];

    const followUps = {
        personal: ["Tell me about his technical skills.", "Show his education details.", "Which projects has he developed?"],
        education: ["What is Om's CGPA?", "Does Om have a diploma?", "What is his technical training?"],
        skills: ["What is Spring Boot?", "Which Java projects has Om developed?", "Explain Om's backend skills."],
        training: ["Which technologies is he learning?", "Is QSpiders employment?", "Show his projects."],
        certifications: ["Show his education details.", "Tell me about his skills.", "View his resume."],
        projects: ["Compare two projects.", "Which project uses React?", "Which project uses Spring Boot?"],
        technical: ["Which projects use this technology?", "Explain a related portfolio project.", "What should Om prepare for in interviews?"],
        recruiter: ["Show his education.", "Which roles is he seeking?", "Can I view his resume?"],
        career: ["Is Om a fresher?", "Which roles is he seeking?", "Can I view his resume?"],
        contact: ["View his resume.", "Show his projects.", "Show his education details."],
        resume: ["Show his education.", "Tell me about his skills.", "Contact Om."]
    };

    function list(items, separator) {
        return items.join(separator || ", ");
    }

    function projectsByTechnology(kb, technology) {
        const normalizedTechnology = technology.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        return [...kb.projects, ...(kb.additionalProjects || [])]
            .filter((project) =>
                project.technologies.some((item) =>
                    item.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() === normalizedTechnology
                )
            )
            .map((project) => project.name);
    }

    function javaKnowledge(kb) {
        const javaProjects = [...kb.projects, ...(kb.additionalProjects || [])]
            .filter((project) => project.technologies.some((technology) => technology === "Java"));
        const hotelProject = kb.projects.find((project) => project.id === "hotel-ms");
        return [
            "**Java knowledge (project and training based):**",
            `- **Core Java and OOP:** ${list(kb.skills.backend.filter((item) => /core java/i.test(item)))}; ${list(kb.skills.coreConcepts.filter((item) => /object-oriented/i.test(item)))}.`,
            `- **Java concepts:** ${list(kb.skills.coreConcepts.filter((item) => /collections framework|exception handling|java 8/i.test(item)))}.`,
            `- **Database access:** ${list(kb.skills.backend.filter((item) => /^jdbc$/i.test(item)))}.`,
            `- **Backend development:** ${list(kb.skills.backend.filter((item) => /spring boot|spring mvc|spring data jpa|hibernate|rest apis|spring security|jwt|maven/i.test(item)))}.`,
            `- **Java projects:**\n${javaProjects.map((project) => `  - **${project.name}:** ${project.architectureAndWorkflow}`).join("\n")}`,
            hotelProject
                ? `- **Related backend project:** ${hotelProject.name} documents ${list(hotelProject.technologies.filter((item) => /spring boot|spring data jpa|hibernate|rest apis|jwt/i.test(item)))}.`
                : "",
            `- **Training:** ${kb.training[0].title} at ${kb.training[0].organization} (${kb.training[0].duration}; ${kb.training[0].classification}). Its documented curriculum includes ${list(kb.training[0].technologies)}.`,
            "These are listed as foundational, training, and project-based skills. The portfolio does not claim expert-level proficiency or professional production experience."
        ].filter(Boolean).join("\n\n");
    }

    function certificationList(kb) {
        return kb.certifications
            .map((item) => `${item.name} (${item.status})`)
            .join("; ");
    }

    const answers = {
        profile: (kb) =>
            `${kb.personal.name} is an ${kb.personal.profession} at the ${kb.personal.careerLevel} level, with a ${kb.personal.educationStatus}.`,
        profileLong: (kb) =>
            `${kb.personal.name} is a ${kb.personal.educationStatus} and ${kb.personal.careerLevel.toLowerCase()} developer. He is building practical software development skills through projects and ${kb.training[0].organization} training. ${kb.personal.careerObjective}`,
        professionalBackground: (kb) =>
            `${kb.personal.name} is an entry-level developer and ${kb.training[0].title.toLowerCase()}. He is seeking his first full-time professional opportunity; the training is not employment.`,
        careerObjective: (kb) => kb.personal.careerObjective,
        fresher: (kb) =>
            `Yes. ${kb.personal.name} is seeking his first full-time opportunity. His ${kb.training[0].organization} program is training, not employment.`,
        interests: (kb) => `${kb.personal.name} is interested in ${kb.personal.interests.toLowerCase()}`,
        strengths: (kb) => `${kb.personal.strengths} These are technical strengths; the portfolio does not make unsupported claims about personal traits.`,
        careerGoals: (kb) => kb.personal.careerGoals,
        whyCompany: (kb) =>
            `**Why consider ${kb.personal.name} for the role?**\n\n${kb.personal.name} is an aspiring Java Full Stack Developer at the fresher / entry-level stage. He is a ${kb.personal.educationStatus}, with a foundation in Java, OOP, SQL, Spring Boot, Hibernate, REST APIs, and React.js.\n\nThrough academic projects, personal projects, and Java Full Stack Development training at ${kb.training[0].organization}, he has worked with backend development, database integration, API development, and frontend technologies. His QSpiders training is ongoing and is not professional employment.\n\nAs a fresher, he demonstrates a willingness to learn, improve his technical skills, solve problems, and contribute to a development team. His profile also records a problem-solving mindset and adaptability. He is seeking his first full-time software development opportunity.`,

        highestQualification: (kb) => `${kb.personal.educationStatus}.`,
        btechCollege: (kb) => `${kb.education[0].degree} was completed at ${kb.education[0].institution}.`,
        btechCgpa: (kb) => `${kb.education[0].scoreValue}.`,
        btechDuration: (kb) => `${kb.education[0].duration}.`,
        diploma: (kb) => {
            const item = kb.education.find((entry) => entry.id === "diploma-ce");
            return `Yes. Om completed a ${item.degree} at ${item.institution} (${item.duration}; ${item.scoreLabel}: ${item.scoreValue}; ${item.board}).`;
        },
        diplomaScore: (kb) => {
            const item = kb.education.find((entry) => entry.id === "diploma-ce");
            return `${item.scoreValue}.`;
        },
        diplomaYear: (kb) => {
            const item = kb.education.find((entry) => entry.id === "diploma-ce");
            return `Om completed his diploma in ${item.duration}.`;
        },
        sscPercentage: (kb) => {
            const item = kb.education.find((entry) => entry.id === "ssc");
            return `${item.scoreValue}.`;
        },
        university: (kb) => `${kb.education[0].university}, also known as Nagpur University.`,
        educationStream: () => "Computer Science and Engineering.",

        programmingLanguages: (kb) => `${list(kb.skills.programmingLanguages)}.`,
        javaSkill: javaKnowledge,
        springBootSkill: () => "Yes. Spring Boot is included in Om's backend skills, training, and the Hotel Management System project.",
        reactSkill: () => "Yes. React.js is listed in Om's frontend skills, training, and the AI Exam Question Paper Generator project.",
        sqlSkill: () => "Yes. SQL is included in Om's programming skills, training, and database work.",
        databases: (kb) => `${list(kb.skills.databases)}.`,
        hibernateSkill: () => "Yes. Hibernate is listed in Om's backend skills, training, and Hotel Management System project.",
        jpaSkill: () => "Yes. Spring Data JPA is listed in Om's backend skills, training, and Hotel Management System project.",
        restSkill: () => "Yes. REST APIs are included in Om's skills, training, and project work.",
        jwtSkill: () => "Yes. JWT is included in Om's backend skills, training, and Hotel Management System project.",
        htmlCssSkill: () => "Yes. HTML and CSS are included in Om's frontend skills and portfolio projects.",
        javascriptSkill: () => "Yes. Om lists JavaScript ES6+ among his programming and frontend skills.",
        gitSkill: () => "Yes. Git and GitHub are listed among Om's development tools and public profiles.",
        postmanSkill: () => "Yes. Postman is listed among Om's tools and is used for API testing in the Hotel Management System project.",
        dsaSkill: () => "Data Structures and Algorithms are listed among Om's core concepts and learning areas.",
        javaConceptSkills: javaKnowledge,
        typescriptSkill: () => "Yes. TypeScript is included in Om's listed programming languages.",
        tools: (kb) => `${list(kb.skills.tools)}, Maven, and Postman.`,
        springSecuritySkill: () => "Yes. Spring Security is included in Om's Java full-stack training and backend skills.",
        primaryStack: (kb) =>
            "Java, Spring Boot, Spring Data JPA, Hibernate, React.js, JavaScript, SQL, and REST APIs.",

        trainingStatus: (kb) =>
            `Yes. Om is a ${kb.training[0].title} at ${kb.training[0].organization} (${kb.training[0].duration}). This is ${kb.training[0].classification.toLowerCase()}.`,
        trainingStart: (kb) => `Om's ${kb.training[0].organization} training started in June 2025.`,
        trainingTechnologies: (kb) => `${list(kb.training[0].technologies)} and related full-stack concepts.`,
        trainingEmployment: (kb) =>
            `No. ${kb.training[0].organization} is Java Full Stack Development training. It is not full-time employment or professional work experience.`,
        certifications: (kb) => `The portfolio lists: ${certificationList(kb)}. Each item's completion status is shown in parentheses.`,
        qspidersCertification: (kb) => {
            const item = kb.certifications.find((entry) => entry.id === "qspiders-ongoing");
            return `It is listed as ${item.status}, not completed.`;
        },
        accentureSimulation: (kb) => {
            const item = kb.certifications.find((entry) => entry.id === "accenture-forage");
            return `Om completed the ${item.name}. The portfolio does not document specific deliverables or results from the simulation.`;
        },

        projectCount: (kb) =>
            `The portfolio lists ${kb.projects.length} main projects: ${kb.projects.map((project) => project.name).join("; ")}. ${kb.additionalProjects.map((project) => `${project.name} is an additional project.`).join(" ")}`,
        springBootProject: () => `The ${projectsByTechnology({ projects: [{ name: "Hotel Management System", technologies: ["Spring Boot"] }], additionalProjects: [] }, "Spring Boot").join(", ")} uses Spring Boot. The PBAS knowledge base also describes a planned optional Spring Boot migration, not a completed migration.`,
        firebaseProject: () => "DabbaWala uses Firebase Authentication and Firebase Realtime Database.",
        androidProjects: () => "DabbaWala and PC Remote System are the documented Android projects; both use Java and Android Studio.",
        reactProject: () => "The AI Exam Question Paper Generator uses React.js. The knowledge base does not list a completed React version of PBAS.",
        phpProject: () => "The PBAS web application uses PHP and MySQL.",
        tcpProject: () => "PC Remote System uses TCP/IP communication between a Java Android client and a Java PC server over a local network.",
        ragProject: () => "The AI Personal Doctor research project explores RAG with LLMs, Ollama, and a vector database. It is not documented as a medically validated or production clinical system.",
        swingProject: () => "Healthcare Management System uses Java Swing, JFrame, and MySQL.",
        hotelProject: () => "Hotel Management System is the project related to hotel management. Its listed stack includes Spring Boot, Spring Data JPA, Hibernate, MySQL, REST APIs, Maven, Postman, and JWT.",
        foodProject: () => "DabbaWala is an Android mess-management and tiffin-delivery application.",
        backendProjects: (kb) => {
            const projects = [...kb.projects, ...kb.additionalProjects]
                .filter((project) => /backend|api|php|spring boot|rest/i.test(`${project.category} ${project.technologies.join(" ")}`))
                .map((project) => project.name);
            return `Relevant documented examples include ${projects.join("; ")}. This describes technologies and project categories, not employment experience.`;
        },
        networkingProject: () => "PC Remote System demonstrates TCP/IP client-server communication over local Wi-Fi or a mobile hotspot.",

        javaDefinition: () => "Java is a class-based, object-oriented programming language. Java source code is compiled to bytecode that can run on a Java Virtual Machine (JVM).",
        oop: () => "Object-Oriented Programming organizes software around objects and classes. Its commonly taught principles are encapsulation, inheritance, polymorphism, and abstraction.",
        jvm: () => "JVM stands for Java Virtual Machine. It executes Java bytecode.",
        jdk: () => "JDK stands for Java Development Kit. It includes tools used to develop and compile Java applications, along with a runtime.",
        jre: () => "JRE stands for Java Runtime Environment. It provides the components needed to run Java applications, including a JVM and supporting libraries.",
        jdkJreJvm: () => "The JDK provides Java development tools, the JRE provides the runtime libraries and environment, and the JVM executes bytecode. In modern Java distributions, JRE packaging may differ from older standalone releases.",
        inheritance: () => "Inheritance lets a class derive from another class and reuse accessible behavior, with Java classes supporting single class inheritance.",
        polymorphism: () => "Polymorphism lets the same interface or method call represent different behavior. In Java, common forms include method overloading and method overriding.",
        encapsulation: () => "Encapsulation groups data and behavior in a class and controls access to internal state, commonly through access modifiers and methods.",
        abstraction: () => "Abstraction exposes essential behavior while hiding implementation details, commonly using interfaces and abstract classes.",
        abstractInterface: () => "An abstract class can hold instance state, constructors, and implemented methods; a Java interface defines a contract and can also declare default, static, and private methods. A class can implement multiple interfaces but extend only one class.",
        arrayListLinkedList: () => "ArrayList is array-backed and offers efficient indexed access; LinkedList uses linked nodes and has different insertion, deletion, and access costs. The better choice depends on the operations and workload.",
        hashMap: () => "HashMap stores key-value pairs and uses hashing for efficient average-case lookup. It does not guarantee iteration order.",
        exceptionHandling: () => "Exception handling manages exceptional conditions using try, catch, finally, throw, and throws so applications can handle or propagate errors deliberately.",
        multithreading: () => "Multithreading allows multiple threads of execution within one process. Shared mutable data requires careful synchronization to avoid race conditions.",
        streamApi: () => "The Java Stream API supports declarative processing of data sequences with operations such as filter, map, and reduce. A stream is not itself a collection.",
        lambda: () => "A lambda expression is a concise way to provide an implementation of a functional interface, often used with collections and the Stream API.",
        springBootDefinition: () => "Spring Boot simplifies Spring application setup through auto-configuration, starter dependencies, and embedded server support.",
        dependencyInjection: () => "Dependency injection supplies an object's dependencies from outside the object instead of having it construct them directly. It reduces coupling and supports testing.",
        hibernateDefinition: () => "Hibernate is an object-relational mapping framework that maps Java objects to relational database structures. It is also a widely used implementation of JPA.",
        jpaDefinition: () => "JPA, the Java Persistence API, is a specification for object-relational mapping and persistence in Java applications.",
        jpaHibernate: () => "JPA is a persistence specification; Hibernate is an implementation that supports JPA and also provides additional ORM features.",
        restDefinition: () => "A REST-style API exposes resources over HTTP and uses methods such as GET, POST, PUT, PATCH, and DELETE according to the operation being performed.",
        jwtDefinition: () => "A JSON Web Token (JWT) is a compact, signed token format that can carry claims. Applications commonly use it in authentication flows, but must validate tokens and protect signing keys.",
        maven: () => "Maven is a Java build automation and dependency management tool that uses a project object model, commonly defined in a pom.xml file.",

        reactDefinition: () => "React is a JavaScript library for building component-based user interfaces.",
        component: () => "A component is a reusable unit of a user interface that can combine markup, presentation, and behavior.",
        props: () => "Props are inputs passed from a parent React component to a child. They are treated as read-only by the receiving component.",
        reactState: () => "State is data managed by a component that can change over time. Updating state can trigger a render.",
        useState: () => "useState is a React Hook that adds state to a function component and returns the current value plus an update function.",
        useEffect: () => "useEffect is a React Hook for synchronizing a component with external systems and for managing side effects. It is not needed for every render-derived calculation.",
        jsx: () => "JSX is a syntax extension used with JavaScript to describe UI markup. Tooling transforms it into JavaScript calls that create React elements.",
        virtualDom: () => "The Virtual DOM is a common conceptual description of React's in-memory UI representation. React compares render results and applies needed changes; it is not a literal browser DOM replacement.",
        tailwind: () => "Tailwind CSS is a utility-first CSS framework that provides composable utility classes for styling interfaces.",
        responsiveDesign: () => "Responsive design adapts a layout and content to different viewport sizes and input devices, commonly using flexible layouts, media queries, and scalable assets.",

        currentEmployment: (kb) => kb.personal.currentEmployment,
        joiningAvailability: (kb) => kb.personal.joiningAvailability,
        relocation: (kb) => kb.personal.relocationWillingness,
        preferredRoles: (kb) => `${list(kb.personal.preferredRoles)}.`,
        firstJob: (kb) => `Yes. ${kb.personal.careerObjective}`,
        employmentExperience: (kb) => `${kb.personal.careerLevel}. The portfolio does not list full-time professional employment; QSpiders is training, not employment.`,
        noticePeriod: (kb) => `${kb.personal.joiningAvailability} This is not a formal notice-period record.`,
        salary: () => "Om's expected salary is not available in the verified portfolio information. Please contact him directly.",
        backendRoles: (kb) => `Yes. ${kb.personal.preferredRoles.filter((role) => /java developer|backend/i.test(role)).join(" and ")} are among his preferred roles.`,
        fullStackInterest: (kb) => `Yes. ${kb.personal.profession} is his stated professional direction.`,
        resume: (kb) => `Use the portfolio resume link: [View / download Om's resume](${kb.personal.resumeUrl}).`,
        contact: (kb) => `Use the portfolio contact section, [LinkedIn](${kb.personal.links.linkedin}), or [GitHub](${kb.personal.links.github}).`,

        javaMotivation: (kb) => kb.personal.javaMotivation,
        javaCareer: (kb) => "Om is interested in object-oriented programming, backend development, enterprise applications, and building practical software solutions.",
        learningTechnologies: (kb) => `${list(kb.training[0].technologies)}, SQL, REST APIs, and related full-stack technologies.`,
        aiInterest: (kb) => "Yes. His portfolio includes an AI Exam Question Paper Generator and an AI Personal Doctor research project exploring Gemini AI, RAG, LLMs, Ollama, and vector databases.",
        codingPractice: (kb) => `LeetCode is one of Om's public coding profiles: [${kb.personal.links.leetcode}](${kb.personal.links.leetcode}).`,
        learningApproach: (kb) => kb.personal.learningApproach,

        github: (kb) => `[${kb.personal.links.github}](${kb.personal.links.github})`,
        linkedin: (kb) => `[${kb.personal.links.linkedin}](${kb.personal.links.linkedin})`,
        leetcode: (kb) => `[${kb.personal.links.leetcode}](${kb.personal.links.leetcode})`,
        credly: (kb) => `[${kb.personal.links.credly}](${kb.personal.links.credly})`,
        projectLinks: (kb) => `Explore the Projects section of the portfolio or [Om's GitHub profile](${kb.personal.links.github}).`,

        shortSummary: (kb) => `${kb.personal.name} is a ${kb.personal.careerLevel} ${kb.personal.profession} with a 2026 B.Tech in Computer Science and Engineering. His portfolio highlights Java, Spring Boot, React.js, SQL, and project-based development.`,
        recruiterSummary: (kb) => [
            `**Recruiter Snapshot — ${kb.personal.name}**`,
            `- **Profile:** ${kb.personal.profession} (${kb.personal.careerLevel})`,
            `- **Objective:** ${kb.personal.careerObjective}`,
            `- **Education:** ${kb.education.map((item) => `${item.degree} (${item.duration}, ${item.scoreLabel}: ${item.scoreValue})`).join("; ")}`,
            `- **Training:** ${kb.training[0].title} at ${kb.training[0].organization} (${kb.training[0].classification})`,
            `- **Skills:** ${list(kb.skills.programmingLanguages)}, ${list(kb.skills.backend)}, ${list(kb.skills.frontend)}, and ${list(kb.skills.databases)}`,
            `- **Projects:** ${kb.projects.map((project) => project.name).join("; ")}`,
            `- **Resume:** [View / download](${kb.personal.resumeUrl})`
        ].join("\n"),
        detailedSummary: (kb) => `${kb.personal.summary}\n\n**Education:** ${kb.education.map((item) => `${item.degree} at ${item.institution} (${item.duration}; ${item.scoreLabel}: ${item.scoreValue})`).join("; ")}\n\n**Training:** ${kb.training[0].title} at ${kb.training[0].organization} (${kb.training[0].classification}).\n\n**Project areas:** ${kb.projects.map((project) => project.category).join(", ")}.`,
        roleFit: (kb) => `The portfolio documents entry-level Java full-stack training, skills in ${list(kb.skills.backend)}, and projects including Hotel Management System and PBAS. These provide relevant project-based evidence for an entry-level role; they are not a claim of professional employment experience.`,
        comparePbasHotel: (kb) => {
            const pbas = kb.projects.find((project) => project.id === "pbas");
            const hotel = kb.projects.find((project) => project.id === "hotel-ms");
            return `**PBAS:** ${pbas.summary} Technologies: ${list(pbas.technologies)}.\n\n**Hotel Management System:** ${hotel.summary} Technologies: ${list(hotel.technologies)}.\n\nBoth involve data-backed application logic; the first is a PHP/MySQL appraisal web application, while the second is a Spring Boot REST API project.`;
        },
        compareDabbaHotel: (kb) => {
            const dabba = kb.projects.find((project) => project.id === "dabbawala");
            const hotel = kb.projects.find((project) => project.id === "hotel-ms");
            return `**DabbaWala:** ${dabba.summary} Technologies: ${list(dabba.technologies)}.\n\n**Hotel Management System:** ${hotel.summary} Technologies: ${list(hotel.technologies)}.\n\nDabbaWala is an Android client with Firebase and MySQL-backed REST services; Hotel Management System is a Spring Boot backend/API project.`;
        },
        frontendProjects: (kb) => {
            const names = [...kb.projects, ...kb.additionalProjects]
                .filter((project) => /react|html|javascript|swing/i.test(project.technologies.join(" ")))
                .map((project) => project.name);
            return `Projects with documented user-interface technologies include ${names.join("; ")}.`;
        },
        databaseProjects: (kb) => {
            const names = [...kb.projects, ...kb.additionalProjects]
                .filter((project) => /mysql|firebase|database/i.test(project.technologies.join(" ")))
                .map((project) => project.name);
            return `Projects with documented database technologies include ${names.join("; ")}.`;
        },
        aiProjects: (kb) =>
            kb.projects.filter((project) => /AI|LLM|research/i.test(`${project.category} ${project.name}`))
                .map((project) => `${project.name}: ${project.summary}`)
                .join("\n\n"),
        projectTechnologyOverview: (kb) =>
            [...kb.projects, ...kb.additionalProjects]
                .map((project) => `- **${project.name}:** ${list(project.technologies)}`)
                .join("\n"),

        frontendBackend: () => "Frontend development covers the interface and interactions users see in a client. Backend development handles server-side logic, data access, and APIs. A full application connects the two.",
        springApiFlow: () => "A typical Spring Boot REST request enters through a controller, is validated and passed to a service for business logic, then to a repository for persistence. The response is mapped to an HTTP status and JSON body. Exact layering varies by application.",
        reactApi: () => "A React interface can send HTTP requests to backend endpoints, commonly using fetch or a client library. The backend validates and processes the request, returns a status and data (often JSON), and the UI updates from that result. This is a general explanation, not a claim about a specific Om project.",
        normalization: () => "Database normalization organizes relational data to reduce unnecessary duplication and update anomalies. The appropriate normal form depends on the data model and requirements.",
        sqlJoin: () => "An SQL JOIN combines rows from tables using a related column or join condition. Common forms include INNER JOIN and LEFT JOIN.",
        sqlNoSql: () => "SQL databases commonly use relational tables and structured schemas; NoSQL is a broad group of non-relational data stores with different data models. Neither is universally better—the choice depends on consistency, query, and scaling needs.",
        authentication: () => "Authentication verifies the identity of a user or system, for example by validating credentials or a token.",
        authorization: () => "Authorization determines what an authenticated identity is allowed to access or do.",
        authnAuthz: () => "Authentication answers “who are you?”; authorization answers “what are you allowed to do?” Authentication establishes identity, while authorization applies permissions.",
        apiTesting: () => "API testing checks endpoint behavior, inputs, outputs, status codes, validation, and error cases. Tools such as Postman can help send and inspect requests.",
        mvc: () => "MVC separates an application into Model (data/domain), View (presentation), and Controller (request or interaction handling). Exact boundaries differ by framework.",
        layeredArchitecture: () => "Layered architecture separates responsibilities—commonly presentation/controller, service/business logic, and data-access/repository layers—to improve organization and testability.",
        crud: () => "CRUD stands for Create, Read, Update, and Delete—the basic operations commonly performed on stored records.",
        putPatch: () => "PUT generally replaces a resource representation and is intended to be idempotent; PATCH applies a partial modification. Actual API semantics depend on the endpoint contract.",
        getPost: () => "GET requests retrieve a representation and should not change server state. POST submits data for processing or resource creation and is generally not idempotent by default.",
        json: () => "JSON (JavaScript Object Notation) is a text format for structured data using objects, arrays, strings, numbers, booleans, and null.",
        ragDefinition: () => "Retrieval-Augmented Generation retrieves relevant source material and supplies it as context to a language model before generation. Om's AI Personal Doctor entry is a research project; no medical validation or clinical accuracy is claimed.",
        llmTraditional: () => "An LLM generates language using patterns learned from data and prompt context, while a traditional application usually follows explicitly programmed rules and workflows. LLM outputs can be uncertain, so they often require validation and grounding.",
        embedding: () => "A vector embedding is a numeric representation of data, such as text, that can capture semantic relationships and support similarity search.",
        vectorDatabase: () => "A vector database stores vector embeddings and supports similarity retrieval, often with metadata filters. It can provide relevant context to a retrieval-augmented system.",
        promptEngineering: () => "Prompt engineering is the practice of structuring instructions and context to guide a generative model toward a useful response. It does not guarantee factual correctness.",
        firebaseAuth: () => "Firebase Authentication is a service that manages user identity and authentication flows. DabbaWala lists it as part of its authentication stack.",
        firebaseRealtimeDatabase: () => "Firebase Realtime Database is a cloud-hosted NoSQL database that synchronizes data in real time. DabbaWala lists it alongside MySQL and REST APIs.",
        tcpIp: () => "TCP/IP is a suite of networking protocols. TCP provides ordered, reliable byte-stream transport between endpoints; IP routes packets between network addresses.",
        clientServer: () => "Client-server architecture has a client initiate requests and a server provide services or resources. PC Remote System documents an Android client communicating with a Java PC server.",
        localVsCloud: () => "Local-network communication uses devices reachable on the same local network and may work without internet access. Cloud communication uses remote internet-hosted services. PC Remote System is documented as local-network based, without cloud communication.",
        git: () => "Git is a distributed version control system for recording and managing changes to files over time.",
        gitGithub: () => "Git is the version-control software; GitHub is an online platform for hosting Git repositories and collaborating on them."
    };

    const projectNames = {
        pbas: ["PBAS", "Performance Based Appraisal System", "appraisal system"],
        dabbawala: ["DabbaWala", "Dabba Wala", "tiffin project", "mess management"],
        "pc-remote": ["PC Remote System", "PC Remote", "remote PC"],
        "healthcare-ms": ["Healthcare Management System", "healthcare system"],
        "hotel-ms": ["Hotel Management System", "hotel system"],
        "ai-exam-generator": ["AI Exam Question Paper Generator", "AI Exam Generator"],
        "ai-personal-doctor": ["AI Personal Doctor", "AI Personal Doctor Research Project"],
        safeguard: ["SafeGuard", "Safe Guard", "Personal Safety website"]
    };

    const projectQuestionKinds = [
        ["overview", (project) => `What is ${project.name}?`, (project) => `**${project.name}** — ${project.summary}\n\n**Technologies:** ${list(project.technologies)}.`],
        ["purpose", (project) => `Why was ${project.name} developed?`, (project) => project.whyCreated || "The portfolio does not document a more specific reason for this project."],
        ["problem", (project) => `What problem does ${project.name} solve?`, (project) => project.problemSolved],
        ["technologies", (project) => `Which technologies were used for ${project.name}?`, (project) => `The listed technologies are ${list(project.technologies)}.`],
        ["architecture", (project) => `How does ${project.name} work?`, (project) => project.architectureAndWorkflow],
        ["features", (project) => `What features does ${project.name} have?`, (project) => project.keyFeatures.length ? project.keyFeatures.map((feature) => `- ${feature}`).join("\n") : "The portfolio does not list verified features for this project."],
        ["challenge", (project) => `What challenges did Om face in ${project.name}?`, (project) => project.challenges || "The portfolio does not document a verified challenge for this project."],
        ["learning", (project) => `What did Om learn from ${project.name}?`, (project) => project.learnings || "The portfolio does not document a verified learning outcome for this project."],
        ["improvement", (project) => `What improvements could be made to ${project.name}?`, (project) => project.improvements || "The portfolio does not document a verified improvement plan for this project."]
    ];

    function getProjectFollowUps(project) {
        const suggestions = [...(project.followUps || [])];
        for (const suggestion of followUps.projects) {
            if (suggestions.length >= 3) break;
            if (!suggestions.includes(suggestion)) suggestions.push(suggestion);
        }
        return suggestions.slice(0, 3);
    }

    function createProjectQuestions(kb) {
        return [...kb.projects, ...(kb.additionalProjects || [])].flatMap((project) => {
            const names = projectNames[project.id] || [project.name];
            return projectQuestionKinds.map(([kind, makeQuestion, getAnswer]) => ({
                id: `project_${project.id}_${kind}`,
                category: "project",
                mode: "project",
                topic: "project",
                projectId: project.id,
                question: makeQuestion(project),
                keywords: names.map((name) =>
                    makeQuestion(project).replace(project.name, name)
                ),
                answer: getAnswer(project, kb),
                followUps: getProjectFollowUps(project)
            }));
        });
    }

    const projectFactDefinitions = [
        ["pbas_excel_purpose", "pbas", "What was the purpose of the PBAS Excel prototype?", ["pbas excel prototype purpose", "purpose of the excel version"], (project) => `The prototype was created in ${project.excelPrototype.application} to structure appraisal data and validate criteria-based score calculations.`],
        ["pbas_excel_formulas", "pbas", "Which Excel formulas were used in PBAS?", ["pbas excel formulas", "formulas in appraisal spreadsheet"], (project) => `The documented formulas are ${list(project.excelPrototype.formulas)}.`],
        ["pbas_criteria", "pbas", "What are Criteria I, II, and III in PBAS?", ["pbas criteria one two three", "criteria i ii iii"], (project) => project.criteriaNote],
        ["pbas_api_score", "pbas", "What is API score calculation in PBAS?", ["pbas api score", "api score calculation"], (project) => `${project.problemSolved} The exact scoring rules are not enumerated in the available knowledge base.`],
        ["pbas_admin", "pbas", "What is the role of admin verification in PBAS?", ["admin verification pbas", "pbas administrator verification"], (project) => `Admin verification is planned; it is not described as a completed workflow. ${project.architectureAndWorkflow}`],
        ["pbas_versions", "pbas", "Is PBAS an Excel-based or web-based project?", ["pbas excel or web", "pbas web application"], (project) => `PBAS has an ${project.excelPrototype.application} prototype and a web application built with PHP and MySQL. The Excel prototype and web implementation are distinct.`],
        ["pbas_react", "pbas", "Is a React version of PBAS available?", ["pbas react version", "react pbas implementation"], (project) => project.reactVersionStatus],
        ["dabbawala_platform", "dabbawala", "Is DabbaWala a web or Android application?", ["dabbawala platform", "is tiffin app android"], (project) => `${project.summary} It is an Android application.`],
        ["dabbawala_firebase", "dabbawala", "How is Firebase Realtime Database used in DabbaWala?", ["dabbawala firebase database usage", "firebase realtime role in tiffin app"], (project) => project.architectureAndWorkflow],
        ["dabbawala_mysql", "dabbawala", "What is the role of MySQL in DabbaWala?", ["dabbawala mysql role", "mysql tiffin app"], (project) => project.architectureAndWorkflow],
        ["dabbawala_xampp", "dabbawala", "What is XAMPP's role in DabbaWala?", ["xampp in dabbawala", "xampp tiffin app"], (project) => `The project lists XAMPP alongside MySQL and REST APIs. The portfolio does not document more detailed deployment configuration.`],
        ["dabbawala_schedule", "dabbawala", "How does tiffin scheduling work in DabbaWala?", ["dabbawala tiffin scheduling", "meal scheduling workflow"], (project) => `The app supports tiffin scheduling and meal preference customization. The exact scheduling steps are not specified in the portfolio. ${project.summary}`],
        ["dabbawala_subscription", "dabbawala", "What is subscription management in DabbaWala?", ["dabbawala subscription management", "tiffin subscription"], (project) => `Subscription management and billing are listed features. The portfolio does not document their detailed business rules.`],
        ["dabbawala_customization", "dabbawala", "What customization options does DabbaWala support?", ["dabbawala meal customization", "tiffin meal preferences"], (project) => "The documented customization is meal preference customization; additional options are not specified in the portfolio."],
        ["dabbawala_admin", "dabbawala", "What is the role of the DabbaWala admin dashboard?", ["dabbawala admin dashboard", "mess admin panel"], (project) => `An admin dashboard for mess operations is listed as a key feature. Specific screens and permissions are not documented. ${project.summary}`],
        ["pc_remote_connection", "pc-remote", "How does Android communicate with the PC in PC Remote System?", ["pc remote android client pc server", "how does remote pc connect"], (project) => project.architectureAndWorkflow],
        ["pc_remote_internet", "pc-remote", "Does PC Remote System require an internet connection?", ["pc remote internet required", "remote pc offline"], () => "No internet or cloud service is documented as required. The Android client and PC server communicate over a local Wi-Fi network or mobile hotspot."],
        ["pc_remote_wifi", "pc-remote", "Does PC Remote System work through local Wi-Fi?", ["pc remote local wifi", "remote pc wifi"], (project) => project.architectureAndWorkflow],
        ["pc_remote_hotspot", "pc-remote", "Can a mobile hotspot be used with PC Remote System?", ["pc remote mobile hotspot", "remote pc hotspot"], (project) => project.architectureAndWorkflow],
        ["pc_remote_roles", "pc-remote", "What are the Android client and PC server roles?", ["pc remote client role server role", "android client desktop server"], (project) => project.architectureAndWorkflow],
        ["pc_remote_cloud", "pc-remote", "Does PC Remote System use cloud services?", ["pc remote cloud", "remote pc cloud server"], () => "No. The project is documented as direct TCP/IP communication over a local Wi-Fi network or hotspot, without cloud-based communication."],
        ["pc_remote_http", "pc-remote", "Does PC Remote System use HTTP APIs?", ["pc remote http api", "remote pc restful api"], () => "No. The project uses TCP/IP socket communication and is documented as not using HTTP APIs."],
        ["pc_remote_security", "pc-remote", "Is communication encrypted in PC Remote System?", ["pc remote encryption", "is remote pc secure"], (project) => project.securityNote],
        ["pc_remote_package", "pc-remote", "What is the PC Remote Android package name?", ["pc controller package name", "com example pc controller"], (project) => `The documented Android package is \`${project.packageName}\`.`],
        ["healthcare_modules", "healthcare-ms", "Which modules are included in Healthcare Management System?", ["healthcare system modules", "patient doctor modules"], () => "The verified details only identify a Java Swing/JFrame desktop application with MySQL storage. Specific modules are not documented, so HARUI cannot confirm them."],
        ["ai_exam_gemini", "ai-exam-generator", "What is the role of Gemini AI in the exam paper generator?", ["gemini role in exam generator", "ai exam question generation"], (project) => `${project.summary} The portfolio does not document a specific model configuration or generation algorithm.`],
        ["ai_doctor_safety", "ai-personal-doctor", "Is AI Personal Doctor clinically validated?", ["ai doctor medical validation", "clinical accuracy of personal doctor"], () => "No clinical validation or medical accuracy is documented. The portfolio describes AI Personal Doctor as a research project exploring RAG, local LLMs, Ollama, and a vector database; it should not be presented as medical advice or a validated clinical system."]
    ];

    function createSpecificProjectQuestions(kb) {
        const projects = new Map(
            [...kb.projects, ...(kb.additionalProjects || [])]
                .map((project) => [project.id, project])
        );
        return projectFactDefinitions.map(([id, projectId, question, keywords, getAnswer]) => {
            const project = projects.get(projectId);
            return {
                id: `project_fact_${id}`,
                category: "project",
                mode: "project",
                topic: "project",
                projectId,
                question,
                keywords,
                answer: getAnswer(project, kb),
                followUps: getProjectFollowUps(project)
            };
        });
    }

    function create(kb) {
        const questions = rows.map(([id, category, mode, question, keywords, answerKey]) => {
            const answerBuilder = answers[answerKey];
            if (!answerBuilder) {
                throw new Error(`Missing answer builder for ${id}: ${answerKey}`);
            }
            return {
                id,
                category,
                mode,
                topic: category === "personal" ? "about" : category,
                question,
                keywords,
                answer: answerBuilder(kb),
                followUps: followUps[category] || followUps.personal
            };
        });

        return {
            coreQuestionCount: rows.length,
            questions: questions
                .concat(createProjectQuestions(kb))
                .concat(createSpecificProjectQuestions(kb))
        };
    }

    return { create };
});
