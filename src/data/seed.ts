import type { CreativeConcept, JyntraDatabase } from "@/lib/types";

const now = "2026-12-30T10:00:00.000Z";

export const TECHNOLOGY_MARQUEE = [
  { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Full-Stack" },
  { name: "Python", group: "AI & Backend" },
  { name: "JavaScript", group: "Web" },
  { name: "Node.js", group: "Backend" },
  { name: "Flutter", group: "Mobile" },
  { name: "Shopify", group: "Commerce" },
  { name: "WordPress", group: "CMS" },
  { name: "Google Ads", group: "Paid Media" },
  { name: "Meta", group: "Social Ads" },
  { name: "Figma", group: "Design" },
  { name: "MongoDB", group: "Database" },
  { name: "PostgreSQL", group: "Database" },
  { name: "TensorFlow", group: "Deep Learning" },
  { name: "PyTorch", group: "Deep Learning" },
  { name: "AWS", group: "Cloud" },
  { name: "Google Cloud", group: "Cloud" },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    summary: "Deep-dive workshops to unpack business goals, audience friction, constraints, and measurable outcomes.",
    deliverable: "Project Brief & Scope Map",
  },
  {
    number: "02",
    title: "Research",
    summary: "Market audits, competitor teardown, technical feasibility, search intent mapping, and user journey insights.",
    deliverable: "Audit & Opportunity Report",
  },
  {
    number: "03",
    title: "Strategy",
    summary: "Defining product architecture, brand narrative, channel mix, automation roadmap, and milestone sequencing.",
    deliverable: "Execution Blueprint",
  },
  {
    number: "04",
    title: "UI/UX Design",
    summary: "Design systems, interactive prototypes, motion language, responsive grids, and accessibility checks.",
    deliverable: "Interactive Figma Prototype",
  },
  {
    number: "05",
    title: "Development",
    summary: "Clean full-stack engineering, AI/ML pipelines, API integrations, CMS setup, and modular cloud code.",
    deliverable: "Production-Grade Build",
  },
  {
    number: "06",
    title: "Testing",
    summary: "Cross-device QA, security checks, performance profiling, Core Web Vitals, and tracking verification.",
    deliverable: "QA & Readiness Sign-Off",
  },
  {
    number: "07",
    title: "Deployment",
    summary: "CI/CD rollout, domain & SSL wiring, analytics setup, sitemap submission, and zero-downtime launch.",
    deliverable: "Live Production Release",
  },
  {
    number: "08",
    title: "Marketing",
    summary: "SEO, content engines, paid acquisition on Google & Meta, social reels, and conversion optimization.",
    deliverable: "Growth Campaign Loop",
  },
  {
    number: "09",
    title: "Maintenance",
    summary: "Continuous monitoring, dependency updates, creative refreshes, iterative A/B tests, and scaling support.",
    deliverable: "Ongoing Support SLA",
  },
];

export const FAQ_ITEMS = [
  {
    q: "How does Jyntra structure project pricing?",
    a: "Every engagement is scoped transparently around deliverables, engineering complexity, and timeline. We offer fixed-scope packages for websites, landing pages, and MVPs, and flexible monthly retainers for SEO, paid media, social media marketing, and ongoing software maintenance. Budgets are discussed clearly in INR or USD before any work starts.",
  },
  {
    q: "What are typical development timelines?",
    a: "High-impact marketing sites and landing pages typically take 2 to 4 weeks. Custom full-stack web apps, e-commerce stores, and mobile apps range from 6 to 12+ weeks depending on integrations and workflows. ERP, CRM, and AI automation builds are delivered in phased milestones so you can test real software early.",
  },
  {
    q: "Do you guarantee #1 Google rankings or instant ad ROAS?",
    a: "No honest agency can guarantee search engine rankings or specific return on ad spend—algorithms, competition, pricing, and market demand all play a role. What we guarantee is disciplined technical execution, transparent reporting, conversion tracking, and continuous optimization based on real data.",
  },
  {
    q: "Which technologies and platforms do you build with?",
    a: "Our engineering stack covers Next.js, React, TypeScript, Node.js, Python, FastAPI, Flutter, React Native, PostgreSQL, MongoDB, Firestore, Prisma, Shopify, WordPress, TensorFlow, PyTorch, AWS, and Google Cloud. We pick the right tool for your workload instead of forcing a single stack.",
  },
  {
    q: "Are the projects in the Portfolio paid Jyntra client engagements?",
    a: "No—we believe in complete transparency. The projects currently featured in the Portfolio are real software and machine learning projects built by Yashraj Mishra and collaborators, credited clearly as team portfolio projects. Concept showcase pieces are separately labelled as Concept Projects.",
  },
  {
    q: "Do you handle post-launch maintenance, hosting, and support?",
    a: "Yes. We provide deployment support on Vercel, Render, AWS, or Google Cloud, along with uptime monitoring, security updates, bug fixes, speed optimization, content updates, and iterative feature enhancements.",
  },
  {
    q: "How do we stay updated during a build?",
    a: "You get direct communication, structured weekly milestones, preview links on staging environments, and shared task visibility. For marketing engagements, you receive clear monthly performance reports paired with next-month action plans.",
  },
  {
    q: "Can Jyntra handle both software development and digital marketing together?",
    a: "Yes—that is our core advantage. Building your website, app, tracking pixels, SEO architecture, ad funnels, and creative assets under one roof prevents disconnected handoffs and ensures every technical decision supports conversion and discoverability.",
  },
];

