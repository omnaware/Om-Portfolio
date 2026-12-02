const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const knowledge = require("../data/portfolio-knowledge.js");
const questionBankModule = require("../data/harui-question-bank.js");
const engine = require("../js/harui-engine.js");
const questionBank = questionBankModule.create(knowledge);

function createState(mode = "portfolio", extra = {}) {
    return {
        mode,
        lastProjectId: null,
        lastTopic: "about",
        ...extra
    };
}

function ask(message, mode = "portfolio", state = createState(mode)) {
    return engine.respond(message, state, knowledge, questionBank);
}

test("matches every verified project by its knowledge-base name", () => {
    assert.equal(knowledge.projects.length, 7);
    for (const project of knowledge.projects) {
        const reply = ask(`Tell me about ${project.name}`, "project");
        assert.equal(reply.projectId, project.id);
        assert.match(reply.reply, new RegExp(project.name.split(/[–-]/)[0].trim(), "i"));
        assert.ok(reply.reply.includes(project.technologies[0]));
    }
});

test("matches project aliases and project-specific follow-ups", () => {
    assert.equal(ask("Explain the tiffin project").projectId, "dabbawala");
    assert.equal(ask("How does the remote PC work?").projectId, "pc-remote");
    assert.equal(ask("Explain RAG").projectId, "ai-personal-doctor");

    const first = ask("Tell me about DabbaWala");
    const followUpState = createState("portfolio", {
        lastProjectId: first.projectId,
        lastTopic: first.topic
    });
    const followUp = ask("What technologies does it use?", "portfolio", followUpState);
    assert.equal(followUp.projectId, "dabbawala");
    assert.ok(followUp.reply.includes("Firebase Authentication"));
});

test("answers skills, technology, education, and certification questions from the KB", () => {
    const skills = ask("List his technical skills").reply;
    for (const category of Object.values(knowledge.skills)) {
        assert.ok(category.every((skill) => skills.includes(skill)));
    }

    const java = ask("Tell me about his Java knowledge").reply;
    assert.ok(java.includes("Java"));
    assert.ok(java.includes("DabbaWala"));

    const education = ask("Show education details").reply;
    for (const item of knowledge.education) {
        assert.ok(education.includes(item.degree));
        assert.ok(education.includes(item.institution));
    }

    const certifications = ask("What certifications does Om have?").reply;
    for (const item of knowledge.certifications) {
        assert.ok(certifications.includes(item.name));
    }
});

