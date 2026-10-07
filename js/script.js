document.addEventListener('DOMContentLoaded', () => {

    /* --- Theme Toggle --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved user preference, if any, on load of the website
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            // Default assumes sun now, so no need to force unless we want to be safe
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    } else {
        // No preference? Default is light. 
        // Ensure icon is sun (which is default in HTML now)
    }

    themeToggleBtn.addEventListener('click', function () {
        let theme = document.body.getAttribute('data-theme');
        if (theme === 'light') {
            document.body.setAttribute('data-theme', 'dark');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        }

        // Redraw canvas particles with new color
        init();
    });


    /* --- Typewriter Effect --- */
    const textElement = document.getElementById('typing-text');
    const texts = ["Agentic AI", "Generative AI", "RAG & LLM Apps", "Data Science", "NLP", "ML & DL"];
    let count = 0;
    let index = 0;
    let currentText = "";
    let letter = "";
    let isDeleting = false;

    (function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];

        if (isDeleting) {
            letter = currentText.slice(0, --index);
        } else {
            letter = currentText.slice(0, ++index);
        }

        textElement.textContent = letter;

        let typeSpeed = 100;
        if (isDeleting) {
            typeSpeed = 50;
        }

        if (!isDeleting && letter.length === currentText.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && letter.length === 0) {
            isDeleting = false;
            count++;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    })();


    /* --- Custom Cursor --- */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth trailing for outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });


    /* --- Neural Network Canvas Background --- */
    const canvas = document.getElementById('neural-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray;

    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        init();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.directionX = (Math.random() * 2) - 1; // Speed -1 to 1
            this.directionY = (Math.random() * 2) - 1;
            this.size = (Math.random() * 2) + 1; // Size 1 to 3

            // Check theme for color
            const isLight = document.body.getAttribute('data-theme') === 'light';
            this.color = isLight ? '#0ea5e9' : '#38bdf8';
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    function init() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
    }

    function connect() {
        let opacityValue = 1;
        const isLight = document.body.getAttribute('data-theme') === 'light';

        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                    ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                    opacityValue = 1 - (distance / 20000);
                    // Adjust color based on theme
                    if (isLight) {
                        ctx.strokeStyle = 'rgba(14, 165, 233,' + opacityValue + ')';
                    } else {
                        ctx.strokeStyle = 'rgba(56, 189, 248,' + opacityValue + ')';
                    }

                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    init();
    animate();

    /* --- Scroll Animation (IntersectionObserver) --- */
    const observerOptions = {
        threshold: 0.01,
        rootMargin: "0px 0px 50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.section, .hero-content');
    hiddenElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If element is already in or near viewport, show immediately
        if (rect.top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            el.classList.add('show');
        } else {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        observer.observe(el);
    });

    /* --- Mobile Menu --- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    /* --- Projects Navbar Dropdown & Category Filtering --- */
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a[data-filter]');
    const categoryTitles = document.querySelectorAll('.category-title');
    const navDropdown = document.querySelector('.nav-dropdown');
    const navDropdownToggle = document.querySelector('.nav-dropdown-toggle');

    function filterProjects(filterValue) {
        dropdownLinks.forEach(link => {
            if (link.getAttribute('data-filter') === filterValue) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        categoryTitles.forEach(title => {
            const category = title.getAttribute('data-category');
            const grid = title.nextElementSibling;
            let viewMore = null;

            if (grid && grid.classList.contains('projects-grid')) {
                if (grid.nextElementSibling && grid.nextElementSibling.classList.contains('view-more-wrapper')) {
                    viewMore = grid.nextElementSibling;
                }
            }

            if (filterValue === 'all' || category === filterValue) {
                title.style.display = 'flex';
                title.classList.add('active');
                if (grid && grid.classList.contains('projects-grid')) {
                    grid.style.display = 'grid';
                    grid.classList.add('active');
                }
                if (viewMore) {
                    viewMore.style.display = 'flex';
                }
            } else {
                title.style.display = 'none';
                if (grid && grid.classList.contains('projects-grid')) {
                    grid.style.display = 'none';
                }
                if (viewMore) {
                    viewMore.style.display = 'none';
                }
            }
        });
    }

    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const filterValue = link.getAttribute('data-filter');
            filterProjects(filterValue);

            // Close mobile menu if open
            if (navLinks) navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('toggle');
            if (navDropdown) navDropdown.classList.remove('active');
        });
    });

    if (navDropdownToggle && navDropdown) {
        navDropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                navDropdown.classList.toggle('active');
            }
        });
    }

    /* --- Project Category Collapsing / Expanding --- */
    categoryTitles.forEach(title => {
        title.addEventListener('click', () => {
            title.classList.toggle('active');

            const grid = title.nextElementSibling;
            if (grid && grid.classList.contains('projects-grid')) {
                const isCurrentlyShown = grid.style.display !== 'none' && grid.classList.contains('active');
                if (isCurrentlyShown) {
                    grid.style.display = 'none';
                    grid.classList.remove('active');
                } else {
                    grid.style.display = 'grid';
                    grid.classList.add('active');
                }
            }

            if (grid) {
                const viewMore = grid.nextElementSibling;
                if (viewMore && viewMore.classList.contains('view-more-wrapper')) {
                    if (grid.style.display !== 'none' && grid.classList.contains('active')) {
                        viewMore.style.display = 'flex';
                    } else {
                        viewMore.style.display = 'none';
                    }
                }
            }
        });
    });

    /* --- Project Details Data & Modal Controller --- */
    const projectsData = {
        "ml-heart": {
            title: "Heart Disease Risk Prediction",
            category: "Machine Learning",
            status: "Clinical Risk Model",
            overview: "A comprehensive clinical risk assessment system leveraging ensemble machine learning algorithms to evaluate heart disease probability based on key patient health indicators, blood pressure, and ST-segment depression analysis.",
            features: [
                "Implemented Stacking and Voting Ensembles combining Random Forest, XGBoost, and Logistic Regression models",
                "Advanced data preprocessing pipeline with robust outlier treatment and SMOTE synthetic oversampling",
                "Isolated top predictor variables (Serum Cholesterol, Max Heart Rate, Chest Pain Type) using SHAP values"
            ],
            metrics: [
                { label: "Accuracy", value: "92.4%" },
                { label: "ROC-AUC", value: "0.95" },
                { label: "Models Evaluated", value: "6+" }
            ],
            tech: ["Scikit-learn", "Python", "Pandas", "SMOTE", "XGBoost", "Matplotlib"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Heart%20Diseases"
        },
        "ml-airline": {
            title: "Airline Passenger Satisfaction Analysis",
            category: "Machine Learning",
            status: "Analytics Dashboard",
            overview: "End-to-end satisfaction forecasting pipeline and interactive analytics dashboard built to analyze flight leg delay impacts, inflight service parameters, and passenger demographic segments.",
            features: [
                "Trained Gradient Boosting and Random Forest algorithms to achieve high classification metrics on 100k+ passenger entries",
                "Engineered custom feature representations linking flight distance and delay severity to overall experience rating",
                "Integrated model predictions with interactive Power BI dashboards for executive decision support"
            ],
            metrics: [
                { label: "Accuracy", value: "94.8%" },
                { label: "Records", value: "100,000+" },
                { label: "BI Integration", value: "Power BI" }
            ],
            tech: ["Classification", "Feature Engineering", "Power BI", "Python", "LightGBM"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Advanced%20Data%20Analytics%20AirLine%20Passenger%20Satisfaction"
        },
        "ml-liver": {
            title: "Liver Disease Prediction System",
            category: "Machine Learning",
            status: "IEEE Publication (2024)",
            overview: "Clinical decision support model engineered for early-stage liver disease detection utilizing blood biochemistry markers, total bilirubin levels, and liver enzyme ratios.",
            features: [
                "Trained multiple supervised classifiers with optimization focused on maximizing diagnostic sensitivity (recall)",
                "Incorporated Explainable AI (XAI) frameworks SHAP and LIME to interpret decision boundaries for medical practitioners",
                "Research featured in IEEE conference publication on interpretable medical machine learning"
            ],
            metrics: [
                { label: "Sensitivity", value: "91.2%" },
                { label: "AUC Score", value: "0.93" },
                { label: "XAI Methods", value: "SHAP / LIME" }
            ],
            tech: ["Scikit-Learn", "SHAP", "LIME", "Python", "Seaborn", "IEEE Publication"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Liver%20Disease%20Prediction"
        },
        "ml-prostate": {
            title: "Prostate Cancer Risk Classifier",
            category: "Machine Learning",
            status: "Clinical Analytics",
            overview: "Predictive medical model for prostate cancer risk stratification based on lifestyle habits, clinical biomarkers, and patient demographic indicators.",
            features: [
                "Supervised classification framework providing probabilistic risk scores for clinical triage",
                "Extensive data normalization, feature selection, and correlation matrix analysis",
                "Power BI dashboard visualization allowing doctors to input patient vectors and inspect immediate risk trends"
            ],
            metrics: [
                { label: "Precision", value: "90.5%" },
                { label: "F1-Score", value: "0.91" },
                { label: "Visualization", value: "Power BI" }
            ],
            tech: ["Classifier", "Power BI", "Medical Analytics", "Python"],
            github: "https://github.com/ahmedashraf792002/ML-Projects/tree/main/Prostate%20Cancer%20Risk%20Prediction%20Using%20Lifestyle%20and%20Health%20Indicators"
        },
        "dl-brain-tumor": {
            title: "Brain Tumor MRI Classification System",
            category: "Deep Learning",
            status: "CNN & Grad-CAM",
            overview: "Deep Convolutional Neural Network (CNN) designed to detect and categorize brain tumors (Glioma, Meningioma, Pituitary) from magnetic resonance imaging (MRI) scans.",
            features: [
                "Custom CNN and fine-tuned ResNet backbone utilizing transfer learning for high-accuracy feature extraction",
                "Robust spatial data augmentation pipeline handling contrast variations, noise, and geometric rotations",
                "Grad-CAM visual attribution maps enabling radiologists to verify network focus on anatomical tumor regions"
            ],
            metrics: [
                { label: "Accuracy", value: "96.5%" },
                { label: "Classes", value: "4 Types" },
                { label: "Latency", value: "<40ms" }
            ],
            tech: ["TensorFlow/Keras", "CNN", "ResNet", "MRI Processing", "Grad-CAM"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Brain%20Tumors"
        },
        "dl-pneumonia": {
            title: "Pneumonia Chest X-Ray Diagnosis",
            category: "Deep Learning",
            status: "Transfer Learning",
            overview: "Automated deep learning diagnostic engine classifying bacterial and viral pneumonia from pediatric chest radiograph images with high diagnostic recall.",
            features: [
                "Utilized transfer learning architectures (DenseNet121, EfficientNet) trained on chest X-Ray collections",
                "Applied focal loss and weighted cross-entropy to handle clinical class imbalances",
                "Integrated automated ROI cropping and adaptive histogram equalization for image enhancement"
            ],
            metrics: [
                { label: "Recall Rate", value: "95.8%" },
                { label: "Accuracy", value: "94.2%" },
                { label: "Model Family", value: "DenseNet" }
            ],
            tech: ["PyTorch", "Transfer Learning", "Medical Imaging", "EfficientNet"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Chest%20X-Ray%20Images%20(Pneumonia)"
        },
        "dl-speech": {
            title: "Real-Time Speech Recognition Engine",
            category: "Deep Learning",
            status: "Real-Time Inference",
            overview: "End-to-end speech-to-text pipeline leveraging deep acoustic models to transcribe continuous spoken language under noisy ambient environments.",
            features: [
                "Spectrogram transformation and Mel-Frequency Cepstral Coefficients (MFCC) feature extraction",
                "Hybrid CNN-LSTM network trained with Connectionist Temporal Classification (CTC) loss",
                "Low-latency audio streaming handler optimized for real-time microphone input"
            ],
            metrics: [
                { label: "Word Error Rate", value: "<12%" },
                { label: "Streaming", value: "Real-time" },
                { label: "Feature Set", value: "MFCC" }
            ],
            tech: ["PyTorch", "Audio Processing", "Librosa", "CTC Loss", "CNN-LSTM"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Speech%20Recognition"
        },
        "dl-elpv": {
            title: "Solar Cell ELPV Defect Classifier",
            category: "Deep Learning",
            status: "Industrial Vision",
            overview: "Industrial computer vision defect detection system designed for automated quality control of solar photovoltaic cells using electroluminescence (EL) imagery.",
            features: [
                "Classifies micro-cracks, finger failure, and structural defects in mono- and poly-crystalline solar modules",
                "Image contrast preprocessing algorithms to isolate subtle electroluminescent crack artifacts",
                "High-throughput model suitable for inline manufacturing inspection hardware"
            ],
            metrics: [
                { label: "Accuracy", value: "93.1%" },
                { label: "Defect Types", value: "Micro-cracks" },
                { label: "Target Domain", value: "Quality Control" }
            ],
            tech: ["TensorFlow", "Computer Vision", "Quality Control", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Elpv%20Classification"
        },
        "cv-bone-fracture": {
            title: "Bone Fracture Classifier via MobileViT",
            category: "Computer Vision",
            status: "Vision Transformer",
            overview: "Lightweight Vision Transformer (MobileViT) model developed for rapid bone fracture detection in radiographic X-ray images, optimized for edge clinical hardware.",
            features: [
                "Hybrid architecture combining localized spatial convolutions with global self-attention Transformer blocks",
                "Ultra-compact parameter footprint designed for deployment on resource-constrained mobile X-ray devices",
                "Trained on comprehensive musculoskeletal radiograph datasets with detailed data augmentation"
            ],
            metrics: [
                { label: "Accuracy", value: "94.7%" },
                { label: "Parameters", value: "<6M" },
                { label: "Deployment", value: "Mobile / Edge" }
            ],
            tech: ["MobileViT", "Vision Transformers", "PyTorch", "X-Ray Analysis"],
            github: "https://github.com/ahmedashraf792002/CV-Projects/tree/main/Bone%20Fracture%20Classification%20Using%20Mobilevit"
        },
        "cv-asl": {
            title: "Real-Time Sign Language (ASL) Recognition",
            category: "Computer Vision",
            status: "CycleGAN + Real-Time",
            overview: "Computer vision framework combining CycleGAN synthetic data generation with real-time hand-tracking to recognize American Sign Language gestures from video feeds.",
            features: [
                "Domain translation using CycleGAN to synthesize diverse gesture backgrounds and lighting conditions",
                "MediaPipe hand landmark estimation paired with deep spatial classifiers for real-time video frames",
                "Recognizes full ASL alphabet with minimal frame latency"
            ],
            metrics: [
                { label: "Framerate", value: "30+ FPS" },
                { label: "Vocabulary", value: "Full Alphabet" },
                { label: "Generator", value: "CycleGAN" }
            ],
            tech: ["MediaPipe", "CycleGAN", "OpenCV", "PyTorch", "Real-Time CV"],
            github: "https://github.com/ahmedashraf792002/CV-Projects/tree/main/ASL%20Detection%20%26%20Real%20Time"
        },
        "cv-ct-heart": {
            title: "CT Cardiac Structure Segmentation (U-Net)",
            category: "Computer Vision",
            status: "U-Net 3D/2D",
            overview: "Biomedical image segmentation pipeline utilizing U-Net architecture to delineate cardiac chambers and vascular boundaries in computed tomography (CT) scans.",
            features: [
                "Implemented deep 2D/3D U-Net architecture with skip connections for high spatial resolution recovery",
                "Dice loss and Jaccard index (IoU) optimization for accurate anatomical boundary delineations",
                "DICOM image preprocessing pipeline including windowing, intensity normalization, and volume cropping"
            ],
            metrics: [
                { label: "Dice Coefficient", value: "0.912" },
                { label: "IoU Score", value: "0.845" },
                { label: "Input Format", value: "DICOM CT" }
            ],
            tech: ["U-Net", "PyTorch", "Biomedical Segmentation", "SimpleITK", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/CT%20Heart%20Segmentation%20Using%20UNet"
        },
        "cv-retina": {
            title: "Retinal Blood Vessel Segmentation (U-Net)",
            category: "Computer Vision",
            status: "Ophthalmology ML",
            overview: "Automated ophthalmologic image segmentation tool for extracting retinal blood vessels from fundus images using a specialized U-Net deep network.",
            features: [
                "Green-channel extraction and CLAHE contrast enhancement for micro-vascular clarity",
                "Deep U-Net segmentation model evaluated on DRIVE and STARE benchmark datasets",
                "Generates high-resolution binary vessel maps assisting automated diabetic retinopathy diagnostics"
            ],
            metrics: [
                { label: "Accuracy", value: "96.1%" },
                { label: "AUC-ROC", value: "0.97" },
                { label: "Application", value: "Ophthalmology" }
            ],
            tech: ["U-Net", "OpenCV", "DRIVE Dataset", "PyTorch", "Medical Imaging"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/%F0%9F%A9%B8Retina%20Blood%20Vessel%20Segmentation%20using%20U-Net%F0%9F%A7%A0%F0%9F%93%88"
        },
        "nlp-language-detection": {
            title: "Multilingual Language Detection Classifier",
            category: "Natural Language Processing",
            status: "Microsecond Latency",
            overview: "Fast, lightweight NLP classifier capable of instantly detecting text language across 20+ global languages from short text phrases.",
            features: [
                "Subword character n-gram tokenization and TF-IDF feature extraction for language-agnostic processing",
                "Ultra-fast Multinomial Naive Bayes and Linear SVM models delivering microsecond inference",
                "Resilient against typos, slang, informal orthography, and multilingual sentence snippets"
            ],
            metrics: [
                { label: "Precision", value: "98.3%" },
                { label: "Languages", value: "20+" },
                { label: "Latency", value: "<5ms" }
            ],
            tech: ["Python", "NLTK", "Scikit-Learn", "TF-IDF", "FastInference"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Language%20Detection"
        },
        "nlp-arabic-sentiment": {
            title: "Arabic Sentiment Analysis (MARBERT & LSTM)",
            category: "Natural Language Processing",
            status: "MARBERT & Dialectal",
            overview: "Advanced NLP sentiment analysis framework tailored for dialectal Arabic and Modern Standard Arabic (MSA) e-commerce reviews.",
            features: [
                "Fine-tuned MARBERT / ArabERT Transformer models alongside stacked LSTM architectures",
                "Comprehensive text normalization pipeline handling Arabic diacritics, elongation, and character standardization",
                "Extracts fine-grained customer sentiment scores across product review streams"
            ],
            metrics: [
                { label: "F1-Score", value: "0.89" },
                { label: "Accuracy", value: "91.5%" },
                { label: "Dialects", value: "MSA & Dialectal" }
            ],
            tech: ["BERT", "MARBERT", "PyTorch", "Hugging Face", "Arabic NLP", "LSTM"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Arabic%20Sentiment%20Reviews"
        },
        "nlp-paraphrase": {
            title: "Paraphrase Classification & Generation (XLNet & T5)",
            category: "Natural Language Processing",
            status: "XLNet & T5 Model",
            overview: "Two-stage NLP solution combining XLNet for sentence semantic equivalence classification and fine-tuned T5 for creative text paraphrasing.",
            features: [
                "XLNet classifier for robust semantic similarity matching on complex sentence structures",
                "Fine-tuned T5 sequence-to-sequence model generating fluent, diverse paraphrased outputs",
                "Evaluated using BLEU and ROUGE metrics to ensure context retention"
            ],
            metrics: [
                { label: "Similarity Acc", value: "92.8%" },
                { label: "BLEU Score", value: "38.4" },
                { label: "Architecture", value: "XLNet + T5" }
            ],
            tech: ["T5", "XLNet", "Hugging Face", "Transformers", "PyTorch"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Paraphrase%20Classification%20and%20Generation%20Using%20Transformers"
        },
        "nlp-longformer": {
            title: "Long Document Classification via Longformer",
            category: "Natural Language Processing",
            status: "4096 Long Context",
            overview: "Fine-tuned Longformer Transformer model built to process long-context document classification without token truncation.",
            features: [
                "Utilizes sliding-window global attention to process sequence lengths up to 4096 tokens",
                "Eliminates 512-token limit inherent to traditional BERT models for legal and academic reports",
                "Outperforms document chunking and pooling strategies in classification accuracy"
            ],
            metrics: [
                { label: "Max Sequence", value: "4096 Tokens" },
                { label: "Accuracy", value: "93.6%" },
                { label: "Throughput", value: "3x vs Chunking" }
            ],
            tech: ["Longformer", "Hugging Face", "Transformers", "PyTorch", "NLP"],
            github: "https://github.com/ahmedashraf792002/NLP-Projects/tree/main/Text%20Classification%20Using%20Longformer-FineTuning"
        },
        "nlp-amazon-reviews": {
            title: "Amazon Reviews Sentiment Engine",
            category: "Natural Language Processing",
            status: "500k+ Dataset",
            overview: "Scalable deep learning sentiment analysis model trained on half a million Amazon product reviews to extract customer rating insights.",
            features: [
                "Trained Bidirectional LSTM and GRU neural networks using GloVe word embeddings",
                "Efficient batch loading and GPU-accelerated tokenization pipeline",
                "Extracts aspect-level sentiment indicators to identify recurring product flaws"
            ],
            metrics: [
                { label: "Accuracy", value: "92.1%" },
                { label: "Dataset Size", value: "500k+ Reviews" },
                { label: "Embeddings", value: "GloVe / Word2Vec" }
            ],
            tech: ["LSTM", "GloVe", "TensorFlow", "Keras", "E-commerce NLP"],
            github: "https://github.com/ahmedashraf792002/DL-Projects/tree/main/Amazon%20Reviews"
        },
        "autoencoder-colorization": {
            title: "CIFAR-10 Image Colorization AutoEncoder",
            category: "AutoEncoder",
            status: "Lab Color Space",
            overview: "Deep Convolutional AutoEncoder network engineered to automatically map grayscale images into vibrant, realistic RGB color representations.",
            features: [
                "Symmetric Encoder-Decoder model operating in CIE Lab color space (L channel input, ab channel prediction)",
                "Trained with MSE loss and perceptual loss functions for vivid color reconstruction",
                "Demonstrates strong color fidelity across CIFAR-10 natural image classes"
            ],
            metrics: [
                { label: "PSNR", value: "28.4 dB" },
                { label: "Color Space", value: "CIE Lab" },
                { label: "Dataset", value: "CIFAR-10" }
            ],
            tech: ["AutoEncoder", "Convolutional Neural Nets", "Lab Color Space", "TensorFlow", "OpenCV"],
            github: "https://github.com/ahmedashraf792002/AutoEncoder-Projects/tree/main/Cifar10%20Image%20Colorization"
        },
        "autoencoder-mnist": {
            title: "MNIST Latent Space Visualization & Reconstruction",
            category: "AutoEncoder",
            status: "Latent Manifold",
            overview: "Deep AutoEncoder project focusing on non-linear dimensionality reduction, latent space representation, and handwritten digit reconstruction.",
            features: [
                "Compresses 784-dimensional pixel space into a 2D/3D bottleneck latent manifold",
                "Visualizes distinct digit clustering and continuous feature interpolation",
                "Reconstructs handwritten digits with low mean squared error loss"
            ],
            metrics: [
                { label: "Bottleneck Dim", value: "2D / 3D" },
                { label: "Reconstruct Loss", value: "<0.01" },
                { label: "Manifold", value: "Continuous" }
            ],
            tech: ["AutoEncoder", "Latent Space", "PyTorch", "Matplotlib", "Dimensionality Reduction"],
            github: "https://github.com/ahmedashraf792002/AutoEncoder-Projects/tree/main/Visualize%20Mnist"
        },
        "gan-cyclegan-asl": {
            title: "CycleGAN for Synthetic ASL Data Synthesis",
            category: "GAN",
            status: "GAN Augmentation",
            overview: "Unpaired Image-to-Image translation framework using CycleGAN to synthesize diverse American Sign Language (ASL) gesture images.",
            features: [
                "Trained dual Generator-Discriminator architectures enforcing cycle-consistency loss",
                "Generates synthetic background variations, skin tones, and lighting conditions",
                "Dramatically boosts robustness of downstream ASL computer vision models"
            ],
            metrics: [
                { label: "FID Score", value: "24.2" },
                { label: "Loss Type", value: "Cycle-Consistency" },
                { label: "Purpose", value: "Data Augmentation" }
            ],
            tech: ["CycleGAN", "PyTorch", "Generative Adversarial Nets", "Computer Vision"],
            github: "https://github.com/ahmedashraf792002/GAN-Projects/tree/main/Cycle%20GAN%20For%20ASL"
        },
        "gan-dcgan-fashion": {
            title: "DCGAN for Fashion Item Synthesis",
            category: "GAN",
            status: "Deep Conv GAN",
            overview: "Deep Convolutional GAN (DCGAN) trained to generate high-quality, synthetic apparel design images based on Fashion-MNIST dataset.",
            features: [
                "Transposed convolution generator paired with strided convolutional discriminator network",
                "Batch normalization and LeakyReLU activations preventing mode collapse during training",
                "Generates novel garment concepts (shoes, jackets, dresses) from random noise vectors"
            ],
            metrics: [
                { label: "Resolution", value: "28x28 / 64x64" },
                { label: "Objective", value: "BCE Loss / GAN" },
                { label: "Domain", value: "Generative Fashion" }
            ],
            tech: ["DCGAN", "PyTorch", "GANs", "Image Generation"],
            github: "https://github.com/ahmedashraf792002/GAN-Projects/tree/main/DCGAN%20For%20Fashion%20Minst"
        },
        "genai-qubeterra": {
            title: "AI Regulation & Democratic Values RAG Pipeline",
            category: "Agentic & Generative AI",
            status: "Qubeterra AI Fellowship",
            overview: "Enterprise-grade RAG knowledge infrastructure pipeline engineered for AI Regulation & Democratic Values agent-simulation domains as part of the Qubeterra AI NextGen fellowship.",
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
            tech: ["LangChain", "pgvector", "PostgreSQL", "Python", "RAG", "LLM"],
            github: "https://github.com/ahmedashraf792002/Qubeterra-AI-NextGen-AI-Regulation-Democratic-Values-RAG-Pipeline"
        },
        "genai-crewai-resume": {
            title: "Multi-Agent Resume Screening System",
            category: "Agentic & Generative AI",
            status: "Multi-Agent System",
            overview: "Autonomous multi-agent application built using CrewAI to automate CV parsing, candidate scoring, skills gap analysis, and job description alignment.",
            features: [
                "Coordinates 4 specialized AI agents: Resume Parser, Skill Extraction Agent, Match Evaluator, and Summary Reporter",
                "Sequential multi-agent execution with local LLM (Ollama / Llama3) and cloud LLM (OpenAI) fallback support",
                "Produces structured JSON & Markdown report cards rating candidate suitability"
            ],
            metrics: [
                { label: "Agents", value: "4 Specialized Agents" },
                { label: "Time Savings", value: "90% vs Manual" },
                { label: "Local LLM", value: "Ollama / Llama3" }
            ],
            tech: ["CrewAI", "LangChain", "Ollama", "OpenAI", "Python", "Multi-Agent Systems"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/CrowAI"
        },
        "genai-rag-api": {
            title: "Modular Production RAG REST API",
            category: "Agentic & Generative AI",
            status: "Production FastAPI RAG",
            overview: "Production REST API for Retrieval-Augmented Generation featuring multi-provider LLM support, asynchronous MongoDB document storage, and multi-tenant isolation.",
            features: [
                "Built with FastAPI, utilizing asynchronous handlers for low-latency concurrent query execution",
                "Modular provider interface switching seamlessly between OpenAI GPT-4o and local Ollama instances",
                "Built-in API key authorization, rate limiting, and server-sent event (SSE) streaming support"
            ],
            metrics: [
                { label: "Framework", value: "FastAPI Async" },
                { label: "Providers", value: "OpenAI + Ollama" },
                { label: "Database", value: "MongoDB" }
            ],
            tech: ["FastAPI", "MongoDB", "LangChain", "OpenAI", "Ollama", "Python"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/RAG/Projects"
        },
        "genai-llama-docqa": {
            title: "LLAMA 3.1 Document Q&A (ChromaDB)",
            category: "Agentic & Generative AI",
            status: "100% Local Llama 3.1",
            overview: "Private document Question-Answering system powered by Meta's Llama 3.1 8B model and ChromaDB vector database.",
            features: [
                "Local embedding generation via HuggingFace BGE embeddings for semantic document search",
                "ChromaDB persistent vector store integration with maximal marginal relevance (MMR) reranking",
                "Zero data leakage architecture running 100% offline on local hardware"
            ],
            metrics: [
                { label: "Model", value: "Llama 3.1 8B" },
                { label: "Vector DB", value: "ChromaDB" },
                { label: "Privacy", value: "100% Offline" }
            ],
            tech: ["Llama 3.1", "ChromaDB", "LangChain", "Python", "RAG"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/LLAMA_3_1%20%20RAG%20Doc%20QA%20ChromaDB"
        },
        "genai-streamlit-multidoc": {
            title: "Multi-Document Streamlit RAG Platform",
            category: "Agentic & Generative AI",
            status: "Interactive Streamlit App",
            overview: "Interactive web application allowing users to upload, index, and query multiple documents simultaneously using Llama 3.1 and Streamlit.",
            features: [
                "Supports PDF, DOCX, and TXT upload with dynamic semantic chunking and metadata tagging",
                "Streamlit web interface featuring real-time response streaming and source citation tags",
                "Session state memory maintaining conversation context across multi-turn queries"
            ],
            metrics: [
                { label: "UI Framework", value: "Streamlit" },
                { label: "Supported Formats", value: "PDF, DOCX, TXT" },
                { label: "Memory Type", value: "Conversational RAG" }
            ],
            tech: ["Streamlit", "Llama 3.1", "LangChain", "RAG", "Python"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/LLAMA_3_1%20%20RAG%20Multi%20Doc%20QA%20Streamlit"
        },
        "genai-doc-summarizer": {
            title: "LlamaIndex Document Summarizer",
            category: "Agentic & Generative AI",
            status: "LlamaIndex Engine",
            overview: "Automated hierarchical document summarization platform powered by LlamaIndex and Llama 3 for condensing large reports into structured executive briefs.",
            features: [
                "Hierarchical map-reduce and tree summarization algorithms handling long-form PDF books",
                "LlamaIndex index structures (SummaryIndex & VectorStoreIndex) for high-precision fact preservation",
                "Configurable output modes: executive summaries, key takeaways, or bulleted action items"
            ],
            metrics: [
                { label: "Engine", value: "LlamaIndex" },
                { label: "Model", value: "Llama 3" },
                { label: "Method", value: "Tree Summarization" }
            ],
            tech: ["LlamaIndex", "Llama 3", "Python", "Summarization", "GenAI"],
            github: "https://github.com/ahmedashraf792002/Generative-AI-Projects/tree/main/Document%20Summarizer%20with%20LlamaIndex%20%26%20Llama%203"
        },
        "powerbi-airline": {
            title: "Airline Passenger Satisfaction Report",
            category: "Data Analysis",
            status: "Power BI Report",
            overview: "Comprehensive analytical dashboard built in Power BI to evaluate passenger satisfaction metrics, flight leg delays, and customer service touchpoints.",
            features: [
                "Interactive cross-filtering by travel class, flight distance, age demographic, and delay duration",
                "Custom DAX measures calculating Net Promoter Score (NPS), delay averages, and satisfaction ratios",
                "Clean executive layout with drill-through detail tables for operational management"
            ],
            metrics: [
                { label: "Platform", value: "Power BI Desktop" },
                { label: "Calculations", value: "DAX Measures" },
                { label: "Audience", value: "Executive Insights" }
            ],
            tech: ["Power BI", "DAX", "Data Visualization", "Analytics"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/Airline%20Passenger%20Satisfaction%20Report"
        },
        "powerbi-healthcare": {
            title: "Healthcare Provider Performance Dashboard",
            category: "Data Analysis",
            status: "Hospital Admin KPI",
            overview: "Hospital administration Power BI dashboard designed to track patient admission trends, length of stay (LOS), billing metrics, and department bed utilization.",
            features: [
                "Dynamic KPI cards displaying patient throughput, emergency wait times, and readmission rates",
                "Relational data model linking medical departments, physician assignments, and patient outcomes",
                "Automated trend forecasting and anomaly detection in hospital stay durations"
            ],
            metrics: [
                { label: "Domain", value: "Healthcare Admin" },
                { label: "KPIs Monitored", value: "15+ Metrics" },
                { label: "Feature", value: "Trend Forecasting" }
            ],
            tech: ["Power BI", "Healthcare Analytics", "DAX", "Data Modeling"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/Healthcare%20provider%20Dashboard"
        },
        "powerbi-salary": {
            title: "AI & Data Science Compensation Analysis",
            category: "Data Analysis",
            status: "Global AI Benchmark",
            overview: "Global compensation analysis dashboard evaluating salary trends for AI Engineers, Data Scientists, ML Engineers, and Analysts worldwide.",
            features: [
                "Visual breakdowns by seniority level (Entry, Mid, Senior, Executive), company size, and employment model",
                "Geographic map visualization highlighting global tech hubs and remote work salary differentials",
                "Currency normalization DAX logic converting global currencies into standardized USD baselines"
            ],
            metrics: [
                { label: "Roles Tracked", value: "AI, ML, Data Science" },
                { label: "Scope", value: "Global Markets" },
                { label: "Visuals", value: "Maps & DAX" }
            ],
            tech: ["Power BI", "Salary Data", "Global Benchmarks", "DAX"],
            github: "https://github.com/ahmedashraf792002/PowerBI-Projects/tree/main/The%20AI%2C%20ML%2C%20Data%20Science%20Salary%20Analysis"
        },
        "graduation-alzheimer": {
            title: "Alzheimer’s Detection with GenerativeAI",
            category: "Graduation Project",
            status: "Top Honors Project (3.76 GPA)",
            overview: "Innovative computer science graduation project integrating deep MRI scan classification with Generative AI report synthesis for early Alzheimer's disease diagnosis.",
            features: [
                "Deep CNN model evaluating brain structural changes across 4 dementia progression stages",
                "Generative AI assistant providing natural-language patient diagnostic reports and explanations",
                "Awarded highest honors score during Benha University CS graduation project defense"
            ],
            metrics: [
                { label: "Accuracy", value: "97.2%" },
                { label: "Stages", value: "4 Disease Stages" },
                { label: "Honors", value: "Top Grade" }
            ],
            tech: ["GenerativeAI", "Deep Learning", "CNN", "MRI Scans", "Healthcare AI"],
            github: "https://github.com/ahmedashraf792002/Leader-Graduation-Project"
        },
        "graduation-ema": {
            title: "EMA: AI Classroom Monitoring System",
            category: "Graduation Project",
            status: "Real-Time Edge Vision",
            overview: "Real-time edge computer vision platform designed to automate student attendance tracking, head pose estimation, and classroom behavior analytics.",
            features: [
                "Combines YOLO object detection, MediaPipe pose estimation, and face recognition models",
                "Automates roll-call and flags student distraction without requiring manual attendance",
                "Centralized dashboard interface providing instructors with attendance logs and alert trends"
            ],
            metrics: [
                { label: "Framerate", value: "25+ FPS" },
                { label: "Modules", value: "Attendance + Pose" },
                { label: "System", value: "Real-Time Edge CV" }
            ],
            tech: ["YOLO", "MediaPipe", "Face Recognition", "OpenCV", "PyTorch", "Python"],
            github: "https://github.com/ahmedashraf792002/EMA"
        },
        "powerbi-skillera-task9": {
            title: "Olist Analytics",
            category: "Data Analysis",
            status: "Excel Business Analysis",
            overview: "E-commerce performance and customer insight project focused on Olist sales data, order flow, and customer behavior analysis across a complete online retail dataset.",
            features: [
                "Analyzed sales trends, repeat purchase behavior, and order distribution across product and customer segments",
                "Explored payment, shipping, and review patterns to uncover operational and customer experience insights",
                "Prepared a clean analytical workflow for business storytelling using Excel-based data exploration and reporting"
            ],
            metrics: [
                { label: "Dataset", value: "Olist E-commerce" },
                { label: "Focus", value: "Sales & Customers" },
                { label: "Format", value: "Excel Workbook" }
            ],
            tech: ["Excel", "Data Analysis", "Business Insights", "Dashboard", "E-commerce"],
            github: "file:///D:/GITHUB%20PROJECTS/PowerBI-Projects/SkillEra/Excel/Task9/Olist%20E-Commerce%20Sales%20%26%20Customer%20Analytics.xlsx"
        },
    };

    // Modal elements
    const modalOverlay = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBadge = document.getElementById('modal-badge');
    const modalStatus = document.getElementById('modal-status');
    const modalTitle = document.getElementById('modal-title');
    const modalOverview = document.getElementById('modal-overview');
    const modalFeaturesList = document.getElementById('modal-features');
    const modalMetricsGrid = document.getElementById('modal-metrics');
    const modalTechTags = document.getElementById('modal-tech');
    const modalGithubLink = document.getElementById('modal-github');
    const modalDemoLink = document.getElementById('modal-demo');

    function openProjectModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        modalBadge.textContent = data.category;
        if (data.category === "Generative AI" || data.category === "Agentic & Generative AI") {
            modalBadge.classList.add('badge-genai');
        } else {
            modalBadge.classList.remove('badge-genai');
        }

        if (data.status) {
            modalStatus.textContent = data.status;
            modalStatus.style.display = 'inline-block';
        } else {
            modalStatus.style.display = 'none';
        }

        modalTitle.textContent = data.title;
        modalOverview.textContent = data.overview;

        // Features list
        modalFeaturesList.innerHTML = '';
        data.features.forEach(feat => {
            const li = document.createElement('li');
            li.textContent = feat;
            modalFeaturesList.appendChild(li);
        });

        // Metrics grid
        modalMetricsGrid.innerHTML = '';
        data.metrics.forEach(m => {
            const card = document.createElement('div');
            card.className = 'metric-card';
            card.innerHTML = `<span class="metric-val">${m.value}</span><span class="metric-lbl">${m.label}</span>`;
            modalMetricsGrid.appendChild(card);
        });

        // Tech tags
        modalTechTags.innerHTML = '';
        data.tech.forEach(t => {
            const span = document.createElement('span');
            span.textContent = t;
            modalTechTags.appendChild(span);
        });

        // GitHub link & Demo link
        modalGithubLink.href = data.github;
        if (data.demo) {
            modalDemoLink.href = data.demo;
            modalDemoLink.style.display = 'inline-flex';
        } else {
            modalDemoLink.href = data.github;
            modalDemoLink.style.display = 'inline-flex';
        }

        // Show modal & disable background scroll
        modalOverlay.classList.add('active');
        modalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove('active');
        modalOverlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Attach click listeners to cards and detail buttons
    document.querySelectorAll('.btn-project-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const pid = btn.getAttribute('data-project-id');
            openProjectModal(pid);
        });
    });

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent opening modal if clicking GitHub link directly
            if (e.target.closest('.project-card-header-link')) return;
            const pid = card.getAttribute('data-project-id');
            if (pid) {
                openProjectModal(pid);
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeProjectModal();
            }
        });
    }

    // Keyboard ESC listener
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            closeProjectModal();
        }
    });

});

