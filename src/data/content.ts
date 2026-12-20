import type { Project, Additional, Job, Principle, Skill, FocusItem, Achievement } from "./types";

/* All site copy lives here. Edit the text, and every page updates. */

export const NAME = "Arpita Khobragade";
export const EMAIL = "arpitakhobragade2308@gmail.com";
export const PHONE = "+91 76669 97285";
export const LINKEDIN = "https://www.linkedin.com/in/arpita-khobragade-06a121331/";
export const GITHUB = "https://github.com/ArpitaKhobragade";
export const RESUME = "/Arpita_Khobragade_Resume.pdf";
export const ACCESS_CODE = "Pooja-48";

/** Web3Forms access key. These keys are public by design. */
export const FORM_ACCESS_KEY = "f28c67c4-476e-4f81-a1d6-953c20c84227";
export const FORM_ENDPOINT = "https://api.web3forms.com/submit";

export const HEADLINE = "AI Engineer building reliable, traceable AI systems: Voice AI and Retrieval/RAG.";
export const INTRO = "I'm a Data Science and Engineering student at IIT Mandi who builds AI systems where the model assists and the code stays accountable. My work includes voice agents with deterministic call flows, retrieval pipelines that cite their sources, and explainable analysis over messy data. I've shipped five end-to-end projects and completed internships at SyNchRoniK and NirogGyan.";
export const FOCUS_TAGS: string[] = [
  "Voice AI",
  "Retrieval &amp; RAG",
  "Deterministic validation around LLMs",
  "Data pipelines",
  "Evaluation &amp; testing"
];
export const FOCUS: FocusItem[] = [
  [
    "mic",
    "Voice AI &amp; conversational systems",
    "Speech pipelines, VAD, interruption handling"
  ],
  [
    "search",
    "Retrieval &amp; RAG",
    "Hybrid search, grounded answers, citations"
  ],
  [
    "shield",
    "Reliable LLM systems",
    "Deterministic logic and validation around models"
  ],
  [
    "layers",
    "Data processing &amp; explainable analysis",
    "Validation, normalization, evidence trails"
  ],
  [
    "code",
    "End-to-end application development",
    "Model, backend, interface, deployment"
  ],
  [
    "check",
    "Testing &amp; evaluation",
    "Measured quality, not just demos"
  ]
];
export const PROJECTS: Project[] = [
  {
    "slug": "talkzy",
    "num": "01",
    "name": "Talkzy",
    "kind": "AI Communication &amp; Speaking Coach",
    "mini_sub": "AI Communication Coach",
    "thumb": "mock-talkzy.webp",
    "cover": "mockw-talkzy.webp",
    "desc": "A web app where a student reads a passage aloud, talks it through with an AI coach, and gets a simple report and a one-page PDF, with ranks, streaks and a Library of 50 topics to keep practising.",
    "problem": "Students rarely get specific, honest feedback on spoken English, and generic AI feedback can invent problems the student never had.",
    "features": [
      "Word-by-word reading tracking, underlined as each word is heard",
      "Student accounts that keep progress across devices, plus ranks, XP, daily missions and badges",
      "Open-ended spoken coaching conversation with adaptive turn-taking, and a Library of 50 practice topics",
      "Pace and filler words counted in code, with AI feedback checked against the transcript",
      "One-page PDF report with a personalized plan for next time"
    ],
    "tech": [
      "TypeScript",
      "Next.js",
      "React",
      "Groq",
      "Sarvam AI",
      "Cartesia",
      "Silero VAD",
      "MediaPipe",
      "Tailwind CSS",
      "Upstash Redis",
      "Vercel"
    ],
    "live": "https://talkzy-six.vercel.app",
    "gh": "https://github.com/ArpitaKhobragade/talkzy-communication-coach",
    "meta": [
      [
        "Type",
        "Independent project"
      ],
      [
        "Format",
        "Web app (Next.js)"
      ],
      [
        "Status",
        "Live on Vercel"
      ],
      [
        "Focus",
        "Voice AI"
      ]
    ],
    "lede": "An AI-powered speaking coach: reading analysis, speech processing, a spoken coaching conversation, student accounts with ranks and streaks, and feedback that can be verified against what the student actually said.",
    "overview": [
      "Talkzy helps school and college students speak English with more confidence. A student picks a subject and a goal, reads a short passage aloud, then talks with an AI coach about what they read. A report follows, written in very simple language: what went well, what to fix, and exactly how to fix it.",
      "A session has three phases: <b>reading</b> (accuracy and pace are measured while each word is underlined as it is heard), <b>conversation</b> (the coach reacts to what the student really said, with no fixed question list), and a <b>report</b> that can be downloaded as a one-page PDF. A student can also practise one phase only, and the Library offers 50 topics (interviews, school, workplace, public speaking, college, everyday English and debate) that each work for both reading and talking."
    ],
    "problem_full": "Practising speaking alone gives no feedback, and a tutor is not always available. Letting an LLM judge a transcript on its own is risky: it can state numbers it never measured, praise answers that were empty, or quote words the student never said. Feedback only helps if the student can trust it.",
    "solution": [
      "I built the whole application end to end: the speech pipeline, the coach prompt and turn-taking logic, the verification layer, the report and PDF export, student accounts, the ranks and missions, the admin view, and the evaluation harness.",
      "The key design choice is a split of responsibility. <b>Code measures; the model explains.</b> Pace, filler words, pauses, answer length and reading accuracy are computed deterministically. The LLM writes the feedback text and the grammar, vocabulary and structure assessment, which is labelled as the AI's opinion. Every quote the LLM puts in a report is checked against the transcript on the server, so a report can never show words the student did not say."
    ],
    "arch_flow": [
      [
        "Microphone",
        "browser"
      ],
      [
        "Silero VAD",
        "in the browser"
      ],
      [
        "Server route",
        "Next.js API"
      ],
      [
        "Sarvam STT",
        "saved transcript"
      ],
      [
        "Groq LLM",
        "coach + report"
      ],
      [
        "Cartesia TTS",
        "coach voice"
      ]
    ],
    "arch_text": [
      "<b>Voice in:</b> Silero VAD in the browser finds each stretch of speech and each segment goes through the app's own server route to Sarvam speech-to-text. Groq Whisper supplies fast live words while reading (about a third of a second); Chrome's recogniser is an automatic fallback.",
      "<b>AI:</b> Groq writes the coach's replies with automatic fail-over across models when one hits its rate limit, and writes the report. Replies that grade the student, claim a past, or lack a question are asked for again once.",
      "<b>Voice out:</b> Cartesia Sonic through a server route. <b>Camera:</b> MediaPipe Face and Pose Landmarker run on the device through WebAssembly; the video never leaves it. <b>Reports</b> are generated in the browser with jsPDF. <b>Accounts and admin panel:</b> Upstash Redis. Passwords are stored only as salted scrypt hashes and the login is a signed httpOnly cookie; the admin panel sits behind its own password. API keys are read only by server code."
    ],
    "features_full": [
      "<b>Reading phase:</b> words underlined green (read), red (skipped), orange (not said clearly), with reading accuracy and pace measured",
      "<b>Natural turn-taking:</b> the coach answers after about 0.7 s of quiet following a finished sentence, 1.3 s after a very short answer, and 2.2 s when the words stop mid-sentence; if the student keeps talking, she stops and listens",
      "<b>No scripted questions:</b> every follow-up grows from the student's own words and adapts to how fluent they are",
      "<b>Privacy:</b> the AI never sees the student's name (a placeholder is filled in on the device); raw audio and video are never stored",
      "<b>Report:</b> reading, conversation, filler and wrong-word findings, each with a corrected example; downloadable one-page PDF",
      "<b>Accounts:</b> sign up with an email and a password and the profile and finished sessions follow the student to any device; sign-in and sign-up are rate-limited",
      "<b>Practice that sticks:</b> five ranks from Starter to Orator, XP, daily missions, nine badges, streaks and trends, with a recommendation for what to practise next",
      "<b>Library:</b> 50 topics in eight categories, and a phase-only mode for practising just reading or just conversation"
    ],
    "challenges": [
      "<b>Preventing invented feedback.</b> Every quote in a report is verified against the transcript server-side, and points about numbers come from measurements, so empty praise is never shown.",
      "<b>Turn-taking.</b> Pause thresholds depend on whether the answer sounds finished, and the reply is requested early so it is ready when the pause ends.",
      "<b>Rate-limited models.</b> Coach replies fail over across Groq models; if the AI step fails, the report still shows reading, measured points and camera data.",
      "<b>Fragile browser storage.</b> The report always opens, held in memory with a clear notice and a download button when storage is full or blocked.",
      "<b>Never silently losing accounts.</b> In production, accounts switch on only when a real database is set; without one they are simply not offered, instead of vanishing when the server restarts.",
      "<b>Measuring the AI.</b> <code>npm run eval</code> runs made-up sessions with mistakes planted on purpose through the real AI and marks the result, so changes can be compared with numbers."
    ],
    "testing": "The repo includes 5,561 unit tests (including checks of all 360 modules) and 44 Playwright end-to-end tests, plus the planted-mistake AI evaluation above.",
    "framing": "<b>What it does not claim.</b> Pronunciation is not scored. Filler counts are a lower bound because recognisers drop some. Camera analysis runs on the device and describes only how someone <em>looked</em> (head direction, posture, movement). Its limits are rough rules that have not been validated on many real faces, so it is an experimental extra and not a measure of communication ability or confidence.",
    "limitations": [
      "The free Groq plan allows about 3 coach turns a minute per model, so a busy deployment needs a paid plan",
      "The coach's voice needs Cartesia credit, or it stays silent and shows its words as text",
      "Without an account (or without a database behind it), data lives in each browser and does not sync between devices",
      "Pronunciation is not scored, and camera accuracy on real people has not been validated"
    ],
    "gallery": [
      [
        "talkzy-v2-home.webp",
        "Home: the recommended module, the two phases, your rank and today's missions."
      ],
      [
        "talkzy-v2-setup.webp",
        "First-time setup: specialization and what the student wants to improve."
      ],
      [
        "talkzy-v2-library.webp",
        "Library: modules for the student's goal, and 50 topics in eight categories."
      ],
      [
        "talkzy-v2-reading.webp",
        "Phase 1: the passage is read aloud and each word is underlined as it is heard."
      ],
      [
        "talkzy-v2-conversation.webp",
        "Phase 2: the coach asks, the student speaks, and the words appear live."
      ],
      [
        "talkzy-v2-report.webp",
        "The report: a summary for each part, XP earned and a plan for next time."
      ],
      [
        "talkzy-v2-report-detail.webp",
        "Report detail: reading accuracy and every word marked as read, skipped or unclear."
      ],
      [
        "talkzy-v2-progress.webp",
        "Progress: rank, missions, badges and session history."
      ]
    ]
  },
  {
    "slug": "pooja",
    "num": "02",
    "name": "Pooja",
    "kind": "Multilingual AI Voice Agent",
    "mini_sub": "Multilingual Voice Agent",
    "thumb": "pooja-thumb.webp",
    "cover": "pooja-hero.webp",
    "desc": "A Hindi, English and Hinglish voice agent that holds a scripted outreach conversation with PG owners, in the browser or a terminal.",
    "problem": "LLM-only voice agents can drift or be misled by one misheard word. Outreach conversations need predictable outcomes.",
    "features": [
      "Speech-to-text, LLM and text-to-speech pipeline for Hindi, English and Hinglish",
      "3-tier voice activity detection",
      "Interruption (barge-in) handling",
      "Deterministic 5-phase conversation manager"
    ],
    "tech": [
      "Python",
      "FastAPI",
      "Groq",
      "Sarvam AI",
      "Cartesia",
      "Voice Activity Detection",
      "Docker",
      "Render"
    ],
    "live": "https://pooja-voice-agent.onrender.com/",
    "gh": "https://github.com/ArpitaKhobragade/pooja-voice-agent",
    "access": true,
    "meta": [
      [
        "Type",
        "Independent project"
      ],
      [
        "Format",
        "Voice agent (CLI + browser)"
      ],
      [
        "Status",
        "Live on Render, access-protected"
      ],
      [
        "Focus",
        "Voice AI"
      ]
    ],
    "lede": "A multilingual AI voice agent for Hindi, English and Hinglish, with speech-to-text, text-to-speech, voice activity detection, interruption handling and a deterministic conversation manager.",
    "overview": [
      "Pooja introduces HostelPGDekho.com to PG (paying-guest accommodation) owners. She holds a spoken conversation in Hindi, English and Hinglish, follows an approved sales script, answers questions, and ends the conversation herself once the owner has decided.",
      "It runs two ways: from a terminal on a computer with a microphone, or in a browser with a Start call button, live status (listening, thinking, speaking) and a downloadable transcript. It grew out of Sia, my earlier Twilio and Pipecat voice agent; the deterministic core kept its structure while the persona, script and slots were rewritten and the local and browser pipelines are new."
    ],
    "problem_full": "A voice agent that lets the LLM decide everything is hard to trust. One misheard word can flip a yes into a no, the model can improvise commitments, and if the model service fails mid-call the conversation collapses. For outreach, the outcome of each conversation has to be controlled and testable.",
    "solution": [
      "I built the voice pipeline, the conversation manager, tool-call validation and fallback behaviour, the browser version with WebSocket streaming, the access protection, and the Docker and Render deployment.",
      "A <b>state machine decides what happens next and when the call ends</b>. The language model can only propose updates through validated tool calls, so a single misheard word cannot change the outcome. Unclear answers trigger a clarifying question instead of a guess."
    ],
    "arch_flow": [
      [
        "Microphone",
        "browser or CLI"
      ],
      [
        "VAD",
        "3 tiers"
      ],
      [
        "Sarvam STT",
        "saaras:v3"
      ],
      [
        "State machine + Groq",
        "validated tool calls"
      ],
      [
        "Cartesia TTS",
        "sonic-3.5"
      ],
      [
        "Speaker",
        "barge-in aware"
      ]
    ],
    "arch_text": [
      "<b>Pipeline:</b> microphone, voice activity detection, Sarvam speech-to-text, then the script and state machine with a Groq LLM, then Cartesia text-to-speech. In the browser version the same pipeline streams over a WebSocket and the browser cancels echo.",
      "<b>Models:</b> Groq <code>openai/gpt-oss-120b</code> with one bounded fallback to <code>gpt-oss-20b</code>. If the LLM fails completely the call ends with a short apology instead of crashing.",
      "<b>Voice activity detection:</b> Silero (optional), then <code>webrtcvad</code> (default), then an energy threshold. <b>Storage:</b> SQLite for transcripts. <b>Serving:</b> FastAPI, Docker, Render."
    ],
    "features_full": [
      "<b>Spoken, multilingual conversation:</b> Hindi, English and Hinglish, with yes / no / maybe understood in all three",
      "<b>Five phases:</b> Permission, Smart Search, Vacant-Bed Request Form, Free listing, Interest decision",
      "<b>Interruption handling:</b> talk over Pooja and she stops and continues sensibly",
      "<b>Handled without the LLM:</b> opt-out phrases (the call ends before any model call) and repeat requests (the exact last line is spoken again)",
      "<b>Honest behaviour:</b> she reads out the app link and never claims a message was sent; interested, not interested and busy each get their own closing",
      "<b>Offline mode:</b> a keyword-driven walkthrough of the script with no network",
      "<b>Protection for a public link:</b> access code, call-count and per-call time limits"
    ],
    "challenges": [
      "<b>Keeping outcomes deterministic while using an LLM.</b> A conversation manager validates tool calls and owns the end of the call; malformed tool calls are rejected before they can change state.",
      "<b>Failure behaviour.</b> A bounded model fallback, then a graceful end if the LLM fails entirely. Opt-out keeps working even if the model service is down.",
      "<b>Interruption without echo cancellation.</b> The CLI captures audio during playback to detect barge-in; a laptop speaker can leak into its own microphone, so headphones are recommended.",
      "<b>Latency and cost.</b> Synthesised sentences are cached so replays cost nothing, and long calls are capped to protect API credits.",
      "<b>Voice selection.</b> A terminal and a browser audition tool let me compare Cartesia voices, and saving a choice rewrites only one line of the environment file."
    ],
    "testing": "107 automated tests pass without network access (4 live-API tests are skipped when no keys are present). They cover state history and next-step selection, bilingual yes / no / maybe validation, rejection of bad tool calls, interruptions, duplicate-response suppression, provider request shapes, the bounded model fallback, and the full script with every objection path.",
    "framing": "<b>Not a telephone system.</b> Pooja is a browser and command-line voice agent. She talks through a microphone and speakers or the browser; there is no telephony or WhatsApp integration in the current implementation.",
    "limitations": [
      "Not a phone call: no telephony integration",
      "Not instant: each turn records until silence, transcribes, calls the model, then synthesises speech, so expect a few seconds of latency",
      "Interruptions are best effort without headphones",
      "Sarvam's synchronous endpoint handles about 30 seconds per utterance",
      "The offline mode is keyword-based, a script walkthrough rather than language understanding"
    ],
    "gallery": [
      [
        "pooja-pipeline.svg",
        "Voice pipeline: microphone, VAD, Sarvam STT, the deterministic conversation manager with the Groq LLM proposing validated tool calls, Cartesia TTS, speaker."
      ]
    ],
    "demo_note": true
  },
  {
    "slug": "penny",
    "num": "03",
    "name": "Penny",
    "kind": "Offline-First Expense Tracker",
    "mini_sub": "Offline-First Expense Tracker",
    "thumb": "mock-penny.webp",
    "cover": "mockw-penny.webp",
    "cover_tall": true,
    "desc": "A private Android app that works out how much you can safely spend today.",
    "problem": "Monthly budgets are hard to act on day to day, and most trackers need accounts or the cloud.",
    "features": [
      "Daily limit recalculated from budgets, bills and savings goals",
      "One-line expense entry through a rule-based parser, in English or Hinglish",
      "Optional bank SMS and UPI notification parsing, all on the device",
      "Biometric lock, backup and restore"
    ],
    "tech": [
      "JavaScript",
      "Capacitor",
      "Android (Java plugins)",
      "Rule-based NLP",
      "On-device parsing",
      "Unit testing"
    ],
    "demo": "https://drive.google.com/file/d/1JS8mFWv7YYlGVfkwA--S9wV4jS-E3-6l/view?usp=sharing",
    "gh": "https://github.com/ArpitaKhobragade/penny-expense-tracker-app",
    "apk": "https://github.com/ArpitaKhobragade/penny-expense-tracker-app/releases/download/v1.3/Penny.apk",
    "meta": [
      [
        "Type",
        "Independent project"
      ],
      [
        "Format",
        "Android app (Capacitor)"
      ],
      [
        "Status",
        "APK v1.3 + demo video"
      ],
      [
        "Focus",
        "Offline-first, privacy"
      ]
    ],
    "lede": "An offline-first Android expense tracker: local data storage, monthly budgets, daily limits, savings goals, and a rule-based parser for typed lines, bank SMS and UPI notifications.",
    "overview": [
      "Give Penny a monthly budget (or a budget for a trip) and it sets aside your bills and the money going into your goals, then spreads the rest over the days that are left. Spend less today and tomorrow's limit grows; overspend and it shrinks.",
      "Everything stays on the phone: there is no account and no cloud, and the README states the app has no internet permission."
    ],
    "problem_full": "A monthly budget does not tell you what you can spend <em>today</em>, and the apps that try usually need an account, a server, or access to your bank. For something as personal as spending, a tool that works fully offline and keeps data on the device is a stronger design.",
    "solution": [
      "I built the app (a Capacitor web app packaged for Android), the native Android plugins for SMS, UPI notifications, lock, widget and files, the budget and day-limit logic, and the unit-tested rule-based parser.",
      "The daily limit is computed in plain, testable logic: start with the monthly budget (or the plan's total), take off specific budgets that come out of it, take off bills that are due and the money going into goals, then share what is left over the days that remain, today included. A day given its own limit keeps that amount, and a day that has passed keeps the limit it had."
    ],
    "arch_flow": [
      [
        "Capacitor UI",
        "HTML, CSS, JS"
      ],
      [
        "Budget + day-limit logic",
        "pure JS, unit-tested"
      ],
      [
        "On-device storage",
        "versioned JSON keys"
      ],
      [
        "Java plugins",
        "SMS, UPI, widget, lock, files"
      ]
    ],
    "arch_text": [
      "<b>Offline-first by design:</b> all state lives in on-device storage under versioned keys; backups are plain files the user saves. There is no server. The manifest requests SMS, notification, boot and biometric permissions, and no internet permission.",
      "<b>Native bridge:</b> Java Capacitor plugins read bank SMS and UPI app notifications (Google Pay, PhonePe, Paytm, BHIM, CRED), keep a queue, draw a home-screen widget and handle the biometric lock. All of this is optional and off until the user turns it on.",
      "<b>Logic modules:</b> separate files for budget maths, day plans, goals, pots, cycles, bills and the recently-deleted store, each covered by tests."
    ],
    "features_full": [
      "<b>Daily limit:</b> what you can spend today, what is left of the month, and what you have spent",
      "<b>Add in one line:</b> <code>chai 20</code>, <code>auto 80 yesterday</code> or <code>movie 300 cash</code> become an amount, a category and a date",
      "<b>Day limits:</b> give particular days their own limit and see the effect on the days after",
      "<b>Specific budgets and periods:</b> money kept apart for Food, Shopping or Travel, or a trip with its own total and calendar",
      "<b>Savings goals:</b> a target and a time, with the amount to put away each day",
      "<b>Can I afford this?</b> type a price and see what it does to the limit",
      "<b>Bank SMS and UPI reminders:</b> a debit becomes an expense, a payment due becomes a bill, balances update, duplicates are recognised",
      "<b>Safety net:</b> a 30-day recently-deleted store, backup to a file, fingerprint lock, light and dark themes, a home-screen widget"
    ],
    "challenges": [
      "<b>Recomputing limits correctly</b> when a day is overspent, underspent or given its own limit, without breaking the days that already passed.",
      "<b>Parsing noisy input with rules.</b> One typed line in English or Hinglish, or a bank SMS or UPI alert, is turned into a structured entry with amount, category and date, with tests guarding the patterns.",
      "<b>Duplicate recognition</b> when the same transaction arrives as both an SMS and a notification.",
      "<b>Keeping everything on the device</b> while still offering backup, restore and a native widget."
    ],
    "testing": "The money logic has unit tests (<code>npm test</code> runs the suite), and the Android project has Java unit tests for the bank SMS filter, file naming, UPI app detection and widget model.",
    "framing": "<b>Rule-based, not AI.</b> Penny's natural-language parser is rule-based NLP with on-device parsing. It is not an LLM and not an AI-powered parser. This is a deliberate choice: it is predictable, testable, and works with no network.",
    "limitations": [
      "Android only, installed from an APK; Google Play Protect may warn when installing",
      "The parser understands the patterns it has rules for, and is not a general language model",
      "Data stays on one device unless you save a backup file yourself"
    ],
    "gallery": [
      [
        "penny-dark-home.webp",
        "Home: what you can spend today."
      ],
      [
        "penny-dark-add.webp",
        "Add an expense in one line."
      ],
      [
        "penny-dark-savings.webp",
        "Savings goals."
      ],
      [
        "penny-dark-monthly-budget.webp",
        "Monthly budget with specific budgets."
      ],
      [
        "penny-dark-new-goal-plan.webp",
        "Saving plan for a goal."
      ],
      [
        "penny-dark-specific-period.webp",
        "Specific period plan, for example a trip."
      ],
      [
        "penny-dark-bills.webp",
        "Bills and payday."
      ],
      [
        "penny-dark-recently-deleted.webp",
        "Recently deleted, with Restore."
      ]
    ],
    "phones_gallery": true
  },
  {
    "slug": "synchronikai",
    "num": "04",
    "name": "SynchronikAI",
    "kind": "ERP Knowledge Assistant (RAG)",
    "mini_sub": "ERP RAG Assistant",
    "thumb": "mock-synchronik.webp",
    "cover": "mockw-synchronik.webp",
    "desc": "An independently built retrieval-augmented assistant that answers staff questions about the Synchronik ERP from its documentation, with cited sources.",
    "problem": "A general chatbot invents menu paths. Keyword search misses paraphrases. Embedding search alone misses exact ERP terms.",
    "features": [
      "Documentation crawler with change detection",
      "FAISS + BM25 hybrid retrieval",
      "Relevance gate, grounded answers and validated citations",
      "Follow-up rewriting, PDF/DOCX attachments and screenshot questions"
    ],
    "tech": [
      "Python",
      "FastAPI",
      "FAISS",
      "BM25",
      "Sentence Transformers (MiniLM)",
      "Gemini 3.5 Flash Lite",
      "PostgreSQL",
      "React"
    ],
    "live": "https://synchronik-ai.vercel.app",
    "gh": "https://github.com/ArpitaKhobragade/synchronik-ai",
    "card_note": "The live knowledge base currently holds curated FAQ content. A full help-portal crawl is not completed on the live site. Cross-encoder reranking is implemented and evaluated but disabled in the live deployment.",
    "meta": [
      [
        "Type",
        "Independent project, built during my SyNchRoniK internship"
      ],
      [
        "Format",
        "RAG web app"
      ],
      [
        "Status",
        "Live: Vercel + Render"
      ],
      [
        "Focus",
        "Retrieval / RAG"
      ]
    ],
    "lede": "An ERP knowledge assistant built with retrieval-augmented generation: document crawling, embeddings, FAISS and BM25 hybrid retrieval, grounded generation and citation validation, designed and built by me independently, end to end.",
    "overview": [
      "Synchronik is a college ERP covering attendance, examinations, fees, OBE, library and more. SynchronikAI lets staff ask questions in plain language. It retrieves the relevant passages from Synchronik's help portal and has Gemini write an answer grounded in those passages, with the sources listed under the answer.",
      "Staff can also attach a PDF or DOCX to a conversation, or upload a screenshot of an error and ask about it."
    ],
    "problem_full": "The help portal documents a large ERP in long procedural pages, and staff need the exact menu path and steps quickly. A general chatbot invents menu paths and settings that do not exist. Keyword search misses paraphrased questions. Embedding search alone misses exact ERP terms such as ATKT or CO-PO. Staff also work from their own circulars and screenshots.",
    "solution": [
      "I independently built the complete system: the AI and retrieval architecture, the documentation crawler and ingestion, hybrid retrieval, the relevance gate and grounded generation, the Gemini integration, the FastAPI backend, PostgreSQL persistence and feedback loop, the React frontend, the evaluation harness and tests, and the deployment (backend and PostgreSQL on Render, frontend on Vercel).",
      "The system answers from the documentation when the evidence supports it, shows where each answer came from, and handles questions the documentation does not cover without inventing Synchronik-specific features."
    ],
    "arch_flow": [
      [
        "Crawler / uploads",
        "allow-list, robots.txt"
      ],
      [
        "Chunk + embed",
        "900 chars, MiniLM 384-d"
      ],
      [
        "FAISS + BM25",
        "fusion 0.65 / 0.35"
      ],
      [
        "Relevance gate",
        "answer or not"
      ],
      [
        "Gemini 3.5 Flash Lite",
        "streamed, grounded"
      ],
      [
        "Citation check",
        "validated [n]"
      ]
    ],
    "arch_text": [
      "<b>Ingestion:</b> a polite crawler (host allow-list, robots.txt, retries, content-hash change detection so unchanged pages are not re-embedded), plus uploads and a curated FAQ. Text is split into about 900-character chunks with 150 overlap that never cross a page or heading, embedded with <code>all-MiniLM-L6-v2</code> via FastEmbed and ONNX (384-dimensional, L2-normalised), and stored in PostgreSQL. FAISS (<code>IndexFlatIP</code>) and a BM25 index are rebuilt from the database at startup.",
      "<b>Retrieval:</b> top 20 from FAISS and top 20 from BM25, fused as <code>0.65 × cosine + 0.35 × normalised BM25</code>, then an optional cross-encoder rerank (<code>ms-marco-MiniLM-L-6-v2</code>). A relevance gate decides whether the evidence is strong enough to answer from the documentation.",
      "<b>Generation:</b> retrieved passages are de-duplicated, compressed and wrapped as untrusted <code>&lt;source&gt;</code> blocks. Gemini 3.5 Flash Lite answers only from those sources and cites them as [n]; invalid citations are stripped and only cited sources are returned. A stream guard blocks any answer that would reveal a configured secret or the system prompt. Answers stream to the React frontend over Server-Sent Events."
    ],
    "features_full": [
      "<b>Hybrid retrieval:</b> FAISS semantic search plus BM25 keyword search with score fusion",
      "<b>Relevance gate:</b> weak evidence never produces a documentation answer; the question gets a general answer that is forbidden from describing Synchronik-specific screens, or is declined",
      "<b>Grounded generation with validated citations</b> and an evidence-based confidence score",
      "<b>Follow-up handling:</b> follow-ups are rewritten into standalone queries using the conversation history",
      "<b>Chat attachments and screenshots:</b> PDF/DOCX visible only inside their own conversation; images are read, then the documentation is searched for what they show",
      "<b>Operations:</b> streaming with Stop and regenerate, persistent conversations, answer feedback stored in PostgreSQL, admin analytics, structured logs with per-stage timings"
    ],
    "challenges": [
      "<b>Hybrid score fusion.</b> Semantic search handles paraphrase while BM25 catches exact ERP terms; the weights were tuned on a development set and checked on a held-out set.",
      "<b>Deciding when not to answer from the docs.</b> A relevance gate with separate thresholds for answering and for which chunks enter the prompt.",
      "<b>Prompt-injection hygiene.</b> Retrieved text is treated as untrusted data: tag-like markup is neutralised and instruction-like text is flagged.",
      "<b>Fitting memory limits.</b> The cross-encoder reranker raises peak memory to about 577 MB, over the 512 MB host, so it is disabled in the live deployment.",
      "<b>Evaluating honestly.</b> Retrieval is measured against hand-labelled answer locations, separately from end-to-end answer quality."
    ],
    "eval_title": "Retrieval evaluation (development set, 92 queries)",
    "eval_rows": [
      [
        "FAISS",
        "0.817",
        "0.927",
        "0.474",
        "0.880"
      ],
      [
        "BM25",
        "0.756",
        "0.850",
        "0.434",
        "0.804"
      ],
      [
        "Hybrid",
        "0.810",
        "0.916",
        "0.480",
        "0.891"
      ],
      [
        "Hybrid + reranking",
        "0.831",
        "0.935",
        "0.590",
        "0.989"
      ]
    ],
    "eval_note": "Recorded in the repository on a 17-document corpus (714 chunks), k = 5. On the 20-query held-out set, hybrid + reranking scored MRR 0.933 and gate accuracy 0.95. The evaluation sets are small and written by me, so these figures show that the pipeline works and where it is weak; they are not an independent accuracy benchmark. Gate accuracy is a retrieval-decision metric, not end-to-end answer accuracy.",
    "testing": "The backend has unit, integration, quality and safety tests that run with fake model providers (no network), and the repository includes a CI workflow. The retrieval evaluation (<code>backend/evaluation</code>) reports Recall@5, MRR, context precision and gate accuracy across four configurations.",
    "framing": "<b>What the live demo currently contains.</b> The live knowledge base holds curated FAQ content, not a completed full help-portal crawl. Cross-encoder reranking is implemented and evaluated, but it is disabled in the current live deployment because of memory limits, so the live system runs FAISS + BM25 hybrid retrieval without reranking. The crawler and an opt-in scheduled refresh exist in the code.",
    "limitations": [
      "Free hosting: the backend sleeps after 15 idle minutes (about a minute to wake)",
      "No user accounts; anyone who knows a conversation id can read it",
      "Single-instance design: the index, rate limits and job queue live in process memory",
      "Gemini's free tier allows only a small number of requests a day",
      "No OCR for scanned PDFs",
      "Evaluation sets are small and developer-written"
    ],
    "gallery": [
      [
        "synchronik-homepage.webp",
        "Home screen with suggested questions."
      ],
      [
        "synchronik-documentation-answer.webp",
        "An answer with its help-portal sources listed."
      ],
      [
        "synchronik-document-attachment.webp",
        "An attached DOCX circular summarised, then queried."
      ],
      [
        "synchronik-image-question.webp",
        "A screenshot of an error explained with the matching help page."
      ],
      [
        "synchronik-knowledge-base.webp",
        "Knowledge Base page (public view)."
      ]
    ]
  },
  {
    "slug": "labscan",
    "num": "05",
    "name": "LabScan",
    "kind": "Explainable Lab Report Analyzer",
    "mini_sub": "Explainable Lab Report Analyzer",
    "thumb": "mock-labscan.webp",
    "cover": "mockw-labscan.webp",
    "desc": "A deterministic rules engine that reads a lab report, checks each value against its reference range and explains every finding with its evidence trail.",
    "problem": "A lab report is a page of numbers that most people can't interpret, and black-box output is hard to trust.",
    "features": [
      "5 input formats: PDF, CSV, TSV, TXT, JSON",
      "252 normalized parameters and 1,094 aliases",
      "82 source-cited rules, reference ranges and unit standardization",
      "Evidence Graph and a 7-stage Reasoning Trace"
    ],
    "tech": [
      "Python",
      "FastAPI",
      "pdfplumber",
      "React",
      "TypeScript"
    ],
    "live": "https://labscan-two.vercel.app",
    "gh": "https://github.com/ArpitaKhobragade/labscan-lab-report-analyzer",
    "card_note": "Rule-based: there is no trained model and no LLM. Informational only; it does not diagnose.",
    "meta": [
      [
        "Type",
        "NirogGyan internship project"
      ],
      [
        "Format",
        "Web app + rules engine"
      ],
      [
        "Status",
        "Live on Vercel"
      ],
      [
        "Focus",
        "Explainable analysis"
      ]
    ],
    "lede": "An explainable, deterministic laboratory report analysis system: a clinical-rules engine that extracts, normalizes and grades lab values, detects patterns with source-cited rules, and shows the evidence trail behind every finding.",
    "overview": [
      "LabScan reads a lab report and answers three questions in plain language: what is normal, what needs attention, and what to do next. It checks every result against its reference range and looks for patterns across related tests, linking those patterns to a 129-condition medical reference.",
      "The reasoning is deterministic and rule-based. The same report always gives the same answer, and every output traces back to the values and rules that produced it. It was built during my NirogGyan internship, where it is described as the Explainable Lab Report Analyzer."
    ],
    "problem_full": "A lab report is a page of numbers, units and reference ranges, and most people cannot tell which values matter or what to ask their doctor. Tools that answer with an opaque score are hard to trust, and in a medical setting an unexplained output is a liability.",
    "solution": [
      "I built the extraction, normalization, rule engine, explainability layer, the FastAPI backend and the React and TypeScript frontend. All clinical knowledge lives in versioned JSON configuration that is validated at start-up, separate from the code.",
      "Because the engine is a rules engine and not a model, every finding can be traced from the raw value, through the cited rule that fired, to the suggested action. Nothing in an explanation is inferred after the fact: it is built only from records the pipeline kept."
    ],
    "arch_flow": [
      [
        "Lab report",
        "5 formats"
      ],
      [
        "Extraction",
        "value, unit, range, source path"
      ],
      [
        "Normalization",
        "252 parameters"
      ],
      [
        "Document check + gates",
        "reject non-lab files"
      ],
      [
        "82-rule pattern engine",
        "source-cited"
      ],
      [
        "Evidence aggregation",
        "255 links, noisy-OR"
      ],
      [
        "Findings + action plan",
        "explained"
      ]
    ],
    "arch_text": [
      "<b>Extraction</b> reads each test name, value, unit and range from PDF tables and text (pdfplumber), CSV, TSV, TXT or nested JSON, keeping a source path for every value. <b>Normalization</b> resolves names through 1,094 aliases, converts units, picks the reference range (the report's own range first), computes 9 derived values from measured inputs only, and grades each result.",
      "<b>Document check and exclusion gates</b> reject files that are not lab reports, and an explicit negative result (for example non-reactive HBsAg) rules its condition out. The <b>pattern engine</b> evaluates 82 rules, each citing its clinical source, over related tests together (for example lipids, or glucose with HbA1c).",
      "<b>Evidence aggregation</b> maps fired patterns onto a 129-condition reference through 255 weighted links and pools them per condition with a noisy-OR: <code>score = 1 − Π (1 − min(0.97, contribution))</code>. Low data coverage can only lower a level, and the score measures how strongly configured evidence is present, not a probability of disease.",
      "<b>Serving:</b> one FastAPI application serves the API and the built React interface. There is no database, and uploads are processed in memory and never written to disk."
    ],
    "features_full": [
      "<b>Reads real report formats:</b> PDF, CSV, TSV, TXT and nested JSON",
      "<b>Normalization:</b> 252 parameters, 1,094 aliases, unit conversion, sex-aware reference ranges, duplicate resolution",
      "<b>Plain-language results:</b> Important, Needs attention or Normal beside the normal range, with a one-line reason and a same-day alert when a value needs urgent care",
      "<b>Pattern detection:</b> 82 source-cited rules across related tests",
      "<b>Explainability:</b> an interactive Evidence Graph and a seven-stage Reasoning Trace for every signal, from raw value to suggested action",
      "<b>Review tools:</b> a results explorer with search, a Data Coverage map of all rules, a prioritised Action Plan, Clinical Reference rows quoted verbatim, and a Technical Audit with measured stage timings",
      "<b>Export:</b> print or save as PDF, copy a text summary, or download the JSON"
    ],
    "challenges": [
      "<b>Reading varied PDFs.</b> Extracting tables and text layers from different report layouts while recording where each value came from.",
      "<b>Normalizing names and units</b> across 252 parameters and 1,094 aliases, and choosing the right sex-aware range.",
      "<b>Rejecting non-lab files</b> with a document check and exclusion gates, returning the verdict and what was found.",
      "<b>Traceability.</b> The Evidence Graph and Reasoning Trace are generated only from records the pipeline kept.",
      "<b>Honest scoring.</b> Coverage caps ensure sparse data can only lower a level, and the score is explicitly not a probability."
    ],
    "testing": "The repository reports 327 passing pytest tests, plus Vitest tests, strict TypeScript checking and validation scripts. The health endpoint of the live deployment reports the same configuration counts (252 parameters, 1,094 aliases, 82 cohorts, 255 links).",
    "framing": "<b>Rule-based by design.</b> LabScan is an explainable, deterministic system. It is not a trained ML model and does not use an LLM. It is an informational and explainability tool, not a diagnostic one, and not a substitute for professional medical advice.",
    "limitations": [
      "Informational only; it does not diagnose",
      "Optional OCR is off by default, so scanned PDFs may not work",
      "Some count-type parameters have no reference interval",
      "On Vercel the upload limit is 4 MB"
    ],
    "gallery": [
      [
        "labscan-02-results-overview.webp",
        "Results overview: a plain-language summary, alerts and result counts."
      ],
      [
        "labscan-03-needs-attention.webp",
        "Findings that need attention."
      ],
      [
        "labscan-05-finding-explained.webp",
        "A single finding explained."
      ],
      [
        "labscan-06-evidence-graph.webp",
        "Interactive Evidence Graph."
      ],
      [
        "labscan-08-reasoning-trace.webp",
        "Seven-stage Reasoning Trace."
      ],
      [
        "labscan-09-results-explorer.webp",
        "Lab Results explorer."
      ],
      [
        "labscan-13-technical-audit.webp",
        "Technical Audit with measured stage timings."
      ]
    ]
  }
];
export const CAULI: Additional = {
  "name": "CauliCare",
  "kind": "Explainable cauliflower leaf-disease screening",
  "desc": "CauliCare is an explainable cauliflower leaf-disease screening service. A DINOv2-based validator first rejects non-leaf images. A CNN then classifies the leaf into four classes, with Grad-CAM showing the regions it relied on and similar reference images retrieved through FAISS. It reports 87.9% accuracy (macro F1 0.891) on a small 99-image held-out set. It is a screening aid, not a diagnostic tool.",
  "tech": [
    "Python",
    "Flask",
    "TensorFlow/Keras",
    "ONNX Runtime",
    "DINOv2",
    "FAISS",
    "Docker",
    "Render"
  ],
  "live": "https://caulicare.onrender.com/",
  "gh": "https://github.com/ArpitaKhobragade/caulicare-disease-detection",
  "img": "mockw-caulicare.webp",
  "caveats": "Caveats from the repository: a small test set, a single regional dataset, over-confident scores, and Bacterial spot rot and Downy Mildew are often confused."
};
export const BIO = "I'm Arpita Khobragade, a B.Tech student in Data Science and Engineering at IIT Mandi. I build practical AI applications end to end: the model layer, the backend, the interface and the tests around them. My strongest work is in voice-based conversational systems and retrieval pipelines, and I care most about whether a system's behavior can be explained, verified and measured.";
export const JOURNEY = "I started with data science and machine learning, then grew more interested in building complete AI applications rather than isolated models. That led me to voice agents, retrieval systems and practical AI products. Across all of them I focus on reliability and real-world usability: does the system behave predictably, and can someone check why it said what it said?";
export const INTERESTS: string[] = [
  "Voice and conversational interfaces",
  "Retrieval and grounded generation",
  "Validation and guardrails around LLM output",
  "Explainable data analysis",
  "Evaluating AI systems with measurable tests"
];
export const GOALS = "I aspire to become an AI Engineer who builds AI products people can actually depend on. I'm drawn to voice and retrieval systems where the model's output has to be <em>correct, grounded and explainable</em>, not just impressive in a demo. Over time I want to design and ship systems that people use every day, and to make traceability, testing and measurable quality a standard part of how AI gets built.";
export const PRINCIPLES: Principle[] = [
  [
    "Deterministic Core",
    "Decisions that must be right belong to predictable, testable logic, not the model.",
    [
      [
        "Pooja:",
        "a 5-phase state machine owns the call outcome. The LLM may only propose validated tool calls, and malformed ones are rejected."
      ],
      [
        "Talkzy:",
        "pace, filler words and reading accuracy are counted in code. The LLM writes only the feedback."
      ]
    ]
  ],
  [
    "Grounded Intelligence",
    "Answers should rest on evidence you can inspect.",
    [
      [
        "SynchronikAI:",
        "answers come only from retrieved passages, a relevance gate blocks weak evidence, and invalid citations are stripped."
      ],
      [
        "Talkzy:",
        "every quote in a report is checked against the transcript."
      ],
      [
        "LabScan:",
        "every finding traces to the exact input value and the cited rule that fired."
      ]
    ]
  ],
  [
    "Measurable Systems",
    "Systems should be judged by tests and measurements, not demos.",
    [
      [
        "SynchronikAI:",
        "a labelled retrieval evaluation (Recall@5, MRR) with a held-out set. The sets are small and self-written, and the project page says so."
      ],
      [
        "Talkzy:",
        "planted-mistake evaluation sessions."
      ],
      [
        "Test suites:",
        "Talkzy 5,561 unit tests, Pooja 107 tests, LabScan 327 tests."
      ]
    ]
  ]
];
export const ACHIEVEMENTS: Achievement[] = [
  [
    "2025",
    "Grand Finale Qualifier",
    "Cyber for Her Hackathon: qualified for the Grand Finale"
  ],
  [
    "2024",
    "Second Round Qualifier",
    "Smart India Hackathon (SIH), National Level: advanced to the second round"
  ]
];
export const JOBS: Job[] = [
  {
    "role": "AI Engineer Intern",
    "co": "SyNchRoniK",
    "when": "May 2026 – Nov 2026",
    "bullets": [
      "Independently built SynchronikAI, a RAG-based ERP assistant, end to end: architecture, document ingestion and crawling, hybrid retrieval (FAISS + BM25) with relevance filtering, Gemini 3.5 Flash Lite answering only from retrieved documentation with citation validation, evaluation, testing and deployment.",
      "Engineered the FastAPI backend and PostgreSQL feedback loop, and wrote SQL on Oracle Database and PostgreSQL for the retrieval and reporting pipelines."
    ],
    "tech": [
      "Python",
      "FastAPI",
      "SQL",
      "Oracle Database",
      "PostgreSQL",
      "FAISS",
      "BM25",
      "Sentence Transformers",
      "Gemini API"
    ],
    "link": [
      "/projects/synchronikai",
      "Read the SynchronikAI case study"
    ]
  },
  {
    "role": "AI and Data Intern",
    "co": "NirogGyan",
    "when": "Jul 2026 – Nov 2026",
    "bullets": [
      "Audited the Clinical Wellness Score (CWS) algorithm across 75,570+ patient records, found missing scoring rules and delivered corrected configurations.",
      "Built a CAP-aligned data homogenization pipeline (fuzzy matching, unit conversion, reference-range standardization) and a Streamlit dashboard.",
      "Built the Explainable Lab Report Analyzer (FastAPI, React, TypeScript) that reads lab reports in 5 file formats and normalizes 252 parameters with sex-aware ranges using 82 source-cited rules.",
      "Contributed to the knowledge base for KB Bot: a source-cited knowledge layer where documents compiled into structured cards with no LLM tokens, so answers were traceable, quick and cheap."
    ],
    "tech": [
      "Python",
      "Pandas",
      "SQL",
      "FastAPI",
      "React",
      "TypeScript",
      "Streamlit",
      "Power BI",
      "JSON"
    ],
    "link": [
      "/projects/labscan",
      "Read the LabScan case study"
    ]
  }
];
export const SKILLS: Skill[] = [
  [
    "code",
    "Programming and Data",
    [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "Pandas",
      "Data Validation",
      "Streamlit",
      "Power BI",
      "Git"
    ]
  ],
  [
    "brain",
    "AI and Machine Learning",
    [
      "scikit-learn",
      "TensorFlow/Keras",
      "CNNs",
      "DINOv2",
      "Grad-CAM",
      "ONNX Runtime"
    ]
  ],
  [
    "search",
    "Generative AI and RAG",
    [
      "RAG",
      "Embeddings",
      "Sentence Transformers",
      "FAISS",
      "BM25",
      "Hybrid retrieval",
      "Cross-encoder reranking",
      "Gemini API",
      "Groq",
      "Prompt engineering",
      "LLM evaluation"
    ]
  ],
  [
    "mic",
    "Voice AI and Speech",
    [
      "Speech-to-text",
      "Text-to-speech",
      "Voice activity detection (Silero, webrtcvad)",
      "Sarvam AI",
      "Cartesia",
      "Interruption handling",
      "Pipecat"
    ]
  ],
  [
    "db",
    "Backend and Databases",
    [
      "FastAPI",
      "Flask",
      "Next.js API routes",
      "WebSockets",
      "PostgreSQL",
      "Oracle Database",
      "SQLite",
      "Upstash Redis"
    ]
  ],
  [
    "tool",
    "Development Tools",
    [
      "Docker",
      "Render",
      "Vercel",
      "pytest",
      "Vitest",
      "Playwright",
      "Capacitor / Android"
    ]
  ]
];