test("routes recruiter, Java, project, contact, introduction, and project-list questions correctly", () => {
    const hiring = ask("Why should we hire Om?");
    assert.equal(hiring.topic, "recruiter");
    assert.match(hiring.reply, /aspiring Java Full Stack Developer at the fresher \/ entry-level stage/i);
    assert.match(hiring.reply, /Java, OOP, SQL, Spring Boot, Hibernate, REST APIs, and React\.js/i);
    assert.match(hiring.reply, /willingness to learn.*problem-solving mindset.*adaptability/is);
    assert.match(hiring.reply, /first full-time software development opportunity/i);
    assert.doesNotMatch(hiring.reply, /mailto:|github\.com|linkedin\.com|contact links/i);
    for (const question of [
        "Why should we hire him?",
        "What makes Om suitable for this role?",
        "Why is Om a good candidate?"
    ]) {
        const answer = ask(question);
        assert.equal(answer.topic, "recruiter", question);
        assert.match(answer.reply, /first full-time software development opportunity/i, question);
        assert.doesNotMatch(answer.reply, /mailto:|github\.com|linkedin\.com|contact links/i, question);
    }

    const java = ask("Tell me about his Java knowledge.");
    assert.equal(java.topic, "skills");
    for (const skill of [
        "Core Java",
        "Object-Oriented Programming",
        "Collections Framework",
        "Exception Handling",
        "Java 8 Features",
        "JDBC",
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate",
        "REST APIs",
        "Spring Security",
        "JWT",
        "Maven",
        "QSpiders"
    ]) {
        assert.ok(java.reply.includes(skill), `Java answer missing ${skill}`);
    }
    assert.ok(java.reply.includes("DabbaWala"));
    assert.ok(java.reply.includes("PC Remote System"));
    assert.ok(java.reply.includes("Firebase Authentication"));
    assert.ok(java.reply.includes("Java PC server application"));
    assert.ok(java.reply.includes("Swing and JFrame"));
    assert.ok(!java.reply.includes("PBAS"));
    assert.ok(!java.reply.includes("SafeGuard"));
    assert.match(java.reply, /does not claim expert-level proficiency or professional production experience/i);
    assert.equal(ask("How good is Om in Java?").topic, "skills");
    assert.equal(ask("What Java concepts does Om know?").topic, "skills");
    assert.equal(ask("Explain Om's Java skills.").topic, "skills");

    const technicalSkills = ask("What are Om's technical skills?");
    assert.equal(technicalSkills.topic, "skills");
    assert.match(technicalSkills.reply, /Verified technical skills/i);

    const hotel = ask("Explain Hotel Management project in detail");
    assert.equal(hotel.topic, "project");
    assert.equal(hotel.projectId, "hotel-ms");
    for (const section of [
        "Project overview",
        "Problem statement",
        "Technologies",
        "Architecture",
        "Features",
        "Database integration",
        "REST API implementation",
        "JWT security",
        "What Om learned"
    ]) {
        assert.ok(hotel.reply.includes(section), `Hotel answer missing ${section}`);
    }
    assert.equal(ask("Explain the hotel project").projectId, "hotel-ms");

    const contact = ask("Give me Om's contact details.");
    assert.equal(contact.topic, "contact");
    assert.match(contact.reply, /Contact and portfolio links/i);
    assert.equal(ask("How can recruiters contact Om?").topic, "contact");

    const introduction = ask("Tell me about Om Naware.");
    assert.equal(introduction.topic, "about");
    assert.match(introduction.reply, /Om Naware/i);

    const projects = ask("Explain all projects developed by Om.");
    assert.equal(projects.topic, "projects");
    for (const project of [...knowledge.projects, ...knowledge.additionalProjects]) {
        assert.ok(projects.reply.includes(project.name), `Project list missing ${project.name}`);
    }
});

test("returns distinct knowledge-based answers in all five modes", () => {
    const portfolio = ask("Who is Om Naware?", "portfolio");
    const project = ask("Show me the projects", "project");
    const recruiter = ask("Summarize this candidate", "recruiter");
    const interview = ask("Give me interview questions", "interview");
    const career = ask("What is his career objective?", "career");

    assert.equal(portfolio.topic, "about");
    assert.equal(project.topic, "projects");
    assert.equal(recruiter.topic, "recruiter");
    assert.equal(interview.topic, "interview");
    assert.equal(career.topic, "career");
    const interviewPreparation = ask(
        "What should Om prepare for in interviews?",
        "interview"
    );
    assert.equal(interviewPreparation.topic, "interview");
    assert.ok(interviewPreparation.reply.includes(knowledge.projects[0].followUps[0]));
    assert.ok(project.reply.includes(knowledge.projects.at(-1).name));
    assert.ok(recruiter.reply.includes(knowledge.personal.careerLevel));
    assert.ok(recruiter.reply.includes(knowledge.training[0].classification));
    assert.ok(interview.reply.includes(knowledge.projects[0].followUps[0]));
    assert.ok(career.reply.includes(knowledge.personal.careerObjective));
});

test("answers all 160 numbered Q&A prompts with their complete bank answers", () => {
    assert.equal(questionBank.coreQuestionCount, 160);
    const coreQuestions = questionBank.questions.slice(0, questionBank.coreQuestionCount);
    assert.equal(new Set(coreQuestions.map((item) => item.id)).size, 160);

    for (const item of coreQuestions) {
        const reply = ask(item.question, item.mode);
        assert.equal(reply.questionId, item.id, `Question did not resolve: ${item.question}`);
        assert.equal(reply.reply, item.answer, `Wrong answer for: ${item.question}`);
        assert.equal(reply.followUps.length, 3, `Expected three follow-ups for: ${item.question}`);
    }
});

