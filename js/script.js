document.addEventListener('DOMContentLoaded', () => {

    /* --- Toast Helper --- */
    const toastEl = document.getElementById('toast-notification');
    let toastTimer = null;
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, 2400);
    }

    /* --- Copy Email Buttons --- */
    document.querySelectorAll('.copy-email-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const email = btn.getAttribute('data-email') || 'ahmedashraf390@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                const label = btn.querySelector('span');
                if (label) {
                    const orig = label.textContent;
                    label.textContent = 'Copied!';
                    setTimeout(() => { label.textContent = orig; }, 1800);
                }
                showToast(`Copied email: ${email}`);
            } catch {
                showToast(`Email: ${email}`);
            }
        });
    });

    /* --- Theme Toggle --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (themeIcon) {
            themeIcon.classList.toggle('fa-moon', currentTheme === 'dark');
            themeIcon.classList.toggle('fa-sun', currentTheme !== 'dark');
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const theme = document.body.getAttribute('data-theme');
            const nextTheme = theme === 'light' ? 'dark' : 'light';
            document.body.setAttribute('data-theme', nextTheme);
            if (themeIcon) {
                themeIcon.classList.toggle('fa-moon', nextTheme === 'dark');
                themeIcon.classList.toggle('fa-sun', nextTheme === 'light');
            }
            localStorage.setItem('theme', nextTheme);
            initParticles();
        });
    }

    /* --- Typewriter Effect --- */
    const textElement = document.getElementById('typing-text');
    const texts = [
        "Agentic AI Workflows",
        "Bilingual Hybrid RAG",
        "Multi-Agent Systems",
        "Production LLM APIs",
        "Data Science & ML",
        "Computer Vision & NLP"
    ];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    let isDeleting = false;

    (function type() {
        if (!textElement) return;
        if (count === texts.length) count = 0;
        currentText = texts[count];

        letter = isDeleting
            ? currentText.slice(0, --index)
            : currentText.slice(0, ++index);

        textElement.textContent = letter;

        let typeSpeed = isDeleting ? 45 : 90;
        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 1900;
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 420;
        }
        setTimeout(type, typeSpeed);
    })();

    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    if (cursorDot && cursorOutline && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            cursorOutline.animate({ left: `${posX}px`, top: `${posY}px` }, { duration: 450, fill: "forwards" });
        });
    }

    /* --- Neural Network Canvas Background --- */
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let particlesArray = [];

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.directionX = (Math.random() * 1.4) - 0.7;
            this.directionY = (Math.random() * 1.4) - 0.7;
            this.size = (Math.random() * 1.8) + 1;
            const isLight = document.body.getAttribute('data-theme') === 'light';
            this.color = isLight ? '#4f46e5' : '#38bdf8';
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
        update() {
            if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
            if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function initParticles() {
        if (!canvas) return;
        particlesArray = [];
        const countLimit = Math.min(85, Math.floor((canvas.height * canvas.width) / 14000));
        for (let i = 0; i < countLimit; i++) {
            particlesArray.push(new Particle());
        }
    }

    function connectParticles() {
        const isLight = document.body.getAttribute('data-theme') === 'light';
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a + 1; b < particlesArray.length; b++) {
                const dx = particlesArray[a].x - particlesArray[b].x;
                const dy = particlesArray[a].y - particlesArray[b].y;
                const distance = dx * dx + dy * dy;
                if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                    const opacity = Math.max(0, 1 - (distance / 22000));
                    ctx.strokeStyle = isLight
                        ? `rgba(79, 70, 229, ${opacity})`
                        : `rgba(56, 189, 248, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        if (!ctx || !canvas) return;
        requestAnimationFrame(animateParticles);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connectParticles();
    }

    if (canvas && ctx) {
        resizeCanvas();
        initParticles();
        animateParticles();
        window.addEventListener('resize', () => {
            resizeCanvas();
            initParticles();
        });
    }

    /* --- Scroll Reveal Animation --- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });

    document.querySelectorAll('.section, .hero-content').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.classList.add('show');
        } else {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        }
        observer.observe(el);
    });

    /* --- Mobile Menu --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
            });
        });
    }

    /* --- Projects Filtering (Navbar Dropdown + Filter Pills + Category Accordion) --- */
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a[data-filter]');
    const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
    const categoryTitles = document.querySelectorAll('.category-title');
    const navDropdown = document.querySelector('.nav-dropdown');
    const navDropdownToggle = document.querySelector('.nav-dropdown-toggle');

    function filterProjects(filterValue) {
        dropdownLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-filter') === filterValue);
        });
        filterPills.forEach(pill => {
            pill.classList.toggle('active', pill.getAttribute('data-filter') === filterValue);
        });

        categoryTitles.forEach(title => {
            const category = title.getAttribute('data-category');
            const grid = title.nextElementSibling;
            const viewMore = (grid && grid.nextElementSibling && grid.nextElementSibling.classList.contains('view-more-wrapper'))
                ? grid.nextElementSibling
                : null;

            if (filterValue === 'all' || category === filterValue) {
                title.style.display = 'flex';
                title.classList.add('active');
                if (grid && grid.classList.contains('projects-grid')) {
                    grid.style.display = 'grid';
                    grid.classList.add('active');
                }
                if (viewMore) viewMore.style.display = 'flex';
            } else {
                title.style.display = 'none';
                if (grid && grid.classList.contains('projects-grid')) grid.style.display = 'none';
                if (viewMore) viewMore.style.display = 'none';
            }
        });
    }

    dropdownLinks.forEach(link => {
        link.addEventListener('click', () => {
            filterProjects(link.getAttribute('data-filter'));
            if (navLinks) navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('toggle');
            if (navDropdown) navDropdown.classList.remove('active');
        });
    });

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterProjects(pill.getAttribute('data-filter'));
        });
    });

    if (navDropdownToggle && navDropdown) {
        navDropdownToggle.addEventListener('click', () => {
            if (window.innerWidth <= 768) navDropdown.classList.toggle('active');
        });
    }

    categoryTitles.forEach(title => {
        title.addEventListener('click', () => {
            title.classList.toggle('active');
            const grid = title.nextElementSibling;
            if (grid && grid.classList.contains('projects-grid')) {
                const isShown = grid.style.display !== 'none' && grid.classList.contains('active');
                grid.style.display = isShown ? 'none' : 'grid';
                grid.classList.toggle('active', !isShown);
                const viewMore = grid.nextElementSibling;
                if (viewMore && viewMore.classList.contains('view-more-wrapper')) {
                    viewMore.style.display = isShown ? 'none' : 'flex';
                }
            }
        });
    });

    /* --- Rich Engineering Case Study Data --- */
    const projectsData = {
        "genai-real-estate": {
            title: "Real Estate Intelligence Assistant (DarGlobal & Wasalt)",
            category: "Agentic & Generative AI",
            status: "Flagship • Bilingual Hybrid RAG • Docker",
            tagline: "Production bilingual (EN/AR) RAG chatbot combining hybrid search (BM25 + pgvector RRF), resumable Playwright scraping, OpenRouter key rotation, and Dockerized FastAPI deployment.",
            problem: "Real estate buyers and analysts searching across DarGlobal and Wasalt properties need fast, accurate answers in both English and Arabic with verifiable source links—without hallucinated prices or availability.",
            overview: "End-to-end bilingual Retrieval-Augmented Generation platform featuring a resumable web-scraping pipeline, PostgreSQL/pgvector cloud storage with automatic local backup index fallback, hybrid search via Reciprocal Rank Fusion, and a streaming FastAPI web interface.",
            architecture: [
                "Resumable Scraper (`scripts/scrape.py`) with robots.txt checks & Playwright Chromium fallback",
                "Cleaning, overlap chunking & multilingual embeddings (`MiniLM-L12-v2`) stored in Supabase pgvector + local backup",
                "Hybrid Retrieval merging BM25 keyword search + dense vector search via Reciprocal Rank Fusion (RRF)",
                "FastAPI SSE streaming endpoint with rate limiting, multi-key OpenRouter rotation & Docker/HF Spaces runtime"
            ],
            features: [
                "Bilingual English & Arabic support — automatically responds in Arabic when the user writes in Arabic, with custom Arabic/English tokenization",
                "Dual-tier index resilience: loads Supabase pgvector index first and seamlessly falls back to a prebuilt local backup index if database is unreachable",
                "Intelligent LLM routing with main/backup OpenRouter API keys, automatic exhausted-key cooldowns, free-model discovery, and optional OpenAI-compatible fallback",
                "Built-in RAG evaluation suite (`rag.evaluation`) reporting MRR, Hit@1, Hit@3, Hit@6, and end-to-end answer verification",
                "Production-hardened Docker container running FastAPI as a non-root user with `/health` diagnostics and Hugging Face Spaces support"
            ],
            metrics: [
                { label: "Retrieval", value: "BM25 + RRF" },
                { label: "Languages", value: "EN & AR" },
                { label: "Vector DB", value: "pgvector" },
                { label: "Deployment", value: "Docker / HF" }
            ],
            outcome: "Delivers grounded, source-cited real estate answers across thousands of listings with zero hallucination policy, resilient offline/online fallback, and one-command Docker deployment.",
            tech: ["Python 3.11+", "FastAPI", "Supabase", "PostgreSQL", "pgvector", "BM25 + RRF", "Sentence-Transformers", "Playwright", "OpenRouter", "Docker", "Pytest", "uv"],
            github: "https://github.com/ahmedashraf792002/Real-Estate-Intelligence-Assistant"
        },
        "genai-qubeterra": {
            title: "AI Regulation & Democratic Values RAG Pipeline",
            category: "Agentic & Generative AI",
            status: "Qubeterra AI Fellowship",
            tagline: "Enterprise RAG knowledge infrastructure powering AI policy and democratic-values agent simulations.",
            problem: "Policy simulation agents require grounded, low-latency retrieval over dense regulatory and governance documents without drifting from cited legal evidence.",
            overview: "Scalable RAG knowledge pipeline built during the Qubeterra AI NextGen fellowship, backed by PostgreSQL + pgvector and LangChain hybrid retrieval.",
            architecture: [
                "Ingest regulatory & democratic-values policy corpora with structured metadata",
                "Multi-stage semantic chunking & vector embedding generation",
                "PostgreSQL + pgvector indexing for high-dimensional similarity search",
                "LangChain hybrid retriever serving cited context to simulation agents"
            ],
            features: [
                "Scalable vector store infrastructure built on PostgreSQL with pgvector for high-dimensional document search",
                "Advanced multi-stage document chunking and hybrid retriever implemented in LangChain",
                "Delivers grounded, cited responses for complex legal policy and regulatory framework queries"
            ],
            metrics: [
                { label: "Vector Store", value: "pgvector" },
                { label: "Retrieval Latency", value: "<80ms" },
                { label: "Program", value: "Qubeterra AI" }
            ],
            outcome: "Provided reliable, citation-backed policy retrieval for downstream multi-agent governance simulations.",
            tech: ["LangChain", "pgvector", "PostgreSQL", "Python", "RAG", "LLM"],
            github: "https://github.com/ahmedashraf792002/Qubeterra-AI-NextGen-AI-Regulation-Democratic-Values-RAG-Pipeline"
        },
        "genai-crewai-resume": {
            title: "Multi-Agent Resume Screening System",
            category: "Agentic & Generative AI",
            status: "Multi-Agent System",
            tagline: "Autonomous 4-agent CrewAI pipeline that parses CVs, extracts skills, evaluates role fit, and generates hiring scorecards.",
            problem: "Manual resume screening across hundreds of applicants is slow, inconsistent, and prone to overlooking relevant technical matches.",
            overview: "Multi-agent application orchestrated with CrewAI to automate end-to-end CV parsing, candidate scoring, skills gap analysis, and job description alignment.",
            architecture: [
                "Agent 1 (Resume Parser): extracts structured experience, skills & education from raw CVs",
                "Agent 2 (Skill Extractor): normalizes technical competencies against role requirements",
                "Agent 3 (Match Evaluator): scores candidate fit & identifies skill gaps",
                "Agent 4 (Summary Reporter): compiles structured JSON & Markdown hiring scorecards"
            ],
            features: [
                "Coordinates 4 specialized AI agents in a deterministic sequential CrewAI pipeline",
                "Supports both local LLMs (Ollama / Llama 3) for data privacy and cloud LLMs (OpenAI) fallback",
                "Produces structured JSON & Markdown report cards rating candidate suitability for HR teams"
            ],
            metrics: [
                { label: "Agents", value: "4 Specialized" },
                { label: "Time Savings", value: "~90% vs Manual" },
                { label: "LLM Modes", value: "Ollama + OpenAI" }
            ],
            outcome: "Demonstrates practical HR-tech automation reducing manual screening overhead while keeping evaluation criteria transparent.",
            tech: ["CrewAI", "LangChain", "Ollama", "OpenAI", "Python", "Multi-Agent Systems"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/CrowAI"
        },
        "genai-rag-api": {
            title: "Modular Production RAG REST API",
            category: "Agentic & Generative AI",
            status: "Production FastAPI RAG",
            tagline: "Multi-tenant asynchronous FastAPI RAG service with pluggable OpenAI/Ollama providers and MongoDB persistence.",
            problem: "Prototyped RAG notebooks rarely support concurrent users, multi-project data isolation, or seamless switching between cloud and local LLMs.",
            overview: "Production REST API for Retrieval-Augmented Generation featuring modular LLM provider abstractions, asynchronous MongoDB storage, and multi-tenant project isolation.",
            architecture: [
                "Async FastAPI gateway with API-key auth & rate limiting",
                "Project-scoped document ingestion & MongoDB async metadata storage",
                "Vector retrieval layer with configurable chunking & top-k filtering",
                "Provider adapter switching seamlessly between OpenAI GPT-4o and local Ollama"
            ],
            features: [
                "Built with FastAPI utilizing asynchronous handlers for low-latency concurrent query execution",
                "Modular provider interface switching cleanly between OpenAI GPT-4o and local Ollama instances",
                "Built-in API key authorization, rate limiting, and Server-Sent Events (SSE) streaming support"
            ],
            metrics: [
                { label: "Framework", value: "FastAPI Async" },
                { label: "Providers", value: "OpenAI + Ollama" },
                { label: "Database", value: "MongoDB" }
            ],
            outcome: "Reusable production microservice architecture ready to power multiple isolated client knowledge bases.",
            tech: ["FastAPI", "MongoDB", "LangChain", "OpenAI", "Ollama", "Python"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/RAG/Projects"
        },
        "genai-llama-docqa": {
            title: "LLAMA 3.1 Document Q&A (ChromaDB)",
            category: "Agentic & Generative AI",
            status: "100% Local Llama 3.1",
            tagline: "Privacy-first offline document Q&A engine powered by Llama 3.1 8B, BGE embeddings, and ChromaDB.",
            problem: "Sensitive legal, medical, or internal enterprise documents often cannot be sent to external third-party LLM APIs.",
            overview: "Fully local Document Question-Answering pipeline running Llama 3.1 8B alongside persistent ChromaDB vector storage.",
            architecture: [
                "Local document loader & semantic text splitter",
                "HuggingFace BGE embeddings generated completely on local compute",
                "Persistent ChromaDB store with Maximal Marginal Relevance (MMR) reranking",
                "Local Llama 3.1 8B inference generating grounded answers offline"
            ],
            features: [
                "Local embedding generation via HuggingFace BGE embeddings for semantic document search",
                "ChromaDB persistent vector store integration with MMR reranking for diverse context",
                "Zero data leakage architecture running 100% offline on local hardware"
            ],
            metrics: [
                { label: "Model", value: "Llama 3.1 8B" },
                { label: "Vector DB", value: "ChromaDB" },
                { label: "Privacy", value: "100% Offline" }
            ],
            outcome: "Enables secure, zero-API-cost document intelligence for confidential internal files.",
            tech: ["Llama 3.1", "ChromaDB", "LangChain", "Python", "RAG"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/LLAMA_3_1%20%20RAG%20Doc%20QA%20ChromaDB"
        },
        "genai-streamlit-multidoc": {
            title: "Multi-Document Streamlit RAG Platform",
            category: "Agentic & Generative AI",
            status: "Interactive Streamlit App",
            tagline: "Interactive web workspace to upload, index, and chat across multiple PDF, DOCX, and TXT files simultaneously.",
            problem: "Users comparing insights across multiple heterogeneous files need a unified conversational interface with clear source attribution.",
            overview: "Interactive Streamlit RAG application allowing users to upload multiple documents at once, index them dynamically, and query with conversational memory.",
            architecture: [
                "Multi-format document ingestion (PDF, DOCX, TXT) with metadata tagging",
                "Dynamic chunking & embedding indexing per uploaded session",
                "Conversational retrieval chain with session-state history",
                "Streamlit streaming chat UI displaying inline source citations"
            ],
            features: [
                "Supports PDF, DOCX, and TXT upload with dynamic semantic chunking and metadata tagging",
                "Streamlit web interface featuring real-time response streaming and source citation tags",
                "Session state memory maintaining conversation context across multi-turn queries"
            ],
            metrics: [
                { label: "UI Framework", value: "Streamlit" },
                { label: "Formats", value: "PDF, DOCX, TXT" },
                { label: "Memory", value: "Conversational" }
            ],
            outcome: "Provides an intuitive self-service research assistant for cross-document synthesis.",
            tech: ["Streamlit", "Llama 3.1", "LangChain", "RAG", "Python"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/LLAMA_3_1%20%20RAG%20Multi%20Doc%20QA%20Streamlit"
        },
        "genai-doc-summarizer": {
            title: "LlamaIndex Document Summarizer",
            category: "Agentic & Generative AI",
            status: "LlamaIndex Engine",
            tagline: "Hierarchical map-reduce and tree summarization engine turning long reports into executive briefs.",
            problem: "Standard single-prompt LLM summarization fails on long PDFs that exceed context limits or loses critical details in the middle.",
            overview: "Automated hierarchical summarization tool built with LlamaIndex and Llama 3 to condense large documents into structured summaries.",
            architecture: [
                "Document ingestion & node parsing into LlamaIndex structures",
                "SummaryIndex & VectorStoreIndex construction",
                "Hierarchical tree & map-reduce synthesis with Llama 3",
                "Configurable executive summary, takeaway, and action-item formatting"
            ],
            features: [
                "Hierarchical map-reduce and tree summarization algorithms handling long-form PDF reports",
                "LlamaIndex index structures (SummaryIndex & VectorStoreIndex) for fact preservation",
                "Configurable output modes: executive summaries, key takeaways, or bulleted action items"
            ],
            metrics: [
                { label: "Engine", value: "LlamaIndex" },
                { label: "Model", value: "Llama 3" },
                { label: "Method", value: "Tree Synthesis" }
            ],
            outcome: "Cuts reading time on dense technical and business documents while preserving factual accuracy.",
            tech: ["LlamaIndex", "Llama 3", "Python", "Summarization", "GenAI"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/Document%20Summarizer%20with%20LlamaIndex%20%26%20Llama%203"
        },
        "ml-heart": {
            title: "Heart Disease Risk Prediction",
            category: "Machine Learning",
            status: "Clinical Risk Model",
            tagline: "Ensemble ML clinical risk assessment pipeline with SMOTE balancing and SHAP interpretability.",
            problem: "Imbalanced clinical datasets and correlated cardiovascular indicators make early risk prediction noisy with single-model baselines.",
            overview: "Clinical risk assessment system leveraging Stacking and Voting ensemble models to evaluate heart disease probability from patient health indicators.",
            architecture: [
                "Outlier treatment, scaling & SMOTE synthetic minority oversampling",
                "Multi-model benchmarking across 6+ classifiers",
                "Stacking & Voting ensemble combining Random Forest, XGBoost & Logistic Regression",
                "SHAP feature attribution highlighting top clinical risk drivers"
            ],
            features: [
                "Implemented Stacking and Voting Ensembles combining Random Forest, XGBoost, and Logistic Regression",
                "Advanced data preprocessing pipeline with robust outlier treatment and SMOTE oversampling",
                "Isolated top predictor variables (Serum Cholesterol, Max Heart Rate, Chest Pain Type) using SHAP"
            ],
            metrics: [
                { label: "Accuracy", value: "92.4%" },
                { label: "ROC-AUC", value: "0.95" },
                { label: "Models Evaluated", value: "6+" }
            ],
            outcome: "Delivers transparent, high-AUC cardiovascular risk scoring suitable for clinical decision support.",
            tech: ["Scikit-learn", "Python", "Pandas", "SMOTE", "XGBoost", "Matplotlib"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Heart%20Diseases"
        },
        "ml-airline": {
            title: "Airline Passenger Satisfaction Analysis",
            category: "Machine Learning",
            status: "ML + Power BI Analytics",
            tagline: "Large-scale passenger satisfaction forecasting on 100k+ records paired with executive Power BI dashboards.",
            problem: "Airlines struggle to quantify which service touchpoints and delay thresholds actually drive passenger churn vs satisfaction.",
            overview: "End-to-end classification pipeline and interactive Power BI dashboard analyzing flight delays, inflight service parameters, and passenger segments.",
            architecture: [
                "Feature engineering linking flight distance, class & delay severity",
                "Gradient Boosting & Random Forest training on 100k+ passenger records",
                "Feature importance extraction identifying key satisfaction drivers",
                "Interactive Power BI executive reporting dashboard"
            ],
            features: [
                "Trained Gradient Boosting and Random Forest models achieving 94.8% accuracy on 100k+ entries",
                "Engineered custom features linking flight distance and delay severity to overall experience",
                "Integrated predictions with interactive Power BI dashboards for executive decision support"
            ],
            metrics: [
                { label: "Accuracy", value: "94.8%" },
                { label: "Records", value: "100,000+" },
                { label: "BI Tool", value: "Power BI" }
            ],
            outcome: "Bridges predictive ML with business intelligence so operations teams can prioritize high-ROI service improvements.",
            tech: ["Classification", "Feature Engineering", "Power BI", "Python", "LightGBM"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Advanced%20Data%20Analytics%20AirLine%20Passenger%20Satisfaction"
        },
        "ml-liver": {
            title: "Liver Disease Prediction System",
            category: "Machine Learning",
            status: "IEEE Publication (2024)",
            tagline: "Explainable clinical ML system for early liver disease detection, published in IEEE (Oct 2024).",
            problem: "Black-box medical ML models lack clinician trust when diagnosing Fatty Liver Disease (FLD) and Hepatitis B (HBV) from blood biomarkers.",
            overview: "Clinical decision support model for early-stage liver disease detection using bilirubin levels and enzyme ratios, backed by SHAP, LIME, and Anchors XAI.",
            architecture: [
                "Biochemical feature preprocessing & clinical class balancing",
                "Recall-optimized supervised classification training",
                "Global & local explainability via SHAP, LIME, and Anchors",
                "IEEE peer-reviewed evaluation & clinical interpretability analysis"
            ],
            features: [
                "Trained multiple supervised classifiers optimized to maximize diagnostic sensitivity (recall)",
                "Incorporated Explainable AI (XAI) frameworks SHAP, LIME, and Anchors for practitioner trust",
                "Research published in IEEE (Oct 2024) on interpretable medical machine learning"
            ],
            metrics: [
                { label: "Sensitivity", value: "91.2%" },
                { label: "AUC Score", value: "0.93" },
                { label: "XAI Methods", value: "SHAP / LIME" }
            ],
            outcome: "Published in IEEE (Oct 2024), demonstrating clinically interpretable predictions rather than opaque scores.",
            tech: ["Scikit-Learn", "SHAP", "LIME", "Python", "Seaborn", "IEEE Publication"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Liver%20Disease%20Prediction"
        },
        "ml-prostate": {
            title: "Prostate Cancer Risk Classifier",
            category: "Machine Learning",
            status: "Clinical Analytics",
            tagline: "Probabilistic prostate cancer risk stratification combining lifestyle biomarkers with Power BI visualization.",
            problem: "Screening triage benefits from combining lifestyle factors with clinical indicators into an interpretable risk profile.",
            overview: "Predictive medical classifier for prostate cancer risk stratification paired with a Power BI dashboard for clinical trend inspection.",
            architecture: [
                "Normalization, correlation analysis & feature selection on patient biomarkers",
                "Supervised classification generating probabilistic risk scores",
                "Evaluation across Precision & F1-Score for triage reliability",
                "Power BI visual dashboard for interactive patient risk exploration"
            ],
            features: [
                "Supervised classification framework providing probabilistic risk scores for clinical triage",
                "Extensive data normalization, feature selection, and correlation matrix analysis",
                "Power BI dashboard visualization allowing clinicians to inspect risk factor trends"
            ],
            metrics: [
                { label: "Precision", value: "90.5%" },
                { label: "F1-Score", value: "0.91" },
                { label: "Visualization", value: "Power BI" }
            ],
            outcome: "Provides a clean analytical workflow pairing predictive modeling with accessible clinical reporting.",
            tech: ["Classifier", "Power BI", "Medical Analytics", "Python"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Prostate%20Cancer%20Risk%20Prediction%20Using%20Lifestyle%20and%20Health%20Indicators"
        },
        "dl-brain-tumor": {
            title: "Brain Tumor MRI Classification System",
            category: "Deep Learning",
            status: "CNN & Grad-CAM",
            tagline: "Multi-class MRI tumor classifier (Glioma, Meningioma, Pituitary, No Tumor) with Grad-CAM visual explanations.",
            problem: "Manual MRI review is time-consuming, and black-box CNN predictions require visual localization for radiologist verification.",
            overview: "Deep Convolutional Neural Network and fine-tuned ResNet pipeline classifying 4 brain tumor categories from MRI scans with Grad-CAM heatmaps.",
            architecture: [
                "MRI contrast normalization & spatial geometric augmentation",
                "Custom CNN & transfer-learned ResNet backbone",
                "4-class softmax classification with <40ms inference latency",
                "Grad-CAM saliency overlay highlighting anatomical tumor regions"
            ],
            features: [
                "Custom CNN and fine-tuned ResNet backbone utilizing transfer learning",
                "Robust spatial data augmentation handling contrast variations, noise, and rotations",
                "Grad-CAM visual attribution maps enabling radiologists to verify anatomical focus"
            ],
            metrics: [
                { label: "Accuracy", value: "96.5%" },
                { label: "Classes", value: "4 Types" },
                { label: "Latency", value: "<40ms" }
            ],
            outcome: "Combines 96.5% diagnostic accuracy with visual Grad-CAM interpretability for clinical confidence.",
            tech: ["TensorFlow/Keras", "CNN", "ResNet", "MRI Processing", "Grad-CAM"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Brain%20Tumors"
        },
        "dl-pneumonia": {
            title: "Pneumonia Chest X-Ray Diagnosis",
            category: "Deep Learning",
            status: "Transfer Learning",
            tagline: "High-recall chest radiograph classifier using DenseNet121, EfficientNet, and focal loss.",
            problem: "Class imbalance in pediatric chest X-ray datasets causes standard models to miss subtle pneumonia cases.",
            overview: "Automated deep learning diagnostic engine classifying pneumonia from chest X-Ray scans using transfer learning and imbalance-aware loss functions.",
            architecture: [
                "Automated ROI cropping & CLAHE adaptive histogram equalization",
                "Transfer learning with DenseNet121 & EfficientNet backbones",
                "Focal loss & weighted cross-entropy optimization for recall",
                "Validation focused on minimizing false negatives"
            ],
            features: [
                "Utilized transfer learning architectures (DenseNet121, EfficientNet) on chest X-Ray collections",
                "Applied focal loss and weighted cross-entropy to handle clinical class imbalances",
                "Integrated automated ROI cropping and adaptive histogram equalization"
            ],
            metrics: [
                { label: "Recall Rate", value: "95.8%" },
                { label: "Accuracy", value: "94.2%" },
                { label: "Backbone", value: "DenseNet" }
            ],
            outcome: "Achieved 95.8% recall to prioritize catching positive pneumonia cases during triage.",
            tech: ["PyTorch", "Transfer Learning", "Medical Imaging", "EfficientNet"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Chest%20X-Ray%20Images%20(Pneumonia)"
        },
        "dl-speech": {
            title: "Real-Time Speech Recognition Engine",
            category: "Deep Learning",
            status: "Real-Time Inference",
            tagline: "End-to-end CNN-LSTM acoustic model with MFCC features and CTC loss for continuous speech-to-text.",
            problem: "Continuous spoken audio contains variable timing and ambient noise that degrade simple frame-level speech classifiers.",
            overview: "Deep acoustic pipeline converting raw audio streams into text using MFCC spectrograms and a hybrid CNN-LSTM trained with CTC loss.",
            architecture: [
                "Audio framing, noise handling & MFCC spectrogram extraction",
                "CNN spatial feature extraction over time-frequency frames",
                "Bidirectional LSTM sequence modeling with CTC alignment loss",
                "Low-latency streaming inference handler for live microphone input"
            ],
            features: [
                "Spectrogram transformation and Mel-Frequency Cepstral Coefficients (MFCC) extraction",
                "Hybrid CNN-LSTM network trained with Connectionist Temporal Classification (CTC) loss",
                "Low-latency audio streaming handler optimized for real-time microphone input"
            ],
            metrics: [
                { label: "Word Error Rate", value: "<12%" },
                { label: "Streaming", value: "Real-time" },
                { label: "Features", value: "MFCC" }
            ],
            outcome: "Delivers responsive, noise-resilient speech transcription without external cloud ASR dependencies.",
            tech: ["PyTorch", "Audio Processing", "Librosa", "CTC Loss", "CNN-LSTM"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Speech%20Recognition"
        },
        "dl-elpv": {
            title: "Solar Cell ELPV Defect Classifier",
            category: "Deep Learning",
            status: "Industrial Vision",
            tagline: "Automated electroluminescence defect inspection identifying micro-cracks in photovoltaic solar modules.",
            problem: "Manual inspection of electroluminescence (EL) solar cell imagery is slow and prone to human fatigue on subtle micro-cracks.",
            overview: "Industrial computer vision system for automated quality control of mono- and poly-crystalline solar cells.",
            architecture: [
                "EL image contrast enhancement isolating subtle crack artifacts",
                "Deep CNN classifier trained on mono/poly-crystalline modules",
                "High-throughput batch inference suited for inline inspection"
            ],
            features: [
                "Classifies micro-cracks, finger failure, and structural defects in solar modules",
                "Image contrast preprocessing algorithms to isolate subtle electroluminescent artifacts",
                "High-throughput model suitable for inline manufacturing inspection hardware"
            ],
            metrics: [
                { label: "Accuracy", value: "93.1%" },
                { label: "Defects", value: "Micro-cracks" },
                { label: "Domain", value: "Quality Control" }
            ],
            outcome: "Demonstrates industrial defect detection capable of scaling automated manufacturing QA.",
            tech: ["TensorFlow", "Computer Vision", "Quality Control", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Elpv%20Classification"
        },
        "cv-bone-fracture": {
            title: "Bone Fracture Classifier via MobileViT",
            category: "Computer Vision",
            status: "Vision Transformer",
            tagline: "Compact (<6M params) MobileViT Vision Transformer classifying musculoskeletal fractures on edge hardware.",
            problem: "Heavy Vision Transformers achieve strong accuracy on X-rays but are too large for portable or edge clinical devices.",
            overview: "Lightweight MobileViT hybrid CNN-Transformer model engineered for fast, accurate bone fracture classification on resource-constrained devices.",
            architecture: [
                "Radiograph augmentation & normalization pipeline",
                "MobileViT blocks fusing local convolutions with global self-attention",
                "Compact <6M parameter footprint tuned for edge inference"
            ],
            features: [
                "Hybrid architecture combining localized spatial convolutions with global Transformer attention",
                "Ultra-compact parameter footprint (<6M) designed for mobile X-ray devices",
                "Trained on comprehensive musculoskeletal radiograph datasets with augmentation"
            ],
            metrics: [
                { label: "Accuracy", value: "94.7%" },
                { label: "Parameters", value: "<6M" },
                { label: "Deployment", value: "Mobile / Edge" }
            ],
            outcome: "Proves Transformer-grade diagnostic accuracy within a lightweight edge-deployable budget.",
            tech: ["MobileViT", "Vision Transformers", "PyTorch", "X-Ray Analysis"],
            github: "https://github.com/ahmedashraf792002/CV-Projects/tree/main/Bone%20Fracture%20Classification%20Using%20Mobilevit"
        },
        "cv-asl": {
            title: "Real-Time Sign Language (ASL) Recognition",
            category: "Computer Vision",
            status: "CycleGAN + Real-Time",
            tagline: "Real-time 30+ FPS American Sign Language recognition boosted with CycleGAN synthetic data augmentation.",
            problem: "Sign language classifiers often fail in real-world webcams due to limited training backgrounds and lighting diversity.",
            overview: "Computer vision framework combining CycleGAN domain translation for synthetic training data with MediaPipe + deep classification for real-time ASL recognition.",
            architecture: [
                "CycleGAN unpaired domain translation expanding gesture lighting & backgrounds",
                "MediaPipe hand landmark extraction on live video frames",
                "Low-latency spatial classifier running at 30+ FPS"
            ],
            features: [
                "Domain translation using CycleGAN to synthesize diverse backgrounds and lighting",
                "MediaPipe hand landmark estimation paired with deep spatial classifiers",
                "Recognizes full ASL alphabet smoothly at 30+ FPS"
            ],
            metrics: [
                { label: "Framerate", value: "30+ FPS" },
                { label: "Vocabulary", value: "Full Alphabet" },
                { label: "Augmentation", value: "CycleGAN" }
            ],
            outcome: "Improves real-world accessibility by pairing generative augmentation with real-time edge inference.",
            tech: ["MediaPipe", "CycleGAN", "OpenCV", "PyTorch", "Real-Time CV"],
            github: "https://github.com/ahmedashraf792002/CV-Projects/tree/main/ASL%20Detection%20%26%20Real%20Time"
        },
        "cv-ct-heart": {
            title: "CT Cardiac Structure Segmentation (U-Net)",
            category: "Computer Vision",
            status: "U-Net 3D/2D",
            tagline: "Biomedical DICOM CT segmentation delineating cardiac chambers and vessels using U-Net and Dice loss.",
            problem: "Accurate cardiac chamber measurement from CT scans requires pixel-precise anatomical segmentation across noisy DICOM slices.",
            overview: "Biomedical segmentation pipeline using U-Net skip connections and Dice/IoU loss optimization on cardiac CT imagery.",
            architecture: [
                "DICOM windowing, intensity normalization & volume cropping via SimpleITK",
                "Encoder-decoder U-Net with skip connections for spatial detail recovery",
                "Composite Dice + IoU boundary loss optimization"
            ],
            features: [
                "Implemented 2D/3D U-Net architecture with skip connections for high spatial recovery",
                "Dice loss and Jaccard index (IoU) optimization for crisp anatomical boundaries",
                "Full DICOM preprocessing pipeline including windowing and normalization"
            ],
            metrics: [
                { label: "Dice Score", value: "0.912" },
                { label: "IoU Score", value: "0.845" },
                { label: "Input", value: "DICOM CT" }
            ],
            outcome: "Delivers high-overlap cardiac segmentation ready to assist downstream volumetric analysis.",
            tech: ["U-Net", "PyTorch", "Biomedical Segmentation", "SimpleITK", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/CT%20Heart%20Segmentation%20Using%20UNet"
        },
        "cv-retina": {
            title: "Retinal Blood Vessel Segmentation (U-Net)",
            category: "Computer Vision",
            status: "Ophthalmology ML",
            tagline: "Micro-vascular fundus segmentation via CLAHE enhancement and U-Net on DRIVE & STARE benchmarks.",
            problem: "Fine retinal capillaries in fundus photographs have low contrast, making manual diabetic retinopathy screening tedious.",
            overview: "Automated ophthalmology segmentation tool extracting high-resolution binary vessel maps from retinal fundus scans.",
            architecture: [
                "Green-channel isolation & CLAHE contrast enhancement",
                "U-Net segmentation trained on DRIVE & STARE datasets",
                "Binary micro-vascular mask post-processing"
            ],
            features: [
                "Green-channel extraction and CLAHE contrast enhancement for micro-vascular clarity",
                "Deep U-Net segmentation evaluated on DRIVE and STARE benchmark datasets",
                "Generates high-resolution binary vessel maps assisting retinopathy diagnostics"
            ],
            metrics: [
                { label: "Accuracy", value: "96.1%" },
                { label: "AUC-ROC", value: "0.97" },
                { label: "Domain", value: "Ophthalmology" }
            ],
            outcome: "Achieves 0.97 AUC-ROC on fine vessel extraction to support early retinal screening.",
            tech: ["U-Net", "OpenCV", "DRIVE Dataset", "PyTorch", "Medical Imaging"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/%F0%9F%A9%B8Retina%20Blood%20Vessel%20Segmentation%20using%20U-Net%F0%9F%A7%A0%F0%9F%93%88"
        },
        "nlp-language-detection": {
            title: "Multilingual Language Detection Classifier",
            category: "Natural Language Processing",
            status: "Microsecond Latency",
            tagline: "Ultra-fast (<5ms) character n-gram classifier identifying 20+ languages from short or noisy text.",
            problem: "Multilingual pipelines need an instant, lightweight routing step before dispatching text to language-specific models.",
            overview: "Fast NLP classifier using subword character n-grams, TF-IDF, Multinomial Naive Bayes, and Linear SVM across 20+ languages.",
            architecture: [
                "Character n-gram tokenization & TF-IDF vectorization",
                "Multinomial Naive Bayes & Linear SVM classifier comparison",
                "Sub-5ms inference serving for real-time text routing"
            ],
            features: [
                "Subword character n-gram tokenization and TF-IDF extraction for language-agnostic robustness",
                "Ultra-fast Multinomial Naive Bayes and Linear SVM delivering <5ms inference",
                "Resilient against typos, slang, and short multilingual snippets"
            ],
            metrics: [
                { label: "Precision", value: "98.3%" },
                { label: "Languages", value: "20+" },
                { label: "Latency", value: "<5ms" }
            ],
            outcome: "Provides high-precision language routing at negligible compute cost.",
            tech: ["Python", "NLTK", "Scikit-Learn", "TF-IDF", "FastInference"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Language%20Detection"
        },
        "nlp-arabic-sentiment": {
            title: "Arabic Sentiment Analysis (MARBERT & LSTM)",
            category: "Natural Language Processing",
            status: "MARBERT & Dialectal",
            tagline: "Dialectal Arabic & MSA e-commerce review sentiment engine comparing fine-tuned MARBERT with stacked LSTMs.",
            problem: "Arabic NLP struggles with dialectal variations, diacritics, and orthographic inconsistencies across customer reviews.",
            overview: "Sentiment framework tailored for both Modern Standard Arabic (MSA) and regional Arabic dialects using MARBERT/AraBERT and LSTM.",
            architecture: [
                "Arabic normalization: diacritic stripping, alef/taa standardization & elongation removal",
                "Fine-tuned MARBERT / AraBERT Transformer vs stacked LSTM baseline",
                "Fine-grained sentiment polarity scoring across e-commerce reviews"
            ],
            features: [
                "Fine-tuned MARBERT / AraBERT Transformers alongside stacked LSTM architectures",
                "Comprehensive Arabic normalization handling diacritics, elongation, and spelling variants",
                "Extracts accurate customer sentiment across MSA and dialectal reviews"
            ],
            metrics: [
                { label: "F1-Score", value: "0.89" },
                { label: "Accuracy", value: "91.5%" },
                { label: "Coverage", value: "MSA & Dialects" }
            ],
            outcome: "Delivers strong dialect-aware sentiment accuracy for MENA market customer analytics.",
            tech: ["BERT", "MARBERT", "PyTorch", "Hugging Face", "Arabic NLP", "LSTM"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Arabic%20Sentiment%20Reviews"
        },
        "nlp-paraphrase": {
            title: "Paraphrase Classification & Generation (XLNet & T5)",
            category: "Natural Language Processing",
            status: "XLNet & T5 Model",
            tagline: "Dual-transformer NLP pipeline combining XLNet semantic equivalence detection with T5 paraphrase generation.",
            problem: "Content intelligence systems must both detect duplicate semantic intent and rewrite sentences fluently without losing meaning.",
            overview: "Two-stage Transformer pipeline using XLNet for paraphrase classification and fine-tuned T5 for diverse paraphrase synthesis.",
            architecture: [
                "Stage 1: XLNet classifier evaluating semantic equivalence of sentence pairs",
                "Stage 2: Fine-tuned T5 seq2seq generator producing varied rewrites",
                "Evaluation via classification accuracy, BLEU, and ROUGE metrics"
            ],
            features: [
                "XLNet classifier for robust semantic similarity matching on complex sentences",
                "Fine-tuned T5 sequence-to-sequence model generating fluent, diverse paraphrases",
                "Evaluated with BLEU and ROUGE metrics to ensure meaning preservation"
            ],
            metrics: [
                { label: "Similarity Acc", value: "92.8%" },
                { label: "BLEU Score", value: "38.4" },
                { label: "Models", value: "XLNet + T5" }
            ],
            outcome: "Combines discriminative and generative Transformers into one cohesive NLP workflow.",
            tech: ["T5", "XLNet", "Hugging Face", "Transformers", "PyTorch"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Paraphrase%20Classification%20and%20Generation%20Using%20Transformers"
        },
        "nlp-longformer": {
            title: "Long Document Classification via Longformer",
            category: "Natural Language Processing",
            status: "4096 Long Context",
            tagline: "Long-context Transformer fine-tuning processing up to 4096 tokens without truncation.",
            problem: "Standard BERT models truncate at 512 tokens, losing crucial context across legal, academic, and multi-page documents.",
            overview: "Fine-tuned Longformer classification model using sliding-window + global attention across full 4096-token documents.",
            architecture: [
                "Long-sequence tokenization up to 4096 tokens",
                "Longformer sparse sliding-window + global attention blocks",
                "End-to-end classification outperforming chunk-and-pool baselines"
            ],
            features: [
                "Utilizes sliding-window global attention to process up to 4096 tokens natively",
                "Eliminates the 512-token bottleneck of standard BERT on long reports",
                "Outperforms document chunking & pooling strategies in accuracy and throughput"
            ],
            metrics: [
                { label: "Max Sequence", value: "4096 Tokens" },
                { label: "Accuracy", value: "93.6%" },
                { label: "Throughput", value: "3x vs Chunking" }
            ],
            outcome: "Enables full-document understanding for long-form enterprise classification.",
            tech: ["Longformer", "Hugging Face", "Transformers", "PyTorch", "NLP"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Text%20Classification%20Using%20Longformer-FineTuning"
        },
        "nlp-amazon-reviews": {
            title: "Amazon Reviews Sentiment Engine",
            category: "Natural Language Processing",
            status: "500k+ Dataset",
            tagline: "Large-scale Bi-LSTM & GRU sentiment pipeline trained on 500,000+ Amazon product reviews.",
            problem: "E-commerce platforms generate massive review volumes requiring scalable GPU-accelerated NLP processing.",
            overview: "Deep learning sentiment analysis engine built with Bidirectional LSTM/GRU networks and GloVe embeddings on 500k+ reviews.",
            architecture: [
                "GPU-accelerated tokenization & GloVe word embedding matrix",
                "Bidirectional LSTM & GRU sequence modeling",
                "Batch inference pipeline extracting product sentiment signals"
            ],
            features: [
                "Trained Bidirectional LSTM and GRU neural networks using GloVe word embeddings",
                "Efficient batch loading and GPU-accelerated tokenization pipeline",
                "Extracts aspect-level sentiment indicators to highlight recurring product issues"
            ],
            metrics: [
                { label: "Accuracy", value: "92.1%" },
                { label: "Dataset Size", value: "500k+ Reviews" },
                { label: "Embeddings", value: "GloVe" }
            ],
            outcome: "Scales deep sequence modeling to half a million real-world customer reviews.",
            tech: ["LSTM", "GloVe", "TensorFlow", "Keras", "E-commerce NLP"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Amazon%20Reviews"
        },
        "autoencoder-colorization": {
            title: "CIFAR-10 Image Colorization AutoEncoder",
            category: "AutoEncoder",
            status: "CIE Lab Color Space",
            tagline: "Convolutional Encoder-Decoder translating grayscale imagery into realistic RGB via CIE Lab color space.",
            problem: "Predicting full RGB channels directly blurs luminance; decoupling lightness (L) from chrominance (ab) produces sharper colorization.",
            overview: "Deep Convolutional AutoEncoder operating in CIE Lab color space to map grayscale L-channel images to ab color channels.",
            architecture: [
                "RGB to CIE Lab conversion isolating L input and ab targets",
                "Symmetric Convolutional Encoder-Decoder network",
                "MSE + perceptual reconstruction training & Lab-to-RGB synthesis"
            ],
            features: [
                "Symmetric Encoder-Decoder operating in CIE Lab color space",
                "Trained with MSE and perceptual loss functions for vivid reconstruction",
                "Strong color fidelity across CIFAR-10 natural image categories"
            ],
            metrics: [
                { label: "PSNR", value: "28.4 dB" },
                { label: "Color Space", value: "CIE Lab" },
                { label: "Dataset", value: "CIFAR-10" }
            ],
            outcome: "Demonstrates clean representation learning for image restoration and colorization tasks.",
            tech: ["AutoEncoder", "CNNs", "Lab Color Space", "TensorFlow", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/AutoEncoder-Projects/tree/main/Cifar10%20Image%20Colorization"
        },
        "autoencoder-mnist": {
            title: "MNIST Latent Space Visualization & Reconstruction",
            category: "AutoEncoder",
            status: "Latent Manifold",
            tagline: "Non-linear dimensionality reduction compressing 784D digits into an interpretable 2D/3D latent manifold.",
            problem: "Linear methods like PCA miss curved manifolds when visualizing high-dimensional image embeddings.",
            overview: "Deep AutoEncoder compressing 784-dimensional pixel vectors into 2D/3D bottleneck spaces for digit clustering and continuous interpolation.",
            architecture: [
                "784-dim encoder compressing into 2D/3D bottleneck manifold",
                "Decoder reconstructing digits from latent coordinates",
                "Latent space grid traversal & cluster visualization"
            ],
            features: [
                "Compresses 784-dimensional pixel space into a 2D/3D bottleneck latent manifold",
                "Visualizes distinct digit clustering and smooth continuous feature interpolation",
                "Reconstructs handwritten digits with <0.01 MSE loss"
            ],
            metrics: [
                { label: "Bottleneck", value: "2D / 3D" },
                { label: "Recon Loss", value: "<0.01" },
                { label: "Manifold", value: "Continuous" }
            ],
            outcome: "Provides clear visual intuition into learned latent representations and generative decoding.",
            tech: ["AutoEncoder", "Latent Space", "PyTorch", "Matplotlib", "Dimensionality Reduction"],
            github: "https://github.com/ahmedashraf792002/AutoEncoder-Projects/tree/main/Visualize%20Mnist"
        },
        "gan-cyclegan-asl": {
            title: "CycleGAN for Synthetic ASL Data Synthesis",
            category: "GAN",
            status: "GAN Augmentation",
            tagline: "Unpaired image-to-image translation synthesizing diverse backgrounds & lighting for ASL datasets.",
            problem: "Collecting paired real-world ASL gesture datasets across every lighting condition and background is expensive.",
            overview: "CycleGAN architecture using dual generators/discriminators and cycle-consistency loss to augment ASL vision training sets.",
            architecture: [
                "Dual Generator (G: A→B, F: B→A) and Discriminator networks",
                "Adversarial + Cycle-Consistency + Identity loss optimization",
                "Synthetic gesture dataset export for downstream CV training"
            ],
            features: [
                "Trained dual Generator-Discriminator architectures enforcing cycle-consistency loss",
                "Generates synthetic background variations, skin tones, and lighting conditions",
                "Significantly boosts robustness of downstream ASL computer vision models"
            ],
            metrics: [
                { label: "FID Score", value: "24.2" },
                { label: "Loss", value: "Cycle-Consistency" },
                { label: "Goal", value: "Augmentation" }
            ],
            outcome: "Solves data scarcity by generating realistic unpaired training samples.",
            tech: ["CycleGAN", "PyTorch", "GANs", "Computer Vision"],
            github: "https://github.com/ahmedashraf792002/GAN-Projects/tree/main/Cycle%20GAN%20For%20ASL"
        },
        "gan-dcgan-fashion": {
            title: "DCGAN for Fashion Item Synthesis",
            category: "GAN",
            status: "Deep Conv GAN",
            tagline: "Deep Convolutional GAN generating novel apparel concepts from random latent vectors.",
            problem: "Standard GAN training frequently suffers from mode collapse and unstable gradients on multi-class apparel imagery.",
            overview: "DCGAN trained on Fashion-MNIST with batch normalization and LeakyReLU stabilization to generate shoes, jackets, and garments.",
            architecture: [
                "Transposed-convolution Generator mapping 100D noise to apparel images",
                "Strided-convolution Discriminator with BatchNorm & LeakyReLU",
                "Adversarial BCE training monitoring sample diversity"
            ],
            features: [
                "Transposed convolution generator paired with strided convolutional discriminator",
                "Batch normalization and LeakyReLU activations preventing mode collapse",
                "Generates novel garment concepts (shoes, jackets, dresses) from latent noise"
            ],
            metrics: [
                { label: "Resolution", value: "28×28 / 64×64" },
                { label: "Objective", value: "BCE GAN Loss" },
                { label: "Domain", value: "Fashion GenAI" }
            ],
            outcome: "Demonstrates stable convolutional adversarial generation across diverse fashion categories.",
            tech: ["DCGAN", "PyTorch", "GANs", "Image Generation"],
            github: "https://github.com/ahmedashraf792002/GAN-Projects/tree/main/DCGAN%20For%20Fashion%20Minst"
        },
        "data-olist": {
            title: "Olist E-Commerce Sales & Customer Analytics",
            category: "Data Analysis",
            status: "Excel • Power Pivot • 99K Orders",
            tagline: "9-table, 99K-order e-commerce analytics model using Power Query, Power Pivot, 20+ DAX measures, 31 PivotTables, and a 3-page Excel dashboard.",
            problem: "The business needs to understand sales, orders, customer reviews, and delivery performance across fragmented e-commerce tables.",
            overview: "Turned raw e-commerce data (9 tables, 99K orders) into decision-ready insights using a Power Pivot data model, 20+ DAX measures, 31 PivotTables, and a 3-page dashboard.",
            architecture: [
                "Ingest & clean 9 raw Olist e-commerce tables (99K orders) via Power Query",
                "Build relational Power Pivot data model linking orders, items, payments, reviews & geography",
                "Author 20+ custom DAX measures for Total Sales, AOV, Delivery Rate & Review Scores",
                "Deliver 31 PivotTables consolidated into a 3-page interactive Excel dashboard"
            ],
            features: [
                "Tracks core KPIs: Total Sales (13.59M), Total Orders (99K), Average Order Value, Delivery Rate, Average Delivery Time, and Average Review Score",
                "Identified revenue concentration: São Paulo drives 38% of 13.59M total sales",
                "Uncovered retention & logistics gaps: only ~3% of orders are repeats, and delivery takes 8.7 days in the fastest state vs 29.3 days in the slowest"
            ],
            metrics: [
                { label: "Total Sales", value: "13.59M" },
                { label: "Orders Modeled", value: "99K (9 Tables)" },
                { label: "DAX Measures", value: "20+" },
                { label: "PivotTables", value: "31" }
            ],
            outcome: "Helps the business see sales trends, focus on popular products, improve state-level delivery times, and understand customer retention needs.",
            tech: ["Excel", "Power Query", "Power Pivot", "DAX", "PivotTables", "Data Modeling"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/SkillEra/Excel/Task9"
        },
        "data-oulad": {
            title: "OULAD Data Warehouse & Learning Analytics",
            category: "Data Analysis",
            status: "MySQL • Star Schema • ETL",
            tagline: "Star-schema MySQL data warehouse (4 dimensions, 3 fact tables), ETL pipeline, and 30 analytical SQL queries uncovering student performance and withdrawal patterns.",
            problem: "Online education teams need to understand student performance, platform engagement, and withdrawal patterns across courses.",
            overview: "Built a MySQL star-schema data warehouse (4 dimensions, 3 fact tables), structured ETL loading scripts, and 30 SQL analytical queries on student, course, assessment, and VLE activity data.",
            architecture: [
                "Create MySQL warehouse & 4 conformed dimension tables (`01`–`02_*.sql`)",
                "Design 3 star-schema fact tables (`Registration`, `Assessment`, `VLE` clicks)",
                "Execute ETL loading pipeline (`06`–`09_Load_*.sql`) across all dimensions & facts",
                "Run 30 analytical SQL queries (`10_Analysis_Queries.sql`) & Power BI reporting"
            ],
            features: [
                "Tracks Student Count, Average Assessment Score, Total Clicks, Average Clicks per Student, Withdrawal Count, and Results Distribution",
                "Compared assessment scores by course and student group alongside platform VLE activity by course",
                "Analyzed score differences across early, on-time, and late assessment submissions"
            ],
            metrics: [
                { label: "Star Schema", value: "4 Dim + 3 Fact" },
                { label: "SQL Queries", value: "30 Analytical" },
                { label: "Database", value: "MySQL + ETL" }
            ],
            outcome: "Helps educators identify courses or student groups needing support and make data-driven improvements to online learning outcomes.",
            tech: ["MySQL", "SQL", "Star Schema", "ETL", "Data Warehousing", "Power BI"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/OULAD"
        },
        "data-amazon-sales": {
            title: "Amazon Sales Performance Dashboard",
            category: "Data Analysis",
            status: "Power BI • 5-Page Star Schema",
            tagline: "5-page executive Power BI report on a 1-fact, 7-dimension star schema tracking 90.58M revenue, 26.63M profit, and 30M profit target attainment.",
            problem: "A retailer needs one unified place to track revenue, profit, and orders, and check whether profit is on target.",
            overview: "Built a 5-page Power BI report (Overview, Sales, Product, Customers, Geography) on a star schema with 1 fact table and 7 dimension tables.",
            architecture: [
                "Clean and shape retail sales & lookup datasets using Power Query",
                "Model a 1-fact, 7-dimension star schema for fast cross-filtering",
                "Build DAX KPI suite for Revenue, Profit, Margin %, Orders & 30M Target tracking",
                "Deliver 5 interactive views: Overview, Sales, Product, Customers & Geography"
            ],
            features: [
                "Monitors Total Revenue (90.58M), Total Profit (26.63M), Profit Margin % (29.4%), Total Orders (49,501), and Profit Target (30M)",
                "Revealed profit reached 88.8% of the 30M target across 49,501 orders",
                "Identified concentration risk: Electronics and Home Appliances drive 96.6% of total revenue"
            ],
            metrics: [
                { label: "Total Revenue", value: "90.58M" },
                { label: "Total Profit", value: "26.63M (88.8%)" },
                { label: "Profit Margin", value: "29.4%" },
                { label: "Total Orders", value: "49,501" }
            ],
            outcome: "Shows how close the business is to its 30M profit target, highlights which products and margins to focus on, and flags the risk of relying on two categories.",
            tech: ["Power BI", "DAX", "Power Query", "Star Schema", "Data Modeling"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/SkillEra/PowerBI/Task8"
        },
        "powerbi-airline": {
            title: "Airline Passenger Satisfaction Report",
            category: "Data Analysis",
            status: "Power BI Report",
            tagline: "Interactive executive Power BI suite analyzing passenger NPS, delay impact, and cabin service KPIs.",
            problem: "Operations leaders need interactive drill-down visibility into what separates satisfied flyers from detractors.",
            overview: "Comprehensive Power BI dashboard featuring custom DAX measures and cross-filtering across travel classes, distances, and service scores.",
            architecture: [
                "Star-schema data modeling & Power Query cleaning",
                "Custom DAX measures for NPS, delay ratios & satisfaction rates",
                "Multi-page interactive executive dashboard with drill-through tables"
            ],
            features: [
                "Interactive cross-filtering by travel class, flight distance, age demographic, and delay duration",
                "Custom DAX measures calculating satisfaction ratios, delay averages, and segment KPIs",
                "Clean executive layout with drill-through detail tables for operational management"
            ],
            metrics: [
                { label: "Platform", value: "Power BI" },
                { label: "Measures", value: "Custom DAX" },
                { label: "Audience", value: "Executives" }
            ],
            outcome: "Turns 100k+ raw survey rows into immediate operational insights for airline management.",
            tech: ["Power BI", "DAX", "Data Visualization", "Analytics"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/Airline%20Passenger%20Satisfaction%20Report"
        },
        "powerbi-healthcare": {
            title: "Healthcare Provider Performance Dashboard",
            category: "Data Analysis",
            status: "Hospital Admin KPI",
            tagline: "Hospital operations BI dashboard tracking patient throughput, length of stay, billing, and bed utilization.",
            problem: "Hospital administrators need real-time visibility across departments to reduce wait times and optimize bed capacity.",
            overview: "Relational Power BI dashboard linking departments, physicians, billing, and patient admissions with 15+ tracked KPIs.",
            architecture: [
                "Relational model linking admissions, departments & physician records",
                "15+ DAX KPIs tracking Length of Stay (LOS), billing & readmission rates",
                "Trend anomaly highlighting & department capacity views"
            ],
            features: [
                "Dynamic KPI cards displaying patient throughput, emergency wait times, and readmission rates",
                "Relational data model linking medical departments, physician assignments, and outcomes",
                "Trend analysis highlighting anomalies in hospital stay durations"
            ],
            metrics: [
                { label: "Domain", value: "Healthcare" },
                { label: "KPIs", value: "15+ Metrics" },
                { label: "Modeling", value: "Relational" }
            ],
            outcome: "Empowers healthcare administrators with actionable departmental capacity and cost tracking.",
            tech: ["Power BI", "Healthcare Analytics", "DAX", "Data Modeling"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/Healthcare%20provider%20Dashboard"
        },
        "powerbi-salary": {
            title: "AI & Data Science Compensation Analysis",
            category: "Data Analysis",
            status: "Global AI Benchmark",
            tagline: "Global AI/ML/Data Science salary intelligence dashboard normalized across currencies, roles, and regions.",
            problem: "Evaluating fair AI/ML compensation globally is skewed by local currencies, company size, and remote-work differentials.",
            overview: "Global compensation Power BI report benchmarking AI Engineers, ML Engineers, and Data Scientists across seniority and geography.",
            architecture: [
                "Multi-currency USD normalization in Power Query & DAX",
                "Segmentation by role, seniority (Entry–Executive) & remote ratio",
                "Interactive geographic map & company-size compensation comparisons"
            ],
            features: [
                "Visual breakdowns by seniority level, company size, and remote vs on-site model",
                "Geographic map visualization highlighting global tech hubs and salary differentials",
                "Currency normalization DAX logic converting global salaries into standardized USD"
            ],
            metrics: [
                { label: "Roles", value: "AI / ML / DS" },
                { label: "Scope", value: "Global" },
                { label: "Visuals", value: "Geo + DAX" }
            ],
            outcome: "Provides clear compensation benchmarks for both hiring teams and AI practitioners.",
            tech: ["Power BI", "Salary Data", "Global Benchmarks", "DAX"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/The%20AI%2C%20ML%2C%20Data%20Science%20Salary%20Analysis"
        },
        "graduation-alzheimer": {
            title: "Alzheimer’s Detection with GenerativeAI",
            category: "Graduation Project",
            status: "Top Honors Project (3.76 GPA)",
            tagline: "Team-led graduation project pairing 97.2%-accurate MRI dementia staging with a Generative AI clinical report assistant.",
            problem: "Early Alzheimer's progression stages are subtle on MRI scans, and raw classification labels alone don't help doctors or families understand findings.",
            overview: "Benha University CS & AI graduation project integrating deep CNN MRI classification across 4 dementia stages with Generative AI report synthesis.",
            architecture: [
                "MRI preprocessing & 4-stage dementia dataset balancing",
                "Deep CNN classifier achieving 97.2% staging accuracy",
                "Generative AI assistant translating model outputs into structured diagnostic reports"
            ],
            features: [
                "Deep CNN model evaluating brain structural changes across 4 dementia progression stages",
                "Generative AI assistant providing natural-language patient diagnostic reports and explanations",
                "Led team execution to top honors grade during Benha University CS & AI defense"
            ],
            metrics: [
                { label: "Accuracy", value: "97.2%" },
                { label: "Stages", value: "4 Stages" },
                { label: "Defense", value: "Top Honors" }
            ],
            outcome: "Awarded highest honors grade at Benha University (CS & AI) for combining high-accuracy medical DL with GenAI explainability.",
            tech: ["GenerativeAI", "Deep Learning", "CNN", "MRI Scans", "Healthcare AI"],
            github: "https://github.com/ahmedashraf792002/Leader-Graduation-Project"
        },
        "graduation-ema": {
            title: "EMA: AI Classroom Monitoring System",
            category: "Graduation Project",
            status: "Real-Time Edge Vision",
            tagline: "Real-time multi-module edge CV platform automating attendance, face recognition, and engagement tracking.",
            problem: "Manual classroom roll-call wastes lecture time and provides instructors zero objective feedback on student engagement.",
            overview: "Real-time computer vision platform combining YOLO detection, MediaPipe pose tracking, and face recognition at 25+ FPS.",
            architecture: [
                "Live camera stream ingestion & YOLO person detection",
                "Face recognition pipeline automating student roll-call",
                "MediaPipe head-pose & behavior estimation at 25+ FPS",
                "Instructor dashboard logging attendance & engagement alerts"
            ],
            features: [
                "Combines YOLO object detection, MediaPipe pose estimation, and face recognition",
                "Automates roll-call and flags student distraction without manual intervention",
                "Centralized dashboard providing instructors with attendance logs and alert trends"
            ],
            metrics: [
                { label: "Framerate", value: "25+ FPS" },
                { label: "Modules", value: "Attendance + Pose" },
                { label: "Mode", value: "Real-Time Edge" }
            ],
            outcome: "Demonstrated multi-model real-time CV orchestration running smoothly on live classroom video.",
            tech: ["YOLO", "MediaPipe", "Face Recognition", "OpenCV", "PyTorch", "Python"],
            github: "https://github.com/ahmedashraf792002/EMA"
        }
    };

    /* --- Modal Controller with Prev/Next & Keyboard Nav --- */
    const orderedProjectIds = Array.from(document.querySelectorAll('.project-card[data-project-id]'))
        .map(el => el.getAttribute('data-project-id'))
        .filter(id => Boolean(projectsData[id]));

    let activeProjectId = null;

    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBadge = document.getElementById('modal-badge');
    const modalStatus = document.getElementById('modal-status');
    const modalCounter = document.getElementById('modal-counter');
    const modalTitle = document.getElementById('modal-title');
    const modalTagline = document.getElementById('modal-tagline');
    const modalProblem = document.getElementById('modal-problem');
    const modalOverview = document.getElementById('modal-overview');
    const modalArchSection = document.getElementById('modal-architecture-section');
    const modalArchContainer = document.getElementById('modal-architecture');
    const modalFeaturesList = document.getElementById('modal-features');
    const modalMetricsGrid = document.getElementById('modal-metrics');
    const modalOutcome = document.getElementById('modal-outcome');
    const modalOutcomeSection = document.getElementById('modal-outcome-section');
    const modalTechTags = document.getElementById('modal-tech');
    const modalGithubLink = document.getElementById('modal-github');
    const modalDemoLink = document.getElementById('modal-demo');
    const modalCopyLinkBtn = document.getElementById('modal-copy-link');
    const modalPrevBtn = document.getElementById('modal-prev-btn');
    const modalNextBtn = document.getElementById('modal-next-btn');

    function openProjectModal(projectId) {
        const data = projectsData[projectId];
        if (!data || !modalOverlay) return;
        activeProjectId = projectId;

        const idx = orderedProjectIds.indexOf(projectId);
        if (modalCounter && idx !== -1) {
            modalCounter.textContent = `${idx + 1} / ${orderedProjectIds.length}`;
        }

        modalBadge.textContent = data.category;
        modalBadge.classList.toggle(
            'badge-genai',
            data.category === "Generative AI" || data.category === "Agentic & Generative AI"
        );

        if (data.status) {
            modalStatus.textContent = data.status;
            modalStatus.style.display = 'inline-block';
        } else {
            modalStatus.style.display = 'none';
        }

        modalTitle.textContent = data.title;
        if (modalTagline) modalTagline.textContent = data.tagline || '';
        if (modalProblem) modalProblem.textContent = data.problem || data.overview;
        modalOverview.textContent = data.overview;

        // Architecture steps
        if (modalArchContainer && modalArchSection) {
            modalArchContainer.innerHTML = '';
            if (Array.isArray(data.architecture) && data.architecture.length) {
                modalArchSection.style.display = 'block';
                data.architecture.forEach((step, stepIdx) => {
                    const div = document.createElement('div');
                    div.className = 'arch-step';
                    const num = document.createElement('span');
                    num.className = 'arch-step-num';
                    num.textContent = String(stepIdx + 1);
                    const text = document.createElement('span');
                    text.className = 'arch-step-text';
                    text.textContent = step;
                    div.appendChild(num);
                    div.appendChild(text);
                    modalArchContainer.appendChild(div);
                });
            } else {
                modalArchSection.style.display = 'none';
            }
        }

        // Features
        modalFeaturesList.innerHTML = '';
        (data.features || []).forEach(feat => {
            const li = document.createElement('li');
            li.textContent = feat;
            modalFeaturesList.appendChild(li);
        });

        // Metrics
        modalMetricsGrid.innerHTML = '';
        (data.metrics || []).forEach(m => {
            const card = document.createElement('div');
            card.className = 'metric-card';
            const val = document.createElement('span');
            val.className = 'metric-val';
            val.textContent = m.value;
            const lbl = document.createElement('span');
            lbl.className = 'metric-lbl';
            lbl.textContent = m.label;
            card.appendChild(val);
            card.appendChild(lbl);
            modalMetricsGrid.appendChild(card);
        });

        // Outcome
        if (modalOutcome && modalOutcomeSection) {
            if (data.outcome) {
                modalOutcome.textContent = data.outcome;
                modalOutcomeSection.style.display = 'flex';
            } else {
                modalOutcomeSection.style.display = 'none';
            }
        }

        // Tech stack
        modalTechTags.innerHTML = '';
        (data.tech || []).forEach(t => {
            const span = document.createElement('span');
            span.textContent = t;
            modalTechTags.appendChild(span);
        });

        // Action links (only show Live Demo when distinct demo URL exists)
        modalGithubLink.href = data.github;
        if (data.demo) {
            modalDemoLink.href = data.demo;
            modalDemoLink.style.display = 'inline-flex';
        } else {
            modalDemoLink.style.display = 'none';
        }

        const container = modalOverlay.querySelector('.modal-container');
        if (container) container.scrollTop = 0;

        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function navigateProject(direction) {
        if (!activeProjectId || !orderedProjectIds.length) return;
        const currIdx = orderedProjectIds.indexOf(activeProjectId);
        if (currIdx === -1) return;
        const nextIdx = (currIdx + direction + orderedProjectIds.length) % orderedProjectIds.length;
        openProjectModal(orderedProjectIds[nextIdx]);
    }

    function closeProjectModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        activeProjectId = null;
    }

    document.querySelectorAll('.btn-project-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openProjectModal(btn.getAttribute('data-project-id'));
        });
    });

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.project-card-header-link')) return;
            const pid = card.getAttribute('data-project-id');
            if (pid) openProjectModal(pid);
        });
    });

    if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => navigateProject(-1));
    if (modalNextBtn) modalNextBtn.addEventListener('click', () => navigateProject(1));

    if (modalCopyLinkBtn) {
        modalCopyLinkBtn.addEventListener('click', async () => {
            if (!activeProjectId || !projectsData[activeProjectId]) return;
            const url = projectsData[activeProjectId].github;
            try {
                await navigator.clipboard.writeText(url);
                showToast('Copied project repository link!');
            } catch {
                showToast(url);
            }
        });
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeProjectModal();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (!modalOverlay || !modalOverlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') navigateProject(-1);
        if (e.key === 'ArrowRight') navigateProject(1);
    });
});
