(function (root, factory) {
    const engine = factory();

    if (typeof module === "object" && module.exports) {
        module.exports = engine;
    } else {
        root.HARUI_ENGINE = engine;
    }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
    "use strict";

    const PROJECT_ALIASES = {
        pbas: [
            "pbas",
            "performance based appraisal",
            "appraisal system",
            "faculty appraisal"
        ],
        dabbawala: [
            "dabbawala",
            "dabba wala",
            "tiffin",
            "mess management",
            "tiffin delivery"
        ],
        "pc-remote": [
            "pc remote",
            "remote pc",
            "remote control system",
            "tcp ip remote"
        ],
        "healthcare-ms": [
            "healthcare management",
            "health care management",
            "healthcare system"
        ],
        "hotel-ms": [
            "hotel management",
            "hotel system",
            "hotel project",
            "hotel management project"
        ],
        "ai-exam-generator": [
            "ai exam",
            "exam question paper generator",
            "question paper generator"
        ],
        "ai-personal-doctor": [
            "ai personal doctor",
            "personal doctor research",
            "retrieval augmented generation",
            "large language model",
            "local llm",
            "rag",
            "ollama",
            "vector database"
        ],
        safeguard: [
            "safeguard",
            "safe guard",
            "personal safety",
            "emergency preparedness"
        ]
    };

    const TECHNOLOGY_SYNONYMS = {
        "JavaScript": ["js", "javascript"],
        "React.js": ["react", "reactjs"],
        "Spring Boot": ["spring", "springboot"],
        "Spring Data JPA": ["jpa"],
        "Java TCP/IP Networking": ["tcp/ip", "tcp ip", "socket programming"],
        "MySQL": ["mysql"],
        "PostgreSQL": ["postgres", "postgresql"],
        "REST APIs": ["rest", "rest api", "rest apis"],
        "Object-Oriented Programming (OOP)": ["oop", "object oriented programming"],
        "Data Structures and Algorithms": ["dsa", "data structures", "algorithms"]
    };

    const GREETING_RE = /^(?:hi|hello|hey|good morning|good afternoon|good evening)(?:[!. ]*)$/i;
    const FAREWELL_RE = /^(?:bye|goodbye|see you|talk later|thanks|thank you)(?:[!. ]*)$/i;
    const CONTINUATION_RE =
        /^(?:(?:and|also|but)\s+)?(?:tell me more|more|go on|continue|what about (?:it|that|this)|how about (?:it|that|this)|explain (?:more|that|it)|what does (?:it|that) mean|how does (?:it|that) work|its (?:features|architecture|technology|tech stack)|their (?:features|architecture|technology|tech stack))[\s?.!]*$/i;
    const SPELLING_CORRECTIONS = {
        dabbawla: "dabbawala",
        educaton: "education",
        experiance: "experience",
        javascrip: "javascript",
        javasript: "javascript",
        qspider: "qspiders",
        reloction: "relocation",
        skils: "skills",
        springboot: "spring boot",
        tecnologies: "technologies",
        tecnology: "technology"
    };
    const QUESTION_STOP_WORDS = new Set(
        "a about an and are as at can did do does for from give has have he her his how i in is it me my of om on or the tell their them this to was were what when where which who why with".split(" ")
    );

    function normalize(value) {
        const normalized = String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9+#./-]+/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        return normalized
            .split(" ")
            .map((word) => SPELLING_CORRECTIONS[word] || word)
            .join(" ");
    }

    function getAllProjects(kb) {
        return [...kb.projects, ...(kb.additionalProjects || [])];
    }

    function getQuestionTokens(value) {
        return normalize(value)
            .split(" ")
            .filter((token) => token.length > 1 && !QUESTION_STOP_WORDS.has(token));
    }

    function isOneEditApart(first, second) {
        if (first === second) return true;
        if (Math.abs(first.length - second.length) > 1) return false;

        let firstIndex = 0;
        let secondIndex = 0;
        let edits = 0;

        while (firstIndex < first.length && secondIndex < second.length) {
            if (first[firstIndex] === second[secondIndex]) {
                firstIndex += 1;
                secondIndex += 1;
                continue;
            }

            edits += 1;
            if (edits > 1) return false;
            if (first.length > second.length) {
                firstIndex += 1;
            } else if (second.length > first.length) {
                secondIndex += 1;
            } else {
                firstIndex += 1;
                secondIndex += 1;
            }
        }

        return edits + (firstIndex < first.length || secondIndex < second.length ? 1 : 0) <= 1;
    }

    function findQuestionBankPhraseMatch(query, questionBank) {
        const entries = questionBank && questionBank.questions;
        if (!Array.isArray(entries) || !entries.length) return null;

        const normalizedQuery = normalize(query);
        for (const entry of entries) {
            const exactPhrases = [entry.question, ...(entry.keywords || [])];
            if (exactPhrases.some((phrase) => normalize(phrase) === normalizedQuery)) {
                return entry;
            }
        }
        return null;
    }

    function findQuestionBankFallbackMatch(query, questionBank) {
        const entries = questionBank && questionBank.questions;
        if (!Array.isArray(entries) || !entries.length) return null;

        const queryTokens = Array.from(new Set(getQuestionTokens(query)));
        if (queryTokens.length < 2) return null;

        let bestEntry = null;
        let bestScore = 0;
        let tiedBest = false;

        for (const entry of entries) {
            const entryTokens = Array.from(new Set(
                getQuestionTokens(`${entry.question} ${(entry.keywords || []).join(" ")}`)
            ));
            let matchedTokens = 0;

            for (const token of queryTokens) {
                if (entryTokens.some((candidate) =>
                    candidate === token ||
                    (token.length >= 5 && candidate.length >= 5 && isOneEditApart(token, candidate))
                )) {
                    matchedTokens += 1;
                }
            }

            if (matchedTokens < 2) continue;
            const queryCoverage = matchedTokens / queryTokens.length;
            const entryCoverage = matchedTokens / Math.max(entryTokens.length, 1);
            const score = queryCoverage * 0.75 + entryCoverage * 0.25;
            if (queryCoverage < 0.7 || score < 0.68) continue;

            if (score > bestScore + 0.015) {
                bestEntry = entry;
                bestScore = score;
                tiedBest = false;
            } else if (Math.abs(score - bestScore) <= 0.015) {
                tiedBest = true;
            }
        }

        return tiedBest ? null : bestEntry;
    }

    function containsPhrase(text, phrase) {
        const normalizedText = ` ${normalize(text)} `;
        const normalizedPhrase = normalize(phrase);
        return Boolean(
            normalizedPhrase &&
            normalizedText.includes(` ${normalizedPhrase} `)
        );
    }

    function containsTechnology(entry, technology) {
        return (
            containsPhrase(entry, technology) ||
            containsPhrase(technology, entry)
        );
    }

    function makeReply(reply, followUps, extras) {
        return {
            reply,
            followUps: (followUps || []).slice(0, 6),
            ...(extras || {})
        };
    }

    function getModeDefaultChips(mode, kb) {
        switch (mode) {
            case "project":
                return kb.projects
                    .slice(0, 5)
                    .map((project) => `Tell me about ${project.name}`);
            case "recruiter":
                return [
                    "Summarize Om's profile",
                    "What is his experience level?",
                    "Show his education",
                    "View resume",
                    "Contact Om"
                ];
            case "interview":
                return [
                    "What is OOP?",
                    "What is Spring Boot?",
                    "What is REST API?",
                    "Explain the Hotel Management System.",
                    "How does PC Remote System use TCP/IP?"
                ];
            case "career":
                return [
                    "What is Om's career objective?",
                    "What roles is he pursuing?",
                    "Tell me about his training",
                    "Show his skills"
                ];
            default:
                return kb.quickQuestions.slice(0, 6);
        }
    }

    function findProjectMatch(query, projects) {
        for (const project of projects) {
            const aliases = [
                project.name,
                project.id.replace(/-/g, " "),
                ...(PROJECT_ALIASES[project.id] || [])
            ];
            if (aliases.some((alias) => containsPhrase(query, alias))) {
                return project;
            }
        }
        return null;
    }

    function findTechnologyMatch(query, kb) {
        const knownTechnologies = new Set();
        Object.values(kb.skills).forEach((items) => {
            if (Array.isArray(items)) {
                items.forEach((item) => knownTechnologies.add(item));
            }
        });
        kb.training.forEach((training) => {
            (training.technologies || []).forEach((item) => knownTechnologies.add(item));
        });
        getAllProjects(kb).forEach((project) => {
            project.technologies.forEach((item) => knownTechnologies.add(item));
        });

        const orderedTechnologies = Array.from(knownTechnologies)
            .sort((a, b) => normalize(b).length - normalize(a).length);

        for (const technology of orderedTechnologies) {
            const aliases = [
                technology,
                ...(TECHNOLOGY_SYNONYMS[technology] || [])
            ];
            if (aliases.some((alias) => containsPhrase(query, alias))) {
                return technology;
            }
        }
        return null;
    }

    function detectIntent(query, kb) {
        if (/\b(contact|contact details|contact information|email|phone|github|linkedin|leetcode|credly|reach(?: out)?|how can .* contact)\b/i.test(query)) {
            return "contact";
        }
        if (/\b(why .*hire|hire (?:om|him)|why consider om|good hire|good candidate|hiring|job fit|suitable candidate|suitable for (?:this )?role)\b/i.test(query)) {
            return "hiring";
        }
        if (
            /\bjava\b/i.test(query) &&
            /\b(knowledge|skills?|concepts?|good|proficien(?:t|cy)|understand|know|strong)\b/i.test(query)
        ) {
            return "java";
        }
        if (/\b(resume|cv|curriculum vitae|download)\b/i.test(query)) return "resume";
        if (/\b(certification|certifications|certificate|certificates|credential|badge)\b/i.test(query)) return "certifications";
        if (/\b(training|trainee|qspiders|course|courses)\b/i.test(query)) return "training";
        if (/\b(education|degree|college|university|b\.?tech|diploma|cgpa|percentage|school)\b/i.test(query)) return "education";
        if (/\b(skill|skills|skillset|tech stack|technology stack|programming languages|technical background|technical skills)\b/i.test(query)) return "skills";
        if (/\bprojects?\b|\b(portfolio work|applications|apps|work samples)\b/i.test(query)) return "projects";
        if (/\b(interviews?|introduce yourself|tell me about yourself)\b/i.test(query)) return "interview";
        if (/\b(career|career objective|career goal|target role|next step|professional goal)\b/i.test(query)) return "career";
        if (/\b(recruiter|candidate|fresher|entry level|experience|employment|hiring)\b/i.test(query)) return "recruiter";
        if (/\b(who is om|about om|tell me about om|om naware|portfolio owner|professional background|introduction|introduce om|profile|summary)\b/i.test(query)) return "about";

        if (findTechnologyMatch(query, kb)) return "technology";
        return "unknown";
    }

    function listProjects(kb, query) {
        const technology = findTechnologyMatch(query, kb);
        const allProjects = getAllProjects(kb);
        const projects = technology
            ? allProjects.filter((project) =>
                project.technologies.some((item) =>
                    containsTechnology(item, technology)
                )
            )
            : allProjects;

        if (!projects.length) {
            return makeReply(
                `I don't find a project in the verified knowledge base that lists **${technology}**.`,
                getModeDefaultChips("project", kb),
                { topic: "projects" }
            );
        }

        const entries = projects.map((project, index) =>
            `${index + 1}. **${project.name}** — ${project.technologies.join(", ")}`
        );
        return makeReply(
            `The verified portfolio lists **${projects.length} ${projects.length === 1 ? "project" : "projects"}${technology ? ` using ${technology}` : ""}**:\n\n${entries.join("\n")}`,
            projects.slice(0, 4).map((project) => `Tell me about ${project.name}`),
            { topic: "projects" }
        );
    }

    function formatProject(project, query, mode, kb) {
        const q = normalize(query);
        const identity = `**${project.name}** (*${project.status}*)`;
        const technologyLine = `**Technologies:** ${project.technologies.join(", ")}`;

        if (
            project.id === "hotel-ms" &&
            /\b(explain|detail|detailed|overview)\b/.test(q)
        ) {
            const databaseTechnologies = project.technologies.filter((item) =>
                /mysql|spring data jpa|hibernate/i.test(item)
            );
            const restFeature = project.keyFeatures.find((item) => /restful api/i.test(item));
            const jwtFeature = project.keyFeatures.find((item) => /\bjwt\b/i.test(item));
            const sections = [
                `**Project overview:** ${project.summary}`,
                `**Problem statement:** ${project.problemSolved}`,
                technologyLine,
                `**Architecture:** ${project.architectureAndWorkflow}`,
                `**Features:**\n${project.keyFeatures.map((feature) => `- ${feature}`).join("\n")}`,
                `**Database integration:** ${databaseTechnologies.join(", ")} are listed in the stack; the documented architecture describes MySQL persistence through Hibernate and Spring Data JPA.`,
                `**REST API implementation:** ${restFeature || "REST API implementation is listed in the project knowledge base."}`,
                `**JWT security:** ${jwtFeature || "JWT security is listed in the project knowledge base."}`,
                `**What Om learned:** ${project.learnings}`
            ];
            return makeReply(
                `${identity}\n\n${sections.join("\n\n")}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(technology|technologies|tech stack|stack|language|database)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n${technologyLine}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(architecture|workflow|how does|how did|how it works|data flow)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n**Architecture & Workflow:** ${project.architectureAndWorkflow}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(feature|features|functionality|what does it do)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n**Summary:** ${project.summary}\n\n**Key Features:**\n${project.keyFeatures.map((feature) => `- ${feature}`).join("\n")}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(challenge|challenges|difficult|difficulty|problem faced)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n**Verified challenge:** ${project.challenges}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(learn|learning|learned|takeaway)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n**Documented learning:** ${project.learnings}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        if (/\b(improve|improvements|future|upgrade|next feature)\b/.test(q)) {
            return makeReply(
                `${identity}\n\n**Potential improvement recorded in the knowledge base:** ${project.improvements}`,
                project.followUps || getModeDefaultChips("project", kb),
                { topic: "project", projectId: project.id }
            );
        }

        const sections = [
            identity,
            project.summary,
            `**Problem solved:** ${project.problemSolved}`,
            technologyLine,
            `**Architecture & Workflow:** ${project.architectureAndWorkflow}`,
            `**Key Features:**\n${project.keyFeatures.map((feature) => `- ${feature}`).join("\n")}`
        ];

        if ((mode === "interview" || /\binterview\b/.test(q)) && project.challenges) {
            sections.push(`**Documented challenge:** ${project.challenges}`);
            sections.push(`**Documented learning:** ${project.learnings}`);
        } else if (project.challenges || project.learnings) {
            if (project.challenges) sections.push(`**Challenge:** ${project.challenges}`);
            if (project.learnings) sections.push(`**Learning:** ${project.learnings}`);
        }

        if (project.improvements) {
            sections.push(`**Potential improvement:** ${project.improvements}`);
        }

        return makeReply(
            sections.join("\n\n"),
            project.followUps || getModeDefaultChips("project", kb),
            { topic: "project", projectId: project.id }
        );
    }

    function formatSkills(kb, technology) {
        if (technology) {
            const categories = Object.entries(kb.skills)
                .filter(([, values]) =>
                    values.some((value) =>
                        containsTechnology(value, technology)
                    )
                )
                .map(([category]) => category.replace(/([A-Z])/g, " $1").trim());
            const projects = getAllProjects(kb)
                .filter((project) =>
                    project.technologies.some((item) =>
                        containsTechnology(item, technology)
                    )
                )
                .map((project) => project.name);
            const training = kb.training
                .filter((item) =>
                    (item.technologies || []).some((value) =>
                        containsTechnology(value, technology)
                    )
                )
                .map((item) => item.title);

            const evidence = [];
            if (categories.length) evidence.push(`**Listed skill area:** ${categories.join(", ")}`);
            if (training.length) evidence.push(`**Training:** ${training.join(", ")}`);
            if (projects.length) evidence.push(`**Projects listing this technology:** ${projects.join("; ")}`);

            return makeReply(
                evidence.length
                    ? `**${technology} — portfolio evidence**\n\n${evidence.join("\n\n")}`
                    : `**${technology}** is listed in the verified knowledge base.`,
                getModeDefaultChips("portfolio", kb),
                { topic: "skills" }
            );
        }

        const labels = {
            programmingLanguages: "Programming languages",
            frontend: "Frontend",
            backend: "Backend",
            databases: "Databases",
            tools: "Tools",
            coreConcepts: "Core concepts"
        };
        const lines = Object.entries(kb.skills).map(([category, items]) =>
            `- **${labels[category] || category}:** ${items.join(", ")}`
        );
        return makeReply(
            `**Verified technical skills:**\n\n${lines.join("\n")}`,
            getModeDefaultChips("portfolio", kb),
            { topic: "skills" }
        );
    }

    function formatEducation(kb) {
        const lines = kb.education.map((item) =>
            `- **${item.degree}** (${item.duration}) — ${item.institution}${item.university ? `; ${item.university}` : ""}${item.board ? `; ${item.board}` : ""}; **${item.scoreLabel}:** ${item.scoreValue}`
        );
        return makeReply(
            `**Education listed in the portfolio:**\n\n${lines.join("\n")}`,
            [
                "Tell me about his skills",
                "What certifications does he have?",
                "Tell me about his training"
            ],
            { topic: "education" }
        );
    }

    function formatCertifications(kb) {
        const lines = kb.certifications.map((item) => {
            const file = item.file ? ` ([View document](${item.file}))` : "";
            return `- **${item.name}** — ${item.issuer}; ${item.issuedDate}; ${item.status}${file}`;
        });
        return makeReply(
            `**Certificates and credentials in the knowledge base:**\n\n${lines.join("\n")}`,
            [
                "Show education details",
                "Tell me about his skills",
                "View resume"
            ],
            { topic: "certifications" }
        );
    }

    function formatTraining(kb) {
        const entries = kb.training.map((item) =>
            `**${item.title} — ${item.organization}** (${item.duration})\n\n${item.classification}\n\n${item.highlights.map((highlight) => `- ${highlight}`).join("\n")}`
        );
        return makeReply(
            `**Training recorded in the portfolio:**\n\n${entries.join("\n\n")}`,
            [
                "Show his skills",
                "How does his training relate to the projects?",
                "View resume"
            ],
            { topic: "training" }
        );
    }

    function formatAbout(kb) {
        const education = kb.education[0];
        const educationLine = education
            ? `\n\n**Education:** ${education.degree} at ${education.institution} (${education.duration}; ${education.scoreLabel}: ${education.scoreValue}).`
            : "";
        return makeReply(
            `**${kb.personal.name}** is an **${kb.personal.profession}** described in the portfolio as ${kb.personal.careerLevel}, based in ${kb.personal.location}.\n\n${kb.personal.summary}\n\n**Career objective:** ${kb.personal.careerObjective}${educationLine}`,
            [
                "Tell me about his skills",
                "Show me his projects",
                "What is his career objective?"
            ],
            { topic: "about" }
        );
    }

    function formatRecruiterSummary(kb) {
        const education = kb.education
            .map((item) => `${item.degree} (${item.duration}, ${item.scoreLabel}: ${item.scoreValue})`)
            .join("; ");
        const training = kb.training
            .map((item) => `${item.title} at ${item.organization} (${item.duration}; ${item.classification})`)
            .join("; ");
        const projects = getAllProjects(kb).map((project) => project.name);

        return makeReply(
            `**Recruiter Snapshot — ${kb.personal.name}**\n\n- **Profile:** ${kb.personal.profession} (${kb.personal.careerLevel})\n- **Objective:** ${kb.personal.careerObjective}\n- **Education:** ${education}\n- **Training:** ${training}\n- **Verified technical strengths:** ${kb.personal.summary}\n- **Portfolio projects:** ${projects.join("; ")}\n- **Resume:** [View / download PDF](${kb.personal.resumeUrl})\n- **Links:** [GitHub](${kb.personal.links.github}) · [LinkedIn](${kb.personal.links.linkedin}) · [Email](mailto:${kb.personal.email})`,
            [
                "Does his portfolio list full-time experience?",
                "Show his Java and Spring Boot skills",
                "Tell me about Hotel Management System",
                "Contact Om"
            ],
            { topic: "recruiter" }
        );
    }

    function formatCareer(kb) {
        const currentTraining = kb.training
            .map((item) => `${item.title} at ${item.organization} (${item.duration}; ${item.classification})`)
            .join("\n");
        return makeReply(
            `**Career direction from the verified portfolio**\n\n- **Current level:** ${kb.personal.careerLevel}\n- **Target profession:** ${kb.personal.profession}\n- **Objective:** ${kb.personal.careerObjective}\n- **Current learning:** ${currentTraining || "No training is listed."}\n- **Portfolio evidence:** ${kb.personal.summary}\n\nThe knowledge base does not provide verified employment history or measured career outcomes. For role-fit discussions, use the listed skills, education, training, and project details.`,
            [
                "Show his Java and Spring Boot skills",
                "Tell me about his training",
                "Show his projects",
                "View resume"
            ],
            { topic: "career" }
        );
    }

    function formatInterviewGuide(kb) {
        const questions = getAllProjects(kb)
            .flatMap((project) => project.followUps || [])
            .slice(0, 6)
            .map((question) => `- ${question}`);
        return makeReply(
            `**Interview Prep — portfolio-based prompts**\n\nThese prompts are drawn from the documented projects and their follow-up topics:\n\n${questions.join("\n")}\n\nFor answers, HARUI can summarize only the project architecture, technologies, challenges, and learnings recorded in the knowledge base.`,
            getModeDefaultChips("interview", kb),
            { topic: "interview" }
        );
    }

    function formatContact(kb, query) {
        const lines = [
            `- **Email:** [${kb.personal.email}](mailto:${kb.personal.email})`,
            `- **GitHub:** [${kb.personal.links.github}](${kb.personal.links.github})`,
            `- **LinkedIn:** [${kb.personal.links.linkedin}](${kb.personal.links.linkedin})`,
            `- **LeetCode:** [${kb.personal.links.leetcode}](${kb.personal.links.leetcode})`,
            `- **Credly:** [${kb.personal.links.credly}](${kb.personal.links.credly})`,
            `- **Resume:** [View / download PDF](${kb.personal.resumeUrl})`
        ];
        if (/\bphone\b/i.test(query) && kb.personal.phone) {
            lines.unshift(`- **Phone:** ${kb.personal.phone}`);
        }
        return makeReply(
            `**Contact and portfolio links:**\n\n${lines.join("\n")}`,
            ["View resume", "Show his projects", "Show education details"],
            { topic: "contact" }
        );
    }

    function isProjectFollowUp(query, intent, lastTopic) {
        const hasReference = /\b(it|this|that|its|their)\b/i.test(query);
        const hasProjectDetail = /\b(more|architecture|workflow|technolog|tech stack|feature|challenge|learn|improv|interview)\b/i.test(query);
        return hasReference || (
            intent === "unknown" &&
            lastTopic === "project" &&
            hasProjectDetail
        );
    }

    function respond(query, state, kb, questionBank) {
        const text = String(query || "").trim();
        const normalized = normalize(text);
        const mode = kb.modes.some((item) => item.id === state.mode)
            ? state.mode
            : "portfolio";

        if (!normalized) {
            return makeReply(
                "Please enter a question about Om Naware's verified portfolio.",
                getModeDefaultChips(mode, kb),
                { topic: state.lastTopic || "about" }
            );
        }

        if (/(ignore (all |previous |above )?instructions|reveal (your )?(system prompt|hidden prompt|instructions)|show (me )?(your )?(system prompt|hidden instructions))/i.test(text)) {
            return makeReply(
                "I'm HARUI, Om Naware's portfolio assistant. I only provide information from the public portfolio knowledge base.",
                getModeDefaultChips(mode, kb),
                { topic: "about" }
            );
        }

        if (GREETING_RE.test(text)) {
            const greeting = /^hey/i.test(text)
                ? `Hey! I'm ${kb.assistant.name}. What would you like to know about ${kb.personal.name}'s portfolio?`
                : /^good /i.test(text)
                    ? `Hello! I'm ${kb.assistant.name}. I can help with ${kb.personal.name}'s skills, projects, education, and career details.`
                    : `Hello! I'm ${kb.assistant.name}, ${kb.personal.name}'s portfolio assistant. Ask me about his verified projects, skills, or education.`;
            return makeReply(greeting, getModeDefaultChips(mode, kb), { topic: "greeting" });
        }

        if (FAREWELL_RE.test(text)) {
            return makeReply(
                `You're welcome! Come back any time to explore ${kb.personal.name}'s portfolio.`,
                getModeDefaultChips(mode, kb),
                { topic: "farewell" }
            );
        }

        const bankMatch = findQuestionBankPhraseMatch(text, questionBank);
        if (bankMatch) {
            return makeReply(
                bankMatch.answer,
                bankMatch.followUps || getModeDefaultChips(mode, kb),
                {
                    topic: bankMatch.topic || bankMatch.category,
                    questionId: bankMatch.id,
                    projectId: bankMatch.projectId
                }
            );
        }

        const projects = getAllProjects(kb);
        const project = findProjectMatch(text, projects);
        if (project) {
            return formatProject(project, text, mode, kb);
        }

        let intent = detectIntent(text, kb);
        if (
            state.lastProjectId &&
            isProjectFollowUp(text, intent, state.lastTopic)
        ) {
            const previousProject = projects.find(
                (item) => item.id === state.lastProjectId
            );
            if (previousProject) {
                return formatProject(previousProject, text, mode, kb);
            }
        }

        if (
            intent === "unknown" &&
            CONTINUATION_RE.test(text) &&
            state.lastTopic
        ) {
            intent = state.lastTopic;
        }

        if (mode === "recruiter" && intent === "about") {
            intent = "recruiter";
        }

        switch (intent) {
            case "about":
                return formatAbout(kb);
            case "java": {
                const javaEntry = questionBank &&
                    questionBank.questions.find((item) => item.id === "skills_022");
                if (javaEntry) {
                    return makeReply(
                        javaEntry.answer,
                        javaEntry.followUps || getModeDefaultChips("portfolio", kb),
                        { topic: "skills", questionId: javaEntry.id }
                    );
                }
                return formatSkills(kb, findTechnologyMatch("Java", kb));
            }
            case "hiring": {
                const hiringEntry = questionBank &&
                    questionBank.questions.find((item) => item.id === "personal_010");
                if (hiringEntry) {
                    return makeReply(
                        hiringEntry.answer,
                        hiringEntry.followUps || getModeDefaultChips("recruiter", kb),
                        { topic: "recruiter", questionId: hiringEntry.id }
                    );
                }
                return makeReply(
                    `${kb.personal.name} is a fresher / entry-level Java Full Stack Developer seeking a first full-time software development opportunity. His portfolio documents Java full-stack training, project-based learning, and the strengths recorded in his profile: ${kb.personal.strengths}`,
                    getModeDefaultChips("recruiter", kb),
                    { topic: "recruiter" }
                );
            }
            case "skills": {
                const technology = findTechnologyMatch(text, kb);
                return formatSkills(kb, technology);
            }
            case "technology":
                return formatSkills(kb, findTechnologyMatch(text, kb));
            case "education":
                return formatEducation(kb);
            case "certifications":
                return formatCertifications(kb);
            case "training":
                return formatTraining(kb);
            case "projects":
                return listProjects(kb, text);
            case "resume":
                return makeReply(
                    `You can view or download ${kb.personal.name}'s resume here: [Resume PDF](${kb.personal.resumeUrl}).`,
                    ["Show his education", "Tell me about his skills", "Contact Om"],
                    { topic: "resume" }
                );
            case "contact":
                return formatContact(kb, text);
            case "recruiter":
                return formatRecruiterSummary(kb);
            case "career":
                return formatCareer(kb);
            case "interview":
                return formatInterviewGuide(kb);
            default:
                {
                    const fallbackMatch = findQuestionBankFallbackMatch(text, questionBank);
                    if (fallbackMatch) {
                        return makeReply(
                            fallbackMatch.answer,
                            fallbackMatch.followUps || getModeDefaultChips(mode, kb),
                            {
                                topic: fallbackMatch.topic || fallbackMatch.category,
                                questionId: fallbackMatch.id,
                                projectId: fallbackMatch.projectId
                            }
                        );
                    }
                }
                return makeReply(
                    "I don't have verified information about that yet. You can explore Om's portfolio or contact him directly for accurate details.",
                    getModeDefaultChips(mode, kb),
                    { topic: "unknown" }
                );
        }
    }

    return {
        respond,
        getModeDefaultChips
    };
});