test("answers project-specific questions, including the additional SafeGuard project", () => {
    const projectQuestions = questionBank.questions.filter((item) =>
        item.id.startsWith("project_")
    );
    assert.equal(projectQuestions.length, knowledge.projects.length * 9 + 9 + 27);

    for (const item of projectQuestions) {
        const reply = ask(item.question, "project");
        assert.equal(reply.questionId, item.id, `Question did not resolve: ${item.question}`);
        assert.equal(reply.projectId, item.projectId);
        assert.ok(reply.reply.trim());
        assert.equal(reply.followUps.length, 3, `Expected three follow-ups for: ${item.question}`);
    }

    assert.match(
        ask("What is SafeGuard?").reply,
        /emergency preparedness website/i
    );
    assert.match(
        ask("What are Criteria I, II, and III in PBAS?").reply,
        /exact definitions and scoring rules are not enumerated/i
    );
    assert.match(
        ask("Does PC Remote System use HTTP APIs?").reply,
        /not using HTTP APIs/i
    );
});

test("matches paraphrases and common spelling variations without guessing unknown facts", () => {
    assert.match(ask("Tell me about the portfolio owner").reply, /Om Naware/i);
    assert.match(ask("Does Om know Springboot?").reply, /Spring Boot/i);
    assert.match(ask("What is Om's profeshional background?").reply, /entry-level developer/i);
    assert.match(ask("What is Om's expected salary?").reply, /not available in the verified portfolio/i);
    assert.equal(
        ask("What is Om's favorite color?").reply,
        "I don't have verified information about that yet. You can explore Om's portfolio or contact him directly for accurate details."
    );
});

test("handles project-list technology filters without confusing Java and JavaScript", () => {
    const javaProjects = ask("Show Java projects").reply;
    assert.ok(javaProjects.includes("DabbaWala"));
    assert.ok(javaProjects.includes("PC Remote System"));
    assert.ok(!javaProjects.includes("AI Exam Question Paper Generator"));

    const javascriptProjects = ask("Show JavaScript projects").reply;
    assert.ok(javascriptProjects.includes("PBAS"));
});

test("handles greetings, farewells, contextual continuations, and unknown questions", () => {
    assert.match(ask("hello").reply, /Hello|Hey/);
    assert.match(ask("thanks").reply, /welcome/i);
    assert.match(ask("What is Om's favorite color?").reply, /don't have verified information/i);

    const skills = ask("Tell me about his skills");
    const more = ask(
        "Tell me more",
        "portfolio",
        createState("portfolio", { lastTopic: skills.topic })
    );
    assert.equal(more.topic, "skills");
    assert.ok(more.reply.includes(knowledge.skills.programmingLanguages[0]));

    for (const mode of knowledge.modes.map((item) => item.id)) {
        assert.match(
            ask("What is Om's favorite color?", mode).reply,
            /don't have verified information/i
        );
    }
});

test("returns only static answers and contains no API request wiring", () => {
    const files = ["harui.js", "harui-engine.js"].map((file) =>
        fs.readFileSync(path.join(__dirname, "..", "js", file), "utf8")
    );
    const source = files.join("\n");

    for (const forbidden of [
        "/api/chat",
        "generativelanguage.googleapis.com",
        "GEMINI_API_KEY",
        "AbortController",
        "fetch("
    ]) {
        assert.ok(!source.includes(forbidden), `Found forbidden API wiring: ${forbidden}`);
    }

    const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
    assert.ok(html.indexOf("data/portfolio-knowledge.js") < html.indexOf("data/harui-question-bank.js"));
    assert.ok(html.indexOf("data/harui-question-bank.js") < html.indexOf("js/harui-engine.js"));
});