export const CREATIVE_CONCEPTS: CreativeConcept[] = [
  {
    id: "concept-fashion",
    title: "NOCTURNE — Editorial Streetwear Drop",
    category: "Fashion Campaigns",
    aspect: "tall",
    image: "/images/concept-fashion.svg",
    description: "Concept campaign exploring bold monochrome lookbook direction, kinetic typography, and vertical social ad cutdowns.",
    deliverables: ["Lookbook Art Direction", "Instagram Reels Suite", "Launch Landing Page"],
  },
  {
    id: "concept-product",
    title: "VOLT X1 — Audio Hardware Ad System",
    category: "Product Advertisements",
    aspect: "wide",
    image: "/images/concept-product.svg",
    description: "High-contrast product launch creative pairing industrial macro geometry with electric yellow callouts for paid social.",
    deliverables: ["Key Visuals", "Carousel Ad Set", "Motion Teaser Storyboard"],
  },
  {
    id: "concept-web",
    title: "KINETIC LAB — SaaS Flagship UI",
    category: "Website Mockups",
    aspect: "wide",
    image: "/images/concept-web.svg",
    description: "Concept marketing site architecture combining bento feature storytelling, crisp dark surfaces, and high-intent CTAs.",
    deliverables: ["Responsive Web UI", "Design Tokens", "Interactive Micro-flows"],
  },
  {
    id: "concept-restaurant",
    title: "SAFFRON & CHAR — Modern Dining Identity",
    category: "Restaurant Branding",
    aspect: "square",
    image: "/images/concept-restaurant.svg",
    description: "Visual identity concept for a contemporary grill restaurant spanning menus, packaging stickers, and local discovery assets.",
    deliverables: ["Visual Identity", "Menu Typography", "Social Post Templates"],
  },
  {
    id: "concept-realestate",
    title: "AXIS TOWERS — Architectural Launch",
    category: "Real Estate Creatives",
    aspect: "tall",
    image: "/images/concept-realestate.svg",
    description: "Premium residential launch visual system designed for lead-generation Meta ads and brochure spreads.",
    deliverables: ["Lead-Gen Ad Creatives", "Floorplan Deck Style", "Digital Brochure"],
  },
  {
    id: "concept-social",
    title: "SIGNAL — Founder Content System",
    category: "Social Media Designs",
    aspect: "square",
    image: "/images/concept-social.svg",
    description: "Modular carousel and story design kit built for consistent weekly publishing across Instagram and LinkedIn.",
    deliverables: ["Carousel Templates", "Story Frames", "Brand Guideline Sheet"],
  },
  {
    id: "concept-reels",
    title: "PULSE CUT — Vertical Motion System",
    category: "Reels & Video Editing",
    aspect: "tall",
    image: "/images/concept-reels.svg",
    description: "Concept pacing and title-card framework for high-retention Instagram Reels and YouTube Shorts.",
    deliverables: ["Hook Templates", "Kinetic Captions", "LUT & Sound Direction"],
  },
  {
    id: "concept-ecommerce",
    title: "MONO SKIN — D2C Storefront Direction",
    category: "E-Commerce Campaigns",
    aspect: "wide",
    image: "/images/concept-ecommerce.svg",
    description: "Conversion-focused D2C product page and seasonal promo creative system built for Shopify and Meta retargeting.",
    deliverables: ["PDP Wireframe", "Promo Banners", "Retargeting Ad Matrix"],
  },
];

export const TEAM_LIVE_WEBSITES = {
  sudhanshu: [
    { name: "8000Kicks", category: "E-Commerce", desc: "Sustainable hemp footwear", url: "https://www.8000kicks.com/" },
    { name: "Can Auto Performance", category: "Automotive", desc: "Audi, BMW & Mercedes performance parts", url: "https://canautoperformance.com/" },
    { name: "United Shopfronts", category: "Commercial", desc: "Shopfronts, shutters & doors", url: "https://unitedshopfronts.co.uk/" },
    { name: "Genesis Orthopedics", category: "Healthcare", desc: "Orthopaedic care & sports medicine", url: "https://genesisortho.com/" },
    { name: "Dr. P. K. Das", category: "Healthcare", desc: "Oncology specialist website", url: "https://doctorpkdas.com/" },
    { name: "Cancer Consult India", category: "Healthcare", desc: "Cancer consultation & care", url: "https://cancerconsultindia.com/" },
    { name: "Brahma Gems", category: "E-Commerce", desc: "Gemstones & fine jewellery", url: "https://brahmagems.com/" },
    { name: "MiniWini", category: "E-Commerce", desc: "Travel-friendly personal care", url: "https://miniwini.in/" },
    { name: "The Panna Shop", category: "E-Commerce", desc: "Sarees & heritage crafts", url: "https://thepannashop.com/" },
    { name: "Fight Cancers", category: "Healthcare", desc: "Oncology & cancer awareness", url: "https://fightcancers.in/" },
    { name: "Kaizen Training Solutions", category: "Education", desc: "Corporate training & coaching", url: "https://kaizentrainingsolutions.com/" },
    { name: "Vanshika Jain", category: "Personal Brand", desc: "Fashion stylist portfolio", url: "https://www.vanshikajain.com/" },
    { name: "Charbhuja", category: "Business", desc: "Premium marble & natural stone", url: "https://charbhuja.biz/" },
  ],
  chandrakant: [
    { name: "BFPPL", category: "Corporate", desc: "Live business website", url: "https://bfppl.com/" },
    { name: "Dr. Smita Kashyap", category: "Healthcare", desc: "Specialist doctor website", url: "https://drsmitakashyap.co.in/" },
    { name: "Fight Cancers", category: "Healthcare", desc: "Oncology & cancer care portal", url: "https://fightcancers.in/" },
    { name: "United Shopfronts", category: "Commercial (UK)", desc: "Shopfronts & shutters website", url: "https://unitedshopfronts.co.uk/" },
    { name: "Genesis Orthopedics", category: "Healthcare", desc: "Orthopaedic care clinic website", url: "https://genesisortho.com/" },
    { name: "Dr. P. K. Das", category: "Healthcare", desc: "Oncology specialist profile", url: "https://doctorpkdas.com/" },
    { name: "Cancer Consult India", category: "Healthcare", desc: "Cancer consultation portal", url: "https://cancerconsultindia.com/" },
  ],
};

