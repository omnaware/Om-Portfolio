(function () {
    "use strict";

    const STORAGE_KEY = "harui-static-chat-session-v4";
    const PREVIOUS_STORAGE_KEYS = [
        "harui-static-chat-session-v2",
        "harui-static-chat-session-v3"
    ];
    const MAX_INPUT_LENGTH = 1000;

    function initHarui() {
        const kb = window.HARUI_KNOWLEDGE;
        if (document.getElementById("harui-root")) return;
        if (!kb) {
            console.error("[HARUI] Portfolio knowledge base failed to load.");
            return;
        }
        if (!window.HARUI_ENGINE) {
            console.error("[HARUI] Static response engine failed to load.");
            return;
        }
        if (!window.HARUI_QUESTION_BANK) {
            console.error("[HARUI] Static question bank failed to load.");
            return;
        }

        let questionBank;
        try {
            questionBank = window.HARUI_QUESTION_BANK.create(kb);
        } catch (error) {
            console.error("[HARUI] Static question bank could not be initialized.", error);
            return;
        }

        const state = {
            isOpen: false,
            isMinimized: false,
            isSending: false,
            mode: "portfolio",
            hasUnread: true,
            lastProjectId: null,
            lastTopic: "about",
            messages: [],
            followUps: window.HARUI_ENGINE.getModeDefaultChips("portfolio", kb)
        };

        const dom = createWidgetDom(kb);
        document.body.appendChild(dom.root);

        restoreSession(state, kb);
        renderModes(dom, kb, state, questionBank, handleSend);
        renderMessages(dom, state);
        renderSuggestions(dom, state, handleSend);
        bindEvents(dom, kb, state, handleSend);

        async function handleSend(rawText) {
            const text = (rawText !== undefined ? rawText : dom.input.value).trim();
            if (!text || state.isSending) return;

            if (text.length > MAX_INPUT_LENGTH) {
                showError(
                    dom,
                    `Please keep messages under ${MAX_INPUT_LENGTH} characters.`
                );
                return;
            }

            hideError(dom);
            if (rawText === undefined) {
                dom.input.value = "";
                autoResizeInput(dom.input);
            }

            state.isSending = true;
            updateSendButton(dom, state);

            appendMessage(state, {
                role: "user",
                text,
                timestamp: formatTime(new Date())
            });
            renderMessages(dom, state);
            showTypingIndicator(dom);

            try {
                await new Promise((resolve) => window.requestAnimationFrame(resolve));
                const reply = window.HARUI_ENGINE.respond(text, state, kb, questionBank);
                removeTypingIndicator(dom);

                if (reply.projectId) {
                    state.lastProjectId = reply.projectId;
                }
                if (reply.topic && !["greeting", "farewell"].includes(reply.topic)) {
                    state.lastTopic = reply.topic;
                    if (!reply.projectId) {
                        state.lastProjectId = null;
                    }
                }

                appendMessage(state, {
                    role: "assistant",
                    text: reply.reply,
                    timestamp: formatTime(new Date())
                });

                state.followUps =
                    Array.isArray(reply.followUps) && reply.followUps.length > 0
                        ? reply.followUps
                        : getModeDefaultChips(state.mode, kb);

                saveSession(state);
                renderMessages(dom, state);
                renderSuggestions(dom, state, handleSend);
            } catch (err) {
                removeTypingIndicator(dom);
                showError(
                    dom,
                    err && err.message
                        ? err.message
                        : "Something went wrong while preparing a response. Please try again."
                );
            } finally {
                state.isSending = false;
                updateSendButton(dom, state);
                dom.input.focus();
            }
        }
    }

    /* ===================================
       DOM CREATION
    =================================== */

    function createWidgetDom(kb) {
        const root = document.createElement("div");
        root.className = "harui-root";
        root.id = "harui-root";

        root.innerHTML = `
            <button
                type="button"
                class="harui-launcher"
                id="harui-launcher"
                aria-label="Open HARUI AI Portfolio Assistant"
                aria-expanded="false"
                aria-controls="harui-window"
            >
                <span class="harui-launcher-orb" aria-hidden="true">
                    <i class="fa-solid fa-sparkles"></i>
                </span>
                <span class="harui-launcher-text">
                    <span class="harui-launcher-name">HARUI</span>
                    <span class="harui-launcher-sub">AI Portfolio Assistant</span>
                </span>
                <span class="harui-notif-dot" id="harui-notif-dot" aria-hidden="true"></span>
            </button>

            <section
                class="harui-window"
                id="harui-window"
                role="dialog"
                aria-label="HARUI – ${escapeHtml(kb.assistant.fullName)}"
                aria-hidden="true"
            >
                <header class="harui-header">
                    <div class="harui-brand">
                        <div class="harui-avatar" aria-hidden="true">
                            <span>H</span>
                            <span class="harui-status-dot"></span>
                        </div>
                        <div class="harui-title-wrap">
                            <div class="harui-title-row">
                                <h2 class="harui-title">HARUI</h2>
                                <span class="harui-status-pill">Online</span>
                            </div>
                            <p class="harui-fullname" title="${escapeHtml(kb.assistant.fullName)}">
                                ${escapeHtml(kb.assistant.fullName)}
                            </p>
                        </div>
                    </div>
                    <div class="harui-header-actions">
                        <button
                            type="button"
                            class="harui-icon-btn"
                            id="harui-clear-btn"
                            title="Clear chat"
                            aria-label="Clear chat history"
                        >
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                        <button
                            type="button"
                            class="harui-icon-btn"
                            id="harui-minimize-btn"
                            title="Minimize chat"
                            aria-label="Minimize chat"
                        >
                            <i class="fa-solid fa-minus"></i>
                        </button>
                        <button
                            type="button"
                            class="harui-icon-btn"
                            id="harui-close-btn"
                            title="Close chat"
                            aria-label="Close chat"
                        >
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                </header>

                <div class="harui-modes" id="harui-modes" role="tablist" aria-label="HARUI Assistant Modes"></div>

                <div class="harui-messages" id="harui-messages" aria-live="polite"></div>

                <div class="harui-suggestions" id="harui-suggestions" aria-label="Suggested questions"></div>

                <div class="harui-error-banner" id="harui-error-banner" role="alert">
                    <span id="harui-error-text"></span>
                    <button type="button" class="harui-copy-btn" id="harui-error-dismiss" aria-label="Dismiss error">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <footer class="harui-footer">
                    <div class="harui-input-row">
                        <textarea
                            id="harui-input"
                            class="harui-input"
                            rows="1"
                            maxlength="${MAX_INPUT_LENGTH}"
                            placeholder="Ask HARUI about Om's skills, projects, resume..."
                            aria-label="Message HARUI"
                        ></textarea>
                        <button
                            type="button"
                            id="harui-send-btn"
                            class="harui-send-btn"
                            aria-label="Send message"
                            disabled
                        >
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                    <div class="harui-footer-hint">
                        <span>Enter to send · Shift+Enter for new line</span>
                        <span id="harui-char-count">0/${MAX_INPUT_LENGTH}</span>
                    </div>
                </footer>
            </section>
        `;

        return {
            root,
            launcher: root.querySelector("#harui-launcher"),
            notifDot: root.querySelector("#harui-notif-dot"),
            windowEl: root.querySelector("#harui-window"),
            modesEl: root.querySelector("#harui-modes"),
            messagesEl: root.querySelector("#harui-messages"),
            suggestionsEl: root.querySelector("#harui-suggestions"),
            errorBanner: root.querySelector("#harui-error-banner"),
            errorText: root.querySelector("#harui-error-text"),
            errorDismiss: root.querySelector("#harui-error-dismiss"),
            input: root.querySelector("#harui-input"),
            sendBtn: root.querySelector("#harui-send-btn"),
            charCount: root.querySelector("#harui-char-count"),
            clearBtn: root.querySelector("#harui-clear-btn"),
            minimizeBtn: root.querySelector("#harui-minimize-btn"),
            closeBtn: root.querySelector("#harui-close-btn")
        };
    }

    /* ===================================
       EVENTS & UI CONTROLS
    =================================== */

    function bindEvents(dom, kb, state, handleSend) {
        dom.launcher.addEventListener("click", () => {
            if (state.isOpen && !state.isMinimized) {
                closeWindow(dom, state);
            } else {
                openWindow(dom, state);
            }
        });

        dom.closeBtn.addEventListener("click", () => closeWindow(dom, state));

        dom.minimizeBtn.addEventListener("click", () => {
            state.isMinimized = !state.isMinimized;
            dom.windowEl.classList.toggle("is-minimized", state.isMinimized);
            dom.minimizeBtn.setAttribute(
                "aria-label",
                state.isMinimized ? "Expand chat" : "Minimize chat"
            );
            dom.minimizeBtn.innerHTML = state.isMinimized
                ? '<i class="fa-solid fa-up-right-and-down-left-from-center"></i>'
                : '<i class="fa-solid fa-minus"></i>';
        });

        dom.clearBtn.addEventListener("click", () => {
            state.messages = [createWelcomeMessage(kb)];
            state.lastProjectId = null;
            state.lastTopic = "about";
            state.followUps = getModeDefaultChips(state.mode, kb);
            dom.input.value = "";
            autoResizeInput(dom.input);
            dom.charCount.textContent = `0/${MAX_INPUT_LENGTH}`;
            updateSendButton(dom, state);
            hideError(dom);
            saveSession(state);
            renderMessages(dom, state);
            renderSuggestions(dom, state, handleSend);
        });

        dom.input.addEventListener("input", () => {
            autoResizeInput(dom.input);
            updateSendButton(dom, state);
            dom.charCount.textContent = `${dom.input.value.length}/${MAX_INPUT_LENGTH}`;
        });

        dom.input.addEventListener("keydown", (event) => {
            if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                handleSend();
            }
        });

        dom.sendBtn.addEventListener("click", () => handleSend());
        dom.errorDismiss.addEventListener("click", () => hideError(dom));

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && state.isOpen) {
                closeWindow(dom, state);
                dom.launcher.focus();
            }
        });
    }

    function openWindow(dom, state) {
        state.isOpen = true;
        state.isMinimized = false;
        state.hasUnread = false;
        dom.windowEl.classList.add("is-open");
        dom.windowEl.classList.remove("is-minimized");
        dom.windowEl.setAttribute("aria-hidden", "false");
        dom.launcher.setAttribute("aria-expanded", "true");
        dom.minimizeBtn.setAttribute("aria-label", "Minimize chat");
        dom.minimizeBtn.innerHTML = '<i class="fa-solid fa-minus"></i>';
        dom.notifDot.classList.add("is-hidden");
        scrollToBottom(dom.messagesEl);
        window.setTimeout(() => dom.input.focus(), 80);
    }

    function closeWindow(dom, state) {
        state.isOpen = false;
        dom.windowEl.classList.remove("is-open");
        dom.windowEl.setAttribute("aria-hidden", "true");
        dom.launcher.setAttribute("aria-expanded", "false");
    }

    function autoResizeInput(textarea) {
        textarea.style.height = "auto";
        textarea.style.height = `${Math.min(textarea.scrollHeight, 96)}px`;
    }

    function updateSendButton(dom, state) {
        const hasText = dom.input.value.trim().length > 0;
        dom.sendBtn.disabled = state.isSending || !hasText;
        dom.sendBtn.innerHTML = state.isSending
            ? '<i class="fa-solid fa-spinner fa-spin"></i>'
            : '<i class="fa-solid fa-paper-plane"></i>';
    }

    function showError(dom, message) {
        dom.errorText.textContent = message;
        dom.errorBanner.classList.add("is-visible");
    }

    function hideError(dom) {
        dom.errorText.textContent = "";
        dom.errorBanner.classList.remove("is-visible");
    }

    /* ===================================
       RENDERING
    =================================== */

    function renderModes(dom, kb, state, questionBank, onPickSuggestion) {
        dom.modesEl.innerHTML = "";

        kb.modes.forEach((modeItem) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "harui-mode-btn";
            if (modeItem.id === state.mode) {
                btn.classList.add("is-active");
            }
            btn.textContent = modeItem.label;
            btn.title = modeItem.description;
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-selected", String(modeItem.id === state.mode));

            btn.addEventListener("click", () => {
                if (state.mode === modeItem.id) return;
                state.mode = modeItem.id;
                state.followUps = window.HARUI_ENGINE.getModeDefaultChips(modeItem.id, kb);
                saveSession(state);
                renderModes(dom, kb, state, questionBank, onPickSuggestion);
                renderSuggestions(dom, state, onPickSuggestion);

                if (modeItem.id === "recruiter") {
                    const lastMsg = state.messages[state.messages.length - 1];
                    const alreadyShown =
                        lastMsg &&
                        lastMsg.role === "assistant" &&
                        lastMsg.text.startsWith("**Recruiter Snapshot");
                    if (!alreadyShown) {
                        const recruiterSummary = window.HARUI_ENGINE.respond(
                            "candidate summary",
                            state,
                            kb,
                            questionBank
                        );
                        appendMessage(state, {
                            role: "assistant",
                            text: recruiterSummary.reply,
                            timestamp: formatTime(new Date())
                        });
                        state.lastTopic = recruiterSummary.topic;
                        state.lastProjectId = null;
                        saveSession(state);
                        renderMessages(dom, state);
                    }
                }
            });

            dom.modesEl.appendChild(btn);
        });
    }

    function renderMessages(dom, state) {
        dom.messagesEl.innerHTML = "";

        state.messages.forEach((msg) => {
            const wrapper = document.createElement("article");
            wrapper.className = `harui-msg harui-msg--${msg.role}`;

            const bubble = document.createElement("div");
            bubble.className = "harui-bubble";
            if (msg.role === "assistant") {
                bubble.innerHTML = renderMarkdown(msg.text);
            } else {
                bubble.textContent = msg.text;
            }

            const meta = document.createElement("div");
            meta.className = "harui-msg-meta";

            const timeSpan = document.createElement("span");
            timeSpan.textContent = msg.timestamp || "";
            meta.appendChild(timeSpan);

            if (msg.role === "assistant") {
                const copyBtn = document.createElement("button");
                copyBtn.type = "button";
                copyBtn.className = "harui-copy-btn";
                copyBtn.setAttribute("aria-label", "Copy message");
                copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
                copyBtn.addEventListener("click", () => copyMessage(msg.text, copyBtn));
                meta.appendChild(copyBtn);
            }

            wrapper.appendChild(bubble);
            wrapper.appendChild(meta);
            dom.messagesEl.appendChild(wrapper);
        });

        scrollToBottom(dom.messagesEl);
    }

    function renderSuggestions(dom, state, onPick) {
        dom.suggestionsEl.innerHTML = "";
        const items = (state.followUps || []).slice(0, 6);
        dom.suggestionsEl.classList.toggle("is-empty", items.length === 0);

        items.forEach((text) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "harui-chip";
            chip.textContent = text;
            chip.addEventListener("click", () => onPick(text));
            dom.suggestionsEl.appendChild(chip);
        });
    }

    function showTypingIndicator(dom) {
        removeTypingIndicator(dom);
        const typing = document.createElement("div");
        typing.className = "harui-typing";
        typing.id = "harui-typing-indicator";
        typing.setAttribute("aria-label", "HARUI is typing");
        typing.innerHTML = `
            <span class="harui-typing-dot"></span>
            <span class="harui-typing-dot"></span>
            <span class="harui-typing-dot"></span>
        `;
        dom.messagesEl.appendChild(typing);
        scrollToBottom(dom.messagesEl);
    }

    function removeTypingIndicator(dom) {
        const existing = dom.messagesEl.querySelector("#harui-typing-indicator");
        if (existing) existing.remove();
    }

    function scrollToBottom(container) {
        window.requestAnimationFrame(() => {
            container.scrollTop = container.scrollHeight;
        });
    }

    async function copyMessage(text, button) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                const temp = document.createElement("textarea");
                temp.value = text;
                temp.style.position = "fixed";
                temp.style.opacity = "0";
                document.body.appendChild(temp);
                temp.select();
                document.execCommand("copy");
                temp.remove();
            }
            button.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
            window.setTimeout(() => {
                button.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
            }, 1600);
        } catch (_err) {
            button.textContent = "Copy failed";
        }
    }

    /* ===================================
       SAFE MARKDOWN PARSER
    =================================== */

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function isSafeUrl(url) {
        const trimmed = String(url || "").trim();
        return (
            /^https?:\/\//i.test(trimmed) ||
            /^mailto:/i.test(trimmed) ||
            /^(resume|certificates|images)\/[a-zA-Z0-9_./-]+$/i.test(trimmed) ||
            /^#[a-zA-Z0-9_-]+$/.test(trimmed)
        );
    }

    function formatInlineMarkdown(escapedText) {
        let out = escapedText;

        // Inline code
        out = out.replace(/`([^`]+)`/g, "<code>$1</code>");

        // Bold
        out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

        // Markdown links [label](url)
        out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, rawUrl) => {
            const unescapedUrl = rawUrl.replace(/&amp;/g, "&");
            if (!isSafeUrl(unescapedUrl)) return label;
            const isExternal = /^https?:\/\//i.test(unescapedUrl);
            const attrs = isExternal
                ? ' target="_blank" rel="noopener noreferrer"'
                : "";
            return `<a href="${escapeHtml(unescapedUrl)}"${attrs}>${label}</a>`;
        });

        // Bare URLs
        out = out.replace(
            /(^|[\s(>])(https?:\/\/[^\s<)]+)/g,
            '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>'
        );

        return out;
    }

    function renderMarkdown(markdown) {
        const raw = String(markdown || "");
        const codeBlocks = [];

        // Extract fenced code blocks before escaping prose
        const withPlaceholders = raw.replace(
            /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g,
            (_m, _lang, code) => {
                const token = `@@HARUI_CODE_${codeBlocks.length}@@`;
                codeBlocks.push(`<pre><code>${escapeHtml(code.trimEnd())}</code></pre>`);
                return token;
            }
        );

        const lines = withPlaceholders.split(/\r?\n/);
        const htmlParts = [];
        let listType = null;

        const closeList = () => {
            if (listType) {
                htmlParts.push(`</${listType}>`);
                listType = null;
            }
        };

        lines.forEach((line) => {
            const trimmed = line.trim();

            if (!trimmed) {
                closeList();
                return;
            }

            if (/^@@HARUI_CODE_\d+@@$/.test(trimmed)) {
                closeList();
                htmlParts.push(trimmed);
                return;
            }

            const bulletMatch = trimmed.match(/^[-*]\s+(.+)$/);
            if (bulletMatch) {
                if (listType !== "ul") {
                    closeList();
                    listType = "ul";
                    htmlParts.push("<ul>");
                }
                htmlParts.push(`<li>${formatInlineMarkdown(escapeHtml(bulletMatch[1]))}</li>`);
                return;
            }

            const numMatch = trimmed.match(/^\d+\.\s+(.+)$/);
            if (numMatch) {
                if (listType !== "ol") {
                    closeList();
                    listType = "ol";
                    htmlParts.push("<ol>");
                }
                htmlParts.push(`<li>${formatInlineMarkdown(escapeHtml(numMatch[1]))}</li>`);
                return;
            }

            closeList();
            htmlParts.push(`<p>${formatInlineMarkdown(escapeHtml(trimmed))}</p>`);
        });

        closeList();

        let rendered = htmlParts.join("");
        codeBlocks.forEach((blockHtml, idx) => {
            rendered = rendered.replace(`@@HARUI_CODE_${idx}@@`, blockHtml);
        });

        return rendered;
    }

    function getModeDefaultChips(mode, kb) {
        return window.HARUI_ENGINE.getModeDefaultChips(mode, kb);
    }

    /* ===================================
       SESSION & UTILITIES
    =================================== */

    function createWelcomeMessage(kb) {
        return {
            role: "assistant",
            text: kb.assistant.welcomeMessage,
            timestamp: formatTime(new Date())
        };
    }

    function appendMessage(state, message) {
        state.messages.push(message);
        if (state.messages.length > 40) {
            state.messages = state.messages.slice(-40);
        }
    }

    function saveSession(state) {
        try {
            window.sessionStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    mode: state.mode,
                    lastProjectId: state.lastProjectId,
                    lastTopic: state.lastTopic,
                    messages: state.messages.slice(-24),
                    followUps: state.followUps
                })
            );
        } catch (_err) {
            // Ignore storage quota or private-mode restrictions
        }
    }

    function restoreSession(state, kb) {
        try {
            PREVIOUS_STORAGE_KEYS.forEach((key) => window.sessionStorage.removeItem(key));
            const raw = window.sessionStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.messages) && parsed.messages.length > 0) {
                    state.messages = parsed.messages;
                    state.mode = kb.modes.some((mode) => mode.id === parsed.mode)
                        ? parsed.mode
                        : "portfolio";
                    state.lastProjectId = parsed.lastProjectId || null;
                    state.lastTopic = parsed.lastTopic || "about";
                    state.followUps =
                        Array.isArray(parsed.followUps) && parsed.followUps.length > 0
                            ? parsed.followUps
                            : getModeDefaultChips(state.mode, kb);
                    return;
                }
            }
        } catch (_err) {
            // Fall back to fresh welcome message
        }

        state.messages = [createWelcomeMessage(kb)];
    }

    function formatTime(date) {
        return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initHarui);
    } else {
        initHarui();
    }
})();