export const INITIAL_DB: JyntraDatabase = {
  enquiries: [],
  projects: [
    {
      id: "proj-attendify",
      slug: "attendify",
      title: "Attendify",
      tagline: "Smart attendance platform with rotating QR codes and geofenced validation.",
      category: "Web Development",
      tags: ["Web Development", "Full-Stack", "Automation"],
      status: "Completed",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "Attendify eliminates proxy attendance and slow manual roll calls by pairing time-sensitive rotating QR codes with real-time location validation and role-based dashboards.",
      problem:
        "Traditional paper sheets and static QR codes are easy to spoof—students or staff can share photos remotely, while manual reconciliation consumes hours every week.",
      solution:
        "A web-based attendance system where instructors generate short-lived rotating QR tokens tied to an active session window. Submissions are validated on the backend using JWT authentication and location checks before writing to Firestore.",
      features: [
        "Time-based rotating QR code generation to prevent screenshot sharing",
        "Location-based attendance validation against session coordinates",
        "JWT-secured authentication and role-separated dashboards",
        "Instant attendance logs and export-friendly reporting",
        "Cloud-backed real-time persistence using Firestore",
      ],
      technologies: ["React", "JavaScript", "Node.js", "Express", "Firestore", "JWT"],
      architectureNote:
        "React frontend communicates with a stateless Node.js/Express REST API secured via JWT middleware. Rotating QR tokens are signed server-side and validated alongside geolocation tolerance before committing attendance records to Firestore.",
      architectureNodes: [
        { layer: "Client", items: ["React Web App", "QR Scanner / Display", "Geolocation API"] },
        { layer: "API & Auth", items: ["Node.js + Express", "JWT Verification", "Rotating Token Engine"] },
        { layer: "Data", items: ["Google Firestore", "Session Logs", "Attendance Records"] },
      ],
      workflowSteps: [
        "Instructor authenticates and creates a live attendance session",
        "Backend issues rotating time-bound QR payloads every cycle",
        "Participant scans code and shares verified device coordinates",
        "API verifies JWT, token freshness, and location proximity",
        "Valid check-in is recorded to Firestore and reflected live",
      ],
      repoUrl: "https://github.com/Yashrajmshr/Attendify",
      coverImage: "/images/proj-attendify.svg",
      order: 1,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-space-ladder",
      slug: "space-and-ladder",
      title: "Space & Ladder",
      tagline: "Interactive modular kitchen configurator with PDF quotes and WhatsApp sharing.",
      category: "Web Development",
      tags: ["Web Development", "Creative Design", "E-Commerce"],
      status: "Completed",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "Space & Ladder transforms complex interior quoting into an intuitive browser configurator where customers choose materials, finishes, and layouts, generate structured PDF quotations, and share them instantly on WhatsApp.",
      problem:
        "Modular kitchen buyers often face opaque pricing and slow back-and-forth PDF preparation from sales teams, causing drop-offs during early exploration.",
      solution:
        "A fast, responsive web configuration platform that lets users customize modular specs interactively, preview selections in real time, export branded PDF quotations directly in the browser, and send enquiries straight via WhatsApp.",
      features: [
        "Interactive material, finish, and modular component selection",
        "Dynamic quotation breakdown updated instantly from user choices",
        "One-click downloadable PDF quotation generation",
        "Direct WhatsApp sharing flow with pre-formatted quote summary",
        "Lightweight zero-bloat HTML/CSS/JavaScript frontend",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "PDF Generation", "WhatsApp Integration"],
      architectureNote:
        "Client-side state engine calculates configuration combinations and pricing matrices, feeds structured line items to a browser PDF generator, and formats deep links for instant WhatsApp handoff.",
      architectureNodes: [
        { layer: "Configurator UI", items: ["Layout Selector", "Material Swatches", "Finish Options"] },
        { layer: "Logic Engine", items: ["State Manager", "Price Estimator", "Summary Formatter"] },
        { layer: "Output", items: ["PDF Generator", "WhatsApp Deep Link", "Customer Share Flow"] },
      ],
      workflowSteps: [
        "Visitor selects kitchen layout and modular dimensions",
        "User pairs cabinet materials, textures, and surface finishes",
        "Engine computes itemized estimate summary in real time",
        "Customer exports clean PDF quotation with selected specs",
        "Optional one-tap WhatsApp share connects directly to sales",
      ],
      repoUrl: "https://github.com/Yashrajmshr/Space-And-Ladder",
      coverImage: "/images/proj-space-ladder.svg",
      order: 2,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-aashima-erp",
      slug: "aashima-erp",
      title: "Aashima ERP",
      tagline: "Boutique management and ERP platform for bookings, garment tracking, and billing.",
      category: "Automation",
      tags: ["Automation", "Web Development", "ERP"],
      status: "In Development",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "Aashima ERP streamlines boutique retail operations by unifying customer bookings, custom garment lifecycle tracking, invoicing, and order management inside a single relational backend.",
      problem:
        "Independent boutiques typically juggle paper order books, chat threads, and disconnected spreadsheets—leading to missed fitting dates, lost garment statuses, and billing errors.",
      solution:
        "A FastAPI and SQLAlchemy-powered ERP backend designed around boutique workflows: from customer intake and measurement logs to stage-by-stage garment tracking, billing records, and automated browser verification with Playwright.",
      features: [
        "Customer booking and profile management",
        "Stage-wise garment production and delivery tracking",
        "Structured billing, invoices, and payment status records",
        "Relational SQL database schema modeled via SQLAlchemy ORM",
        "End-to-end automated workflow checks powered by Playwright",
      ],
      technologies: ["Python", "FastAPI", "SQL", "SQLAlchemy", "Playwright"],
      architectureNote:
        "Modular FastAPI service layer backed by normalized SQL tables managed with SQLAlchemy. Playwright automates critical booking and billing regression flows while the platform continues active development.",
      architectureNodes: [
        { layer: "Operations UI", items: ["Booking Desk", "Garment Tracker", "Billing Panel"] },
        { layer: "Backend API", items: ["Python FastAPI", "Validation Schemas", "Business Rules"] },
        { layer: "Persistence & QA", items: ["SQL Database", "SQLAlchemy ORM", "Playwright E2E"] },
      ],
      workflowSteps: [
        "Staff records new customer booking with order specifications",
        "Garment enters tracked tailoring and quality checkpoints",
        "Order status updates keep delivery timelines transparent",
        "Billing module calculates totals and logs payment records",
        "Playwright tests verify key operational flows during iteration",
      ],
      repoUrl: "https://github.com/Yashrajmshr/Aashimaa-clothing-store-",
      coverImage: "/images/proj-aashima-erp.svg",
      order: 3,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-beemer",
      slug: "beemer",
      title: "Beemer",
      tagline: "Offline air-gapped file transfer using screen, camera, and sequential QR codes.",
      category: "Automation",
      tags: ["Automation", "Web Development", "Computer Vision"],
      status: "Completed",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "Beemer transfers files completely offline without Wi-Fi, Bluetooth, or USB cables by encoding binary data into sequential QR code frames rendered on a screen and decoded via a camera.",
      problem:
        "Moving small files between isolated or network-restricted devices often requires risky cables, cloud uploads, or pairing friction.",
      solution:
        "An optical data pipeline that chunks and encodes file bytes into ordered QR sequences on the sender side, while the receiver captures frames with OpenCV, tracks sequence integrity, and reconstructs the original file locally.",
      features: [
        "Zero-network optical file transfer across air-gapped devices",
        "Binary chunking and sequential QR frame generation",
        "Real-time camera capture and frame decoding with OpenCV",
        "Ordering verification and duplicate-frame handling",
        "Browser-friendly visual sender paired with Python decoding pipeline",
      ],
      technologies: ["Python", "JavaScript", "OpenCV", "QR Codes"],
      architectureNote:
        "Sender converts payload bytes into indexed QR frames cycled at a tunable frame rate. Receiver captures video stream via OpenCV, decodes unique chunks, verifies sequence completeness, and writes the reconstructed output file.",
      architectureNodes: [
        { layer: "Sender", items: ["File Chunker", "Sequence Indexing", "QR Frame Renderer"] },
        { layer: "Channel", items: ["Display Light Stream", "Camera Optics", "Air-Gapped Medium"] },
        { layer: "Receiver", items: ["OpenCV Capture", "Frame Deduplication", "File Reassembly"] },
      ],
      workflowSteps: [
        "User selects a file to encode into indexed binary packets",
        "Sender renders packets as looping high-contrast QR frames",
        "Receiver camera captures live frames through OpenCV",
        "Decoder extracts, validates, and sorts unique packet indices",
        "Original file is rebuilt once all chunks are confirmed",
      ],
      repoUrl: "https://github.com/Yashrajmshr/Beamer",
      coverImage: "/images/proj-beemer.svg",
      order: 4,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-legal-summarizer",
      slug: "legal-document-summarizer",
      title: "Legal Document Summarizer",
      tagline: "NLP transformer application generating concise summaries of legal documents.",
      category: "Artificial Intelligence",
      tags: ["Artificial Intelligence", "Machine Learning", "NLP"],
      status: "Completed",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "An applied NLP tool that digests dense legal text and produces structured abstractive summaries using fine-tuned/pretrained BART transformer models with ROUGE evaluation.",
      problem:
        "Legal contracts, judgments, and policy filings are lengthy and jargon-heavy, slowing down preliminary review for students, researchers, and teams.",
      solution:
        "A PyTorch and BART-based summarization pipeline wrapped in an accessible Streamlit interface, complete with NLTK text preprocessing and ROUGE scoring to benchmark summary fidelity.",
      features: [
        "Abstractive legal text summarization powered by BART transformers",
        "Preprocessing and chunking pipeline built with NLTK",
        "Quantitative summary quality evaluation via ROUGE metrics",
        "Interactive Streamlit interface for instant document upload and testing",
        "PyTorch inference backbone designed for reproducibility",
      ],
      technologies: ["Python", "PyTorch", "BART", "Streamlit", "NLTK", "ROUGE"],
      architectureNote:
        "Documents enter an NLTK cleaning and tokenization pipeline, are split into model-compatible windows for BART transformer inference in PyTorch, and output alongside optional ROUGE evaluation scores in Streamlit.",
      architectureNodes: [
        { layer: "Input", items: ["Legal Text / Doc", "NLTK Cleaning", "Token Chunking"] },
        { layer: "Model Core", items: ["PyTorch Runtime", "BART Transformer", "Decoding Strategy"] },
        { layer: "Interface", items: ["Streamlit Web UI", "Summary Output", "ROUGE Metrics"] },
      ],
      workflowSteps: [
        "User pastes or uploads legal document text",
        "NLTK preprocessing normalizes whitespace and segments text",
        "BART transformer generates concise abstractive summaries",
        "Outputs are merged into a readable brief",
        "ROUGE metrics evaluate overlap when reference text is supplied",
      ],
      repoUrl: "https://github.com/Yashrajmshr/Legal-Document-summerizer",
      coverImage: "/images/proj-legal-nlp.svg",
      order: 5,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-accident-severity",
      slug: "accident-severity-prediction",
      title: "Accident Severity Prediction",
      tagline: "Machine learning classifier predicting road accident severity from environmental conditions.",
      category: "Machine Learning",
      tags: ["Machine Learning", "Artificial Intelligence", "Data Science"],
      status: "Completed",
      featured: true,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "A predictive ML web app that estimates accident severity tiers using structured inputs across road geometry, weather, lighting, and vehicle attributes.",
      problem:
        "Understanding which combinations of environmental and road conditions elevate crash severity requires analyzing multi-factor historical datasets.",
      solution:
        "An XGBoost classification pipeline trained with Scikit-learn and Pandas preprocessing, surfaced through an interactive Streamlit dashboard for scenario exploration.",
      features: [
        "Multi-feature severity prediction using gradient-boosted trees (XGBoost)",
        "Feature engineering and encoding workflow built with Pandas & Scikit-learn",
        "Interactive scenario inputs for road, lighting, weather, and vehicle factors",
        "Fast real-time inference via Streamlit web app",
        "Structured experiment pipeline separating preprocessing and prediction",
      ],
      technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Streamlit"],
      architectureNote:
        "Historical features are cleaned and encoded via Scikit-learn/Pandas pipelines, modeled with XGBoost, serialized for low-latency loading, and exposed via interactive Streamlit form controls.",
      architectureNodes: [
        { layer: "Data Pipeline", items: ["Pandas Cleaning", "Categorical Encoding", "Feature Scaling"] },
        { layer: "ML Engine", items: ["XGBoost Classifier", "Scikit-learn Eval", "Model Artifact"] },
        { layer: "Web App", items: ["Streamlit UI", "Condition Inputs", "Severity Output"] },
      ],
      workflowSteps: [
        "User specifies road surface, lighting, weather, and vehicle factors",
        "Input vector passes through identical preprocessing encoders",
        "XGBoost model predicts likely accident severity class",
        "Dashboard presents prediction result for analytical review",
      ],
      repoUrl: "https://github.com/Yashrajmshr/AI-Accident-Prediction",
      coverImage: "/images/proj-accident-ml.svg",
      order: 6,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "proj-house-price",
      slug: "house-price-prediction",
      title: "House Price Prediction",
      tagline: "Interactive property valuation demo across five Indian cities using simulated housing data.",
      category: "Machine Learning",
      tags: ["Machine Learning", "Web Development", "Full-Stack"],
      status: "Completed",
      featured: false,
      attribution: "Yashraj Mishra Team Portfolio Project",
      summary:
        "A full-stack ML demonstration pairing a FastAPI + XGBoost backend with a JavaScript frontend to estimate property prices across five Indian cities using clearly noted simulated housing data.",
      problem:
        "Demonstrating regression pipelines end-to-end requires pairing realistic input parameters with an API contract that feels responsive and interpretable.",
      solution:
        "A decoupled FastAPI prediction service running an XGBoost regression model trained on simulated five-city Indian housing datasets, consumed by a sleek JavaScript interface.",
      features: [
        "XGBoost regression estimates across five Indian cities (simulated dataset)",
        "Fast, typed REST prediction API built with FastAPI",
        "Feature processing powered by Pandas",
        "Interactive JavaScript frontend for quick parameter comparisons",
        "Transparent disclaimer noting simulated demonstration data",
      ],
      technologies: ["Python", "FastAPI", "Pandas", "XGBoost", "JavaScript"],
      architectureNote:
        "Browser UI sends validated housing attributes to a FastAPI endpoint; Pandas formats the feature frame for XGBoost regression inference and returns structured estimates as JSON.",
      architectureNodes: [
        { layer: "Frontend", items: ["JavaScript UI", "City & Area Inputs", "Result Display"] },
        { layer: "API Layer", items: ["FastAPI Service", "Request Validation", "JSON Response"] },
        { layer: "ML Layer", items: ["Pandas Pipeline", "XGBoost Regressor", "Simulated 5-City Data"] },
      ],
      workflowSteps: [
        "User chooses city and enters property parameters in the UI",
        "Frontend calls the FastAPI valuation endpoint",
        "Pandas transforms request payload into model features",
        "XGBoost returns estimated valuation clearly marked as simulated demo data",
      ],
      repoUrl: "https://github.com/Yashrajmshr/House-Price-Prediction",
      coverImage: "/images/proj-house-ml.svg",
      order: 7,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
  ],
  blogs: [
    {
      id: "blog-aeo-geo-2026",
      slug: "ai-seo-aeo-geo-visibility-playbook",
      title: "AI SEO, AEO & GEO: Preparing Your Brand for Answer Engines",
      excerpt:
        "Search no longer ends at ten blue links. Learn how structured data, entity clarity, and authoritative answers help your content appear across AI Overviews, ChatGPT Search, and Perplexity.",
      category: "SEO",
      authorName: "Yashraj Mishra",
      readingTime: "6 min read",
      coverImage: "/images/blog-seo.svg",
      tags: ["SEO", "AEO", "GEO", "AI Search"],
      featured: true,
      published: true,
      publishedAt: "2026-12-20T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Why Search Strategy Has Expanded

Traditional SEO still forms the foundation of discoverability—clean crawlability, fast Core Web Vitals, strong internal linking, and intent-matched content remain non-negotiable. What has changed is **where** users read the answer.

Google AI Overviews, ChatGPT Search, Perplexity, and voice assistants synthesize responses directly from pages that demonstrate clarity, structure, and verifiable trust.

## The Three Layers Working Together

1. **Technical & On-Page SEO**: Clean semantic HTML, canonical URLs, XML sitemaps, logical headings, and fast page loads let both search bots and AI crawlers parse your content reliably.
2. **Answer Engine Optimization (AEO)**: Writing direct, concise answers beneath question-oriented headings, backed by FAQ and HowTo structured data where genuinely appropriate.
3. **Generative Engine Optimization (GEO)**: Strengthening brand entities, citing concrete facts instead of fluffy slogans, maintaining consistent facts across the web, and publishing original perspectives worth referencing.

## Practical Checklist You Can Apply Today

- Audit every service page to confirm one clear search intent and zero keyword cannibalization.
- Implement accurate \`Organization\`, \`Service\`, \`Article\`, and \`BreadcrumbList\` JSON-LD schema.
- Replace vague marketing claims with transparent capabilities, processes, and real technical depth.
- Organize topic clusters so supporting articles reinforce core pillar pages through natural internal links.
- Track Search Console, GA4 engagement, and branded query growth honestly—never fall for promised #1 rankings.

> Good AI search optimization is simply good journalism paired with clean engineering.`,
    },
    {
      id: "blog-nextjs-performance",
      slug: "building-high-speed-agency-sites-with-nextjs",
      title: "Building High-Speed Brand Websites with Next.js App Router",
      excerpt:
        "How server components, smart code-splitting, and intentional motion let modern marketing sites look cinematic without crushing mobile load times.",
      category: "Website Development",
      authorName: "Yashraj Mishra",
      readingTime: "5 min read",
      coverImage: "/images/blog-nextjs.svg",
      tags: ["Next.js", "Performance", "Core Web Vitals"],
      featured: false,
      published: true,
      publishedAt: "2026-12-16T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Speed Is Part of Brand Perception

A slow website undermines even the strongest visual identity. Visitors decide whether a brand feels capable within the first couple of seconds, and heavy unoptimized scripts erase that trust quickly.

## Keep Interactivity Where It Counts

With the Next.js App Router, rendering content-heavy pages as Server Components by default drastically shrinks the JavaScript shipped to the browser. Only interactive islands—navigation mega-menus, portfolio filters, forms, carousels, and modals—need the \`'use client'\` boundary.

## Motion Without Jitter

Premium animations should stay lightweight:
- Animate GPU-friendly properties (\`transform\`, \`opacity\`, \`clip-path\`).
- Respect \`prefers-reduced-motion\` automatically so accessibility stays intact.
- Lazy-load below-the-fold showcases and heavy visual modules.
- Prefer optimized SVG, WebP, and AVIF media sized to the rendered container.

## Measurement Over Guesswork

Before launching any site, verify clean semantic landmarks, contrast ratios, responsive layout stability, sitemap generation, robots rules, and real production build output.`,
    },
    {
      id: "blog-ai-automation-smbs",
      slug: "practical-ai-automation-for-growing-businesses",
      title: "Practical AI Automation Workflows for Growing Businesses",
      excerpt:
        "Skip the hype. Here are five realistic automation patterns—from lead qualification to ERP tracking—that save hours every week without brittle complexity.",
      category: "Business Automation",
      authorName: "Yashraj Mishra",
      readingTime: "6 min read",
      coverImage: "/images/blog-automation.svg",
      tags: ["Automation", "AI", "ERP", "CRM"],
      featured: false,
      published: true,
      publishedAt: "2026-12-11T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Start With Bottlenecks, Not Buzzwords

The best business automation projects start with a repetitive task someone actually hates doing—manually copying website leads into spreadsheets, generating identical PDF quotes, or checking order status messages across WhatsApp.

## Five Reliable Automation Patterns

1. **Smart Lead Routing**: Validate incoming enquiry forms, store every record in a central database, send structured notifications, and tag leads by service and budget.
2. **Instant Quotation Builders**: Let customers configure requirements online and receive clean, itemized PDF proposals automatically.
3. **Document Summarization**: Use NLP models to turn lengthy contracts, briefs, or support threads into quick human-reviewable summaries.
4. **Operational ERP Triggers**: Track inventory, garment/production stages, and invoice milestones inside one relational source of truth.
5. **Follow-Up Workflows**: Trigger timely email or WhatsApp reminders with clear opt-in consent and human escalation paths.

## Keep Humans in the Loop

AI excels at drafting, classifying, extracting, and accelerating routine work. Always design clean audit logs, validation rules, and fallback channels so a missing API key or edge case never breaks customer trust.`,
    },
    {
      id: "blog-meta-capi-pixel",
      slug: "meta-pixel-conversions-api-tracking-guide",
      title: "Meta Pixel + Conversions API: Fixing Broken Ad Attribution",
      excerpt:
        "Ad blockers and browser privacy rules shrink client-side tracking data. Pairing Meta Pixel with server-side Conversions API builds cleaner campaign signals.",
      category: "Digital Marketing",
      authorName: "Jyntra Editorial",
      readingTime: "5 min read",
      coverImage: "/images/blog-meta.svg",
      tags: ["Meta Ads", "CAPI", "Analytics"],
      featured: false,
      published: true,
      publishedAt: "2026-12-06T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Why Browser-Only Tracking Falls Short

When ad campaigns rely solely on client-side browser pixels, dropped scripts, mobile disconnects, and strict privacy controls hide real conversions from the ad platform. That starves optimization algorithms of feedback.

## The Hybrid Pixel + CAPI Architecture

Running Meta Pixel in the browser alongside the server-side Conversions API (CAPI) creates redundancy—provided you configure **event deduplication** using matching \`event_id\` values.

## Key Implementation Steps

- Map standard events cleanly: \`ViewContent\`, \`Lead\`, \`InitiateCheckout\`, \`Purchase\`.
- Pass hashed match parameters securely from the backend when consent allows.
- Verify event match quality and deduplication inside Events Manager before scaling ad budgets.
- Pair Meta data with independent CRM or database counts so you judge campaigns by real leads, not dashboard vanity metrics.`,
    },
    {
      id: "blog-flutter-vs-react-native",
      slug: "flutter-vs-react-native-choosing-mobile-stack",
      title: "Flutter vs React Native: Choosing the Right Cross-Platform Stack",
      excerpt:
        "Both frameworks ship fast iOS and Android apps from one codebase. Here is a practical breakdown based on UI needs, team skills, and integrations.",
      category: "App Development",
      authorName: "Yashraj Mishra",
      readingTime: "5 min read",
      coverImage: "/images/blog-mobile.svg",
      tags: ["Flutter", "React Native", "Mobile Apps"],
      featured: false,
      published: true,
      publishedAt: "2026-11-29T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## One Codebase, Two Distinct Strengths

Modern businesses rarely need two completely separate native teams for a V1 product. Cross-platform frameworks like Flutter and React Native drastically shorten time to launch while preserving smooth 60fps+ experiences.

## When Flutter Shines

- Highly custom brand UI that must look identical across Android and iOS
- Complex animations, visual editors, or canvas-driven dashboards
- Teams starting fresh without an existing React web codebase

## When React Native Shines

- Teams already building in TypeScript, React, and Next.js who want shared business logic
- Apps that lean heavily on native platform widgets and web-style iteration
- Faster hiring and code reuse across web + mobile engineering squads

## The Bottom Line

Performance differences rarely decide product success for most business apps. Clear UX, reliable API integration, offline error handling, and fast release cycles matter far more.`,
    },
    {
      id: "blog-ml-deployment-fastapi",
      slug: "shipping-machine-learning-models-with-fastapi",
      title: "From Notebook to Product: Shipping ML Models with FastAPI",
      excerpt:
        "A model stuck inside a Jupyter notebook creates zero business value. Walk through the clean path from preprocessing pipelines to typed production APIs.",
      category: "Machine Learning",
      authorName: "Yashraj Mishra",
      readingTime: "6 min read",
      coverImage: "/images/blog-ml.svg",
      tags: ["Machine Learning", "Python", "FastAPI", "XGBoost"],
      featured: false,
      published: true,
      publishedAt: "2026-11-21T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Notebooks Are for Exploration, Not Production

Training an XGBoost classifier or transformer model inside a notebook is only the first milestone. Real users need predictable response times, strict input validation, clear disclaimers on data limitations, and maintainable deployment pipelines.

## Clean Production Architecture

1. **Unify Preprocessing**: Save encoders, scalers, and feature ordering alongside the model artifact so training and inference stay identical.
2. **Wrap in FastAPI**: Use Pydantic schemas to reject malformed requests before they touch the model.
3. **Log Responsibly**: Track latency, input drift, and errors without exposing private user payloads.
4. **Build Honest Interfaces**: Clearly label confidence bounds, demo datasets, or simulated inputs so users never mistake prototypes for guaranteed decisions.`,
    },
    {
      id: "blog-short-form-reels-strategy",
      slug: "short-form-reels-retention-framework",
      title: "Designing Short-Form Reels That Actually Hold Attention",
      excerpt:
        "Retention beats raw view counts. Explore hook framing, pacing rhythms, kinetic captions, and visual branding that turn Reels and Shorts into brand equity.",
      category: "Social Media",
      authorName: "Jyntra Editorial",
      readingTime: "4 min read",
      coverImage: "/images/blog-reels.svg",
      tags: ["Social Media", "Reels", "Video Editing"],
      featured: false,
      published: true,
      publishedAt: "2026-11-14T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## The First Two Seconds Decide Everything

Short-form feeds are brutally competitive. A strong visual change paired with an immediate, curiosity-driven hook prevents viewers from scrolling before your message lands.

## Four Elements of High-Craft Reels

- **Clear Visual Contrast**: Bold typography, intentional color grading, and uncluttered framing designed for 9:16 mobile screens.
- **Purposeful Pacing**: Cut dead air, sync transitions to sound cues, and change framing every few seconds when narrating complex points.
- **Readable Motion Captions**: Many viewers watch muted first—clean captions keep comprehension high without blocking subject focus.
- **Repeatable Brand Identity**: Consistent fonts, color accents, and end-cards turn occasional viewers into recognizing followers.`,
    },
    {
      id: "blog-ecommerce-cro",
      slug: "ecommerce-conversion-rate-checklist",
      title: "E-Commerce Conversion Audit: Fixes Before Spending More on Ads",
      excerpt:
        "Driving paid traffic to a leaky storefront wastes budget. Run through this practical checklist covering speed, product clarity, checkout friction, and trust.",
      category: "E-Commerce",
      authorName: "Jyntra Editorial",
      readingTime: "5 min read",
      coverImage: "/images/blog-ecommerce.svg",
      tags: ["E-Commerce", "Shopify", "CRO"],
      featured: false,
      published: true,
      publishedAt: "2026-11-05T09:00:00.000Z",
      createdAt: now,
      updatedAt: now,
      content: `## Fix the Bucket Before Pouring Water

Every extra second of mobile load time or confusing shipping policy quietly taxes your Meta and Google Ads budget. Conversion Rate Optimization (CRO) compounds every acquisition channel simultaneously.

## High-Impact Areas to Audit First

- **Product Page Clarity**: Show crisp imagery, clear pricing, honest delivery windows, sizing/material details, and FAQs right near the buy button.
- **Mobile Thumb ergonomics**: Ensure sticky add-to-cart controls, readable font sizes, and effortless drawer navigation.
- **Checkout Transparency**: Surface taxes, shipping thresholds, and payment methods early—surprise charges cause instant abandonment.
- **Structured SEO + Speed**: Optimize product images, clean duplicate collection URLs, and apply accurate Product schema for rich results.`,
    },
  ],
  team: [
    {
      id: "team-yashraj",
      slug: "yashraj-mishra",
      name: "Yashraj Mishra",
      designation: "Full-Stack & AI/ML Engineer",
      bio: "Focused on building full-stack web platforms, machine learning and NLP systems, Python backends, and practical business automation tools that turn complex workflows into dependable software.",
      skills: [
        "Full-Stack Development",
        "Web Development",
        "Machine Learning",
        "Deep Learning",
        "Natural Language Processing",
        "Artificial Intelligence",
        "Backend Engineering",
        "Business Automation",
      ],
      stack: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "FastAPI", "PyTorch", "XGBoost", "SQL", "Firestore"],
      email: "yashraj.mishra.dev@gmail.com",
      githubUrl: "https://github.com/Yashrajmshr",
      portfolioUrl: "https://portfolio-kveu.onrender.com",
      verified: true,
      published: true,
      order: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "team-sudhanshu",
      slug: "sudhanshu-verma",
      name: "Sudhanshu Verma",
      designation: "Senior Digital Marketing & SEO Executive",
      bio: "Senior Digital Marketing Executive, Senior SEO Executive, and Digital Creator specializing in search engine optimization, YouTube marketing & ads, Google Ads, Meta Ads, social media marketing, video production, and content creation.",
      skills: [
        "Search Engine Optimization (SEO)",
        "YouTube Marketing & Ads",
        "Google Ads",
        "Meta Ads",
        "Social Media Marketing",
        "Video Production",
        "Content Creation",
        "Digital Creator & Influencer Strategy",
      ],
      stack: ["Google Ads", "Meta Ads", "YouTube", "GA4", "Search Console", "Content Studio"],
      experience: "50+ websites across e-commerce, healthcare, automotive & education",
      email: "sudhanshuverma2993@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/sudhanshuverma1111/",
      portfolioUrl: "https://sudhanshu-portfolio1.onrender.com/",
      verified: true,
      published: true,
      order: 2,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "team-chndraknt",
      slug: "chandrakant-verma",
      name: "Chandrakant Verma",
      designation: "Website Developer",
      bio: "Website developer based in Ghaziabad, Uttar Pradesh, India. Designs and builds clear, fast, mobile-friendly websites for doctors, hospitals, cancer care specialists, and growing businesses across India and the UK.",
      skills: [
        "Responsive Web Design",
        "Healthcare Websites",
        "Corporate & Business Websites",
        "Fast-Loading Optimization",
        "Mobile-Friendly UI",
        "Launch & Ongoing Support",
      ],
      stack: ["HTML", "CSS", "JavaScript", "Responsive UI", "Domain & Hosting"],
      experience: "70+ healthcare & business websites across India and the UK",
      email: "vermachandrakant735@gmail.com",
      linkedinUrl: "https://www.linkedin.com/in/chandrakant-verma-5a5710117/",
      portfolioUrl: "https://portfolio-chandrakant-verma.onrender.com/",
      verified: true,
      published: true,
      order: 3,
      createdAt: now,
      updatedAt: now,
    },
  ],
  services: [
    {
      id: "srv-web",
      slug: "website-development",
      title: "Website Development",
      category: "Engineering",
      shortDescription: "Custom websites, e-commerce stores, Shopify, WordPress, ERP/CRM platforms, and AI automation.",
      fullDescription: "High-speed, conversion-focused websites and full-stack web applications engineered for reliability, SEO, and visual distinction.",
      icon: "Globe",
      routePath: "/services/website-development",
      image: "/images/srv-web.svg",
      order: 1,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-app",
      slug: "app-development",
      title: "App Development",
      category: "Engineering",
      shortDescription: "Android, iOS, Flutter, React Native, enterprise, e-commerce, and AI-powered mobile applications.",
      fullDescription: "Cross-platform and native mobile experiences crafted for fluid motion, clean API integration, and scalable deployment.",
      icon: "Smartphone",
      routePath: "/services/app-development",
      image: "/images/srv-app.svg",
      order: 2,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-dm",
      slug: "digital-marketing",
      title: "Digital Marketing",
      category: "Growth",
      shortDescription: "Full-funnel strategy combining search, paid media, content, WhatsApp, email, and CRO.",
      fullDescription: "Connected growth systems built to generate qualified demand, tighten conversion funnels, and report honest metrics.",
      icon: "TrendingUp",
      routePath: "/services/digital-marketing",
      image: "/images/srv-dm.svg",
      order: 3,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-smm",
      slug: "social-media-marketing",
      title: "Social Media Marketing",
      category: "Growth",
      shortDescription: "Content systems, Reels, community management, branding, influencer & UGC marketing.",
      fullDescription: "Editorial storytelling across Instagram, Facebook, LinkedIn, YouTube, Pinterest, and X built for sustained attention.",
      icon: "Share2",
      routePath: "/services/social-media-marketing",
      image: "/images/srv-smm.svg",
      order: 4,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-seo",
      slug: "seo",
      title: "Search Engine Optimization",
      category: "Growth",
      shortDescription: "On-page, off-page, technical, local, e-commerce, international, and AI SEO (AEO & GEO).",
      fullDescription: "Ethical, engineering-led search optimization preparing your brand for classic SERPs and AI answer engines alike.",
      icon: "Search",
      routePath: "/services/seo",
      image: "/images/srv-seo.svg",
      order: 5,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-gads",
      slug: "google-ads",
      title: "Google Ads Management",
      category: "Paid Media",
      shortDescription: "Search, Display, YouTube, Shopping, Performance Max, and conversion tracking.",
      fullDescription: "Intent-driven Google Ads campaigns built around negative keywords, crisp ad copy, clean attribution, and disciplined pacing.",
      icon: "Target",
      routePath: "/services/google-ads",
      image: "/images/srv-gads.svg",
      order: 6,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-mads",
      slug: "meta-ads",
      title: "Meta Ads Management",
      category: "Paid Media",
      shortDescription: "Facebook & Instagram ads, Pixel + Conversions API, A/B testing, and retargeting.",
      fullDescription: "Creative-first paid social campaigns paired with reliable server-side tracking and continuous CPL/CPA/ROAS testing.",
      icon: "Layers",
      routePath: "/services/meta-ads",
      image: "/images/srv-mads.svg",
      order: 7,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "srv-video",
      slug: "video-editing",
      title: "Video Editing",
      category: "Creative",
      shortDescription: "Cinematic editing, Reels, YouTube Shorts, motion graphics, color grading, VFX & AI video.",
      fullDescription: "Sharp visual storytelling engineered for social retention, product launches, brand films, and podcasts.",
      icon: "Film",
      routePath: "/services/video-editing",
      image: "/images/srv-video.svg",
      order: 8,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
  ],
  media: [
    { id: "med-1", title: "Attendify Visual", url: "/images/proj-attendify.svg", type: "image", alt: "Attendify smart QR attendance project artwork", category: "Portfolio", createdAt: now },
    { id: "med-2", title: "Space & Ladder Visual", url: "/images/proj-space-ladder.svg", type: "image", alt: "Space & Ladder modular kitchen configurator artwork", category: "Portfolio", createdAt: now },
    { id: "med-3", title: "Aashima ERP Visual", url: "/images/proj-aashima-erp.svg", type: "image", alt: "Aashima ERP boutique platform artwork", category: "Portfolio", createdAt: now },
    { id: "med-4", title: "Beemer Visual", url: "/images/proj-beemer.svg", type: "image", alt: "Beemer offline QR transfer artwork", category: "Portfolio", createdAt: now },
    { id: "med-5", title: "Legal Document Summarizer", url: "/images/proj-legal-nlp.svg", type: "image", alt: "Legal Document Summarizer NLP artwork", category: "Portfolio", createdAt: now },
    { id: "med-6", title: "Accident Severity ML", url: "/images/proj-accident-ml.svg", type: "image", alt: "Accident Severity Prediction ML artwork", category: "Portfolio", createdAt: now },
    { id: "med-7", title: "House Price Prediction", url: "/images/proj-house-ml.svg", type: "image", alt: "House Price Prediction ML artwork", category: "Portfolio", createdAt: now },
  ],
  content: [
    { id: "cnt-hero-title", key: "hero.tagline", value: "WE BUILD BRANDS THAT MOVE.", section: "Homepage Hero", updatedAt: now },
    { id: "cnt-hero-desc", key: "hero.description", value: "Jyntra brings technology, creativity and performance marketing together to build digital products and campaigns that help businesses grow.", section: "Homepage Hero", updatedAt: now },
    { id: "cnt-ticker", key: "topbar.ticker", value: "Full-Stack Web & Mobile Apps  •  AI & Business Automation  •  SEO, AEO & GEO  •  Google & Meta Ads  •  Creative Video Production  •  Open for New Projects", section: "Top Bar", updatedAt: now },
    { id: "cnt-contact-heading", key: "contact.heading", value: "Have an idea? Let's build something extraordinary.", section: "Contact CTA", updatedAt: now },
  ],
  seo: [
    { id: "seo-home", route: "/", title: "Jyntra — We Build Brands That Move | Tech, AI & Digital Marketing", description: "Jyntra combines full-stack software development, AI automation, digital marketing, SEO (AEO & GEO), paid ads, and creative video production.", updatedAt: now },
    { id: "seo-services", route: "/services", title: "Services | Jyntra", description: "Explore website development, app development, AI automation, SEO, social media marketing, Google Ads, Meta Ads, and video editing services.", updatedAt: now },
    { id: "seo-portfolio", route: "/portfolio", title: "Portfolio & Case Studies | Jyntra", description: "Real software engineering, AI, machine learning, and automation projects from Yashraj Mishra's team portfolio.", updatedAt: now },
    { id: "seo-blogs", route: "/blogs", title: "Insights & Blog | Jyntra", description: "Original articles on AI, machine learning, Next.js web development, SEO/AEO/GEO, digital marketing, and business automation.", updatedAt: now },
    { id: "seo-contact", route: "/contact", title: "Start a Project | Contact Jyntra", description: "Share your project brief with Jyntra for web apps, mobile apps, AI automation, SEO, paid ads, or creative production.", updatedAt: now },
  ],
  testimonials: [],
  clientLogos: [],
};
