"""
Single source of truth for all portfolio content.

Edit the dictionaries and lists below to update text, links, or projects.
Set missing optional values (such as GitHub links or photo_url) to None.
Never put placeholder strings like "TODO" or "[ADD ...]" inside string values;
use Python `# TODO` comments instead so the API never outputs placeholders.
"""

# Phone numbers are kept separate from CONTENT so they are never returned by
# GET /api/content/. They are served exclusively by POST /api/contact/phone/.
PHONE_NUMBERS: list[str] = [
    "01324535125",
    "01885785311",
]

CONTENT: dict[str, object] = {
    "profile": {
        "name": "Mohammad Muntasir Haque",
        "monogram": "MH",
        "headline": "Computer Science & Engineering | Lecturer/Contractual Lecturer/RA/TA Candidate | Software Developer",
        "intro": (
            "CSE graduate from BRAC University (CGPA 3.95/4.00) and M.Sc. in CSE "
            "student at MIST, combining undergraduate teaching support, machine "
            "learning research, and practical software development."
        ),
        "open_to": (
            "Open to: part-time / contractual lecturer roles in CSE, and "
            "entry-level software roles."
        ),
        "location": "Dhaka, Bangladesh",
        "email": "muntasirhaque0@gmail.com",
        "linkedin": "https://www.linkedin.com/in/muntasir2727",
        "github": "https://github.com/mdmuntasir27",
        # TODO: Place your photo in frontend/public/ (e.g. "profile.jpg") and set photo_url to "/profile.jpg"
        "photo_url": None,
        "quick_facts": [
            "M.Sc. CSE at MIST",
            "CGPA 3.95/4.00 at BRAC University",
        ],
        "languages": [
            {"name": "Bangla", "proficiency": "Native"},
            {"name": "English", "proficiency": "Professional"},
            {"name": "Hindi", "proficiency": "Proficient"},
        ],
    },
    "about": (
        "CSE graduate from BRAC University (CGPA 3.95/4.00; HSC and SSC GPA "
        "5.00/5.00), currently pursuing an M.Sc. in CSE at MIST. One year of "
        "undergraduate teaching support as a CSE110 Student Tutor (programming "
        "instruction, lab supervision, assessment, academic feedback, progress "
        "monitoring). Research experience in deep reinforcement learning, graph "
        "neural networks and transformer-based models, backed by practical "
        "software development (REST APIs, databases, requirements analysis, "
        "technical documentation)."
    ),
    "teaching": {
        "role": "Student Tutor",
        "course": "CSE110",
        "institution": "BRAC University",
        "period": "Jun 2024 - May 2025",
        "bullets": [
            (
                "Supported undergraduate instruction in programming fundamentals, "
                "debugging, problem decomposition and core computing concepts."
            ),
            (
                "Supervised lab activities, clarified technical instructions, "
                "facilitated hands-on learning, maintained an effective learning "
                "environment."
            ),
            (
                "Evaluated lab quizzes and code submissions, supported accurate "
                "marks processing, gave structured academic feedback."
            ),
            (
                "Monitored student progress and reported performance trends, "
                "common difficulties and improvement needs to lab and theory "
                "instructors."
            ),
            (
                "Explained concepts to students with different levels of "
                "preparation; encouraged independent problem-solving and "
                "collaboration."
            ),
        ],
        "courses_can_teach": [
            "Programming Fundamentals",
            "Python, Java and C",
            "Object-Oriented Programming",
            "Data Structures and Algorithms",
            "Database Systems and SQL",
            "Web Application Development and REST APIs",
            "Software Engineering",
            "Introductory AI and Machine Learning",
        ],
        "academic_capabilities": [
            "Lab supervision",
            "Assessment checking",
            "Academic feedback",
            "Student mentoring",
            "Research-project support",
            "Technical documentation",
            "Stakeholder communication",
            "Hands-on software demonstrations",
        ],
        # DRAFT: Review and rewrite this teaching philosophy in your own words.
        "teaching_philosophy": (
            "I believe introductory computer science is learned best through "
            "hands-on practice rather than passive observation. In lab sessions, "
            "I focus on breaking problems into manageable steps, clarifying "
            "technical instructions, and helping students debug their own code "
            "instead of giving away answers. Because students arrive with "
            "different levels of preparation, I adapt explanations to meet each "
            "learner where they are while encouraging independent problem-solving "
            "and thoughtful collaboration. Regular assessment checking, structured "
            "feedback, and close monitoring of student progress allow me to spot "
            "recurring difficulties early and share actionable observations with "
            "course instructors so the whole class can improve together."
        ),
    },
    "research": {
        "items": [
            {
                "id": "drl-portfolio",
                "title": "Dynamic Portfolio Management using Deep Reinforcement Learning",
                "label": "Undergraduate thesis",
                "institution": "BRAC University",
                "problem": (
                    "Automated portfolio allocation over historical S&P 500 "
                    "time-series data and technical indicators under market "
                    "volatility and drawdown constraints."
                ),
                "approach": (
                    "Built a custom RL environment modeling cash, holdings, "
                    "prices, and market signals with momentum, trend-following, "
                    "and risk-aware features. Integrated an attention-based feature "
                    "extractor and a reward function balancing return, volatility, "
                    "and drawdown, trained with Proximal Policy Optimization (PPO)."
                ),
                "evaluation": (
                    "Evaluated annual return, cumulative return, volatility, "
                    "Sharpe ratio, maximum drawdown, and Calmar ratio."
                ),
                "stack": ["Python", "PyTorch"],
                # TODO: Add GitHub repository URL when ready
                "github_url": None,
            },
            {
                "id": "gnn-bert-music",
                "title": "GNN-Based BERT for Understanding Context from Music",
                "label": "Research project",
                "institution": None,
                "problem": (
                    "Multi-label music tagging requiring joint modeling of local "
                    "and recurring audio segment structure alongside contextual "
                    "text representations on a 500-track MagnaTagATune subset."
                ),
                "approach": (
                    "Represented each track as a segment-similarity graph with "
                    "temporal and recurrence edges. Built vanilla and "
                    "relation-aware GraphSAGE encoders with a learned gating "
                    "mechanism, fusing graph and DistilBERT text representations "
                    "via cross-attention."
                ),
                "evaluation": (
                    "Compared against CNN mel-spectrogram and BERT-only baselines "
                    "using Macro-F1, Micro-F1, and AUC-PR across three random "
                    "seeds, with label-leakage checks and ablation studies."
                ),
                "stack": ["Python", "GraphSAGE", "DistilBERT", "GNN", "BERT"],
                # TODO: Add GitHub repository URL when ready
                "github_url": None,
            },
        ],
        "interests": [
            "Networking",
            "Software Engineering",
            "Cybersecurity",
            "AI/ML",
            "Deep Reinforcement Learning",
            "Graph Neural Networks",
            "NLP",
            "Data-Driven Decision Systems",
            "Educational Technology",
        ],
    },
    "projects": [
        {
            "id": "drl-portfolio",
            "title": "Dynamic Portfolio Management using Deep Reinforcement Learning",
            "category": "Research",
            "label": "Undergraduate thesis",
            "featured": True,
            "summary": (
                "Deep RL system for automated portfolio management on S&P 500 "
                "time-series data using a custom market environment, "
                "attention-based feature extractor, and PPO."
            ),
            "highlights": [
                "Custom environment tracking cash, holdings, prices, and technical indicators",
                "Reward formulation balancing return, volatility, and drawdown",
                "Evaluated across return, volatility, Sharpe, max drawdown, and Calmar metrics",
            ],
            "tech": ["Python", "PyTorch", "PPO"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "gnn-bert-music",
            "title": "GNN-Based BERT for Understanding Context from Music",
            "category": "Research",
            "label": "Research project",
            "featured": True,
            "summary": (
                "Hybrid DistilBERT and GraphSAGE pipeline for multi-label music "
                "tagging on a 500-track MagnaTagATune subset."
            ),
            "highlights": [
                "Segment-similarity track graphs with temporal and recurrence edges",
                "Relation-aware GraphSAGE with learned gating and cross-attention fusion",
                "Evaluated with Macro-F1, Micro-F1, AUC-PR, leakage checks, and ablations",
            ],
            "tech": ["Python", "GraphSAGE", "DistilBERT", "GNN"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "ucb-audit-app",
            "title": "UCB Internal Audit Task Management Web Application",
            "category": "Full-stack",
            "label": "Industry internship project",
            "featured": True,
            "summary": (
                "Secure internal web application at United Commercial Bank PLC "
                "for audit task assignment, tracking, monitoring, and status reporting."
            ),
            "highlights": [
                "Requirements gathered from department heads and operational staff",
                "Workflow mapping, bottleneck identification, and functional documentation",
                "Built with TypeScript, Node.js, Next.js, and SQLite with PostgreSQL planning",
            ],
            "tech": ["TypeScript", "Next.js", "Node.js", "SQLite", "PostgreSQL"],
            "live_url": None,
            # TODO: Internal/private work; set GitHub URL only if a public mirror exists
            "github_url": None,
        },
        {
            "id": "ruffy-world",
            "title": "Ruffy World — Pet Adoption Platform",
            "category": "Full-stack",
            "label": "Web application",
            "featured": True,
            "summary": (
                "Deployed Django web application for pet adoption with multi-criteria "
                "search, filtering, and individual pet detail views."
            ),
            "highlights": [
                "Search and filter by name, breed, animal type, gender, location, and status",
                "Individual pet-detail pages displaying breed, age, location, and availability",
            ],
            "tech": ["Django", "Python", "HTML5", "CSS3"],
            "live_url": "https://ruffy-world.vercel.app/",
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "healopharm",
            "title": "HealoPharm 1.0 and 2.0",
            "category": "Full-stack",
            "label": "Academic project",
            "featured": True,
            "summary": (
                "Healthcare management platform initially built in PHP/MySQL and "
                "subsequently rebuilt with the MERN stack."
            ),
            "highlights": [
                "Role-based workflows for patient, doctor, and admin users",
                "Appointments, digital prescriptions, receipts, and access control",
            ],
            "tech": ["MongoDB", "Express", "React", "Node.js", "PHP", "MySQL"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "asta-tech-api",
            "title": "Asta Tech Mini E-commerce REST API",
            "category": "Backend & APIs",
            "label": "Backend project",
            "featured": True,
            "summary": (
                "Django REST Framework API for e-commerce catalog, order, and "
                "review workflows."
            ),
            "highlights": [
                "Token authentication and category/product CRUD operations",
                "Search, filtering, ordering, pagination, stock validation, order creation, and reviews",
            ],
            "tech": ["Django", "Django REST Framework", "Python"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "blood-donation",
            "title": "Blood Donation Management System",
            "category": "Full-stack",
            "label": "Academic project",
            "featured": False,
            "summary": (
                "Web system managing donor profiles, emergency blood requests, "
                "search, and validation rules."
            ),
            "highlights": [
                "Donor profile management and emergency request workflows",
                "Search capabilities with input and business validation rules",
            ],
            "tech": ["Web", "SQL"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "single-vendor-ecommerce",
            "title": "Single Vendor E-commerce Website",
            "category": "Full-stack",
            "label": "Academic project",
            "featured": False,
            "summary": (
                "Storefront web application featuring product catalog browsing, "
                "filtering, sorting, product details, and a shopping cart."
            ),
            "highlights": [
                "Product catalog with filtering, sorting, and detail views",
                "Shopping cart workflow",
            ],
            "tech": ["HTML5", "CSS3", "JavaScript", "SQL"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "ai-job-tracker",
            "title": "AI Integrated Job Application Tracker",
            "category": "Full-stack",
            "label": "Software project",
            "featured": False,
            "summary": (
                "Full-stack application tracking job pipelines with relational "
                "data modeling, per-user isolation, and AI-assisted description analysis."
            ),
            "highlights": [
                "Application pipeline and interview scheduling",
                "Relational data modeling with per-user data isolation",
                "AI-assisted job-description analysis",
            ],
            "tech": ["TypeScript", "SQL", "AI-assisted Analysis"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "expense-bank-tracker",
            "title": "Personal Expense Tracker and Bank Account Transaction Management System",
            "category": "Full-stack",
            "label": "Software project",
            "featured": False,
            "summary": (
                "Financial tracking system supporting CRUD workflows, dashboards, "
                "CSV export, category visualizations, and data-integrity checks."
            ),
            "highlights": [
                "CRUD workflows, validation, and CSV export",
                "Dashboards, category visualizations, balances, and transaction history",
                "Data-integrity handling across account transactions",
            ],
            "tech": ["Python", "SQL", "Data Visualization"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
        {
            "id": "compiler-systems",
            "title": "Compiler Design Lab Assignments and Student Marks Management System",
            "category": "Systems",
            "label": "Academic project",
            "featured": False,
            "summary": (
                "Systems-level academic work covering lexical analysis, parsing, "
                "and low-level assembly programming."
            ),
            "highlights": [
                "Lexical analysis and parsing implemented with Lex/Yacc",
                "Low-level assembly programming for student marks management",
            ],
            "tech": ["Lex/Yacc", "C", "Assembly"],
            "live_url": None,
            # TODO: Add GitHub repository URL when ready
            "github_url": None,
        },
    ],
    "experience": [
        {
            "role": "Process Re-engineering Intern",
            "organization": "United Commercial Bank (UCB) PLC",
            "location": "Dhaka",
            "period": "Feb 2026 - May 2026",
            "bullets": [
                (
                    "Contributed to a secure internal web application for audit "
                    "task assignment, tracking, monitoring and status reporting."
                ),
                (
                    "Gathered requirements from department heads and operational "
                    "staff, mapped workflows, identified bottlenecks, translated "
                    "needs into functional requirements."
                ),
                (
                    "Supported development with TypeScript, Node.js, Next.js and "
                    "SQLite, with PostgreSQL deployment planning."
                ),
                (
                    "Prepared functional documentation and data-flow notes; "
                    "collaborated with technical and non-technical stakeholders "
                    "through development, testing and handover."
                ),
            ],
        },
    ],
    "education": [
        {
            "degree": "M.Sc. in Computer Science & Engineering (CSE)",
            "institution": "Military Institute of Science and Technology (MIST)",
            "location": "Dhaka",
            "period": "Oct 2026 - Present",
            "status": "Ongoing",
            "grade": None,
        },
        {
            "degree": "B.Sc. in Computer Science & Engineering (CSE)",
            "institution": "BRAC University",
            "location": "Dhaka",
            "period": "Oct 2021 - Oct 2025",
            "status": "Completed",
            "grade": "CGPA 3.95/4.00",
        },
        {
            "degree": "Higher Secondary Certificate (HSC)",
            "institution": "Rajuk Uttara Model College",
            "location": "Dhaka",
            "period": "2018 - 2020",
            "status": "Completed",
            "grade": "GPA 5.00/5.00",
        },
        {
            "degree": "Secondary School Certificate (SSC)",
            "institution": "Rajuk Uttara Model College",
            "location": "Dhaka",
            "period": "2016 - 2018",
            "status": "Completed",
            "grade": "GPA 5.00/5.00",
        },
    ],
    "skills": [
        {
            "group": "Programming",
            "items": [
                "Python",
                "Java",
                "C",
                "JavaScript",
                "TypeScript",
                "PHP",
                "SQL",
                "Assembly",
                "HTML5",
                "CSS3",
            ],
        },
        {
            "group": "Backend & APIs",
            "items": [
                "Django",
                "Django REST Framework",
                "Node.js",
                "Express",
                "REST API design",
                "Authentication",
                "CRUD",
                "Validation",
                "Pagination",
                "Filtering",
            ],
        },
        {
            "group": "Frontend & Full-stack",
            "items": [
                "React",
                "Next.js",
                "Bootstrap 5",
                "MERN Stack",
            ],
        },
        {
            "group": "Databases",
            "items": [
                "MySQL",
                "MongoDB",
                "SQLite",
                "PostgreSQL (basic)",
            ],
        },
        {
            "group": "Tools",
            "items": [
                "Git",
                "GitHub",
                "Linux",
                "VS Code",
                "Microsoft Office",
                "LaTeX",
                "Lex/Yacc",
            ],
        },
        {
            "group": "AI & ML",
            "items": [
                "PyTorch",
                "TensorFlow",
                "Deep reinforcement learning",
                "PPO",
                "Graph neural networks",
                "BERT",
                "Feature engineering",
                "Data preprocessing",
                "Data visualization",
            ],
        },
        {
            "group": "Software Engineering",
            "items": [
                "OOP",
                "DSA",
                "SDLC",
                "Requirements analysis",
                "Workflow design",
                "Debugging",
                "Code review",
                "Testing",
                "Technical documentation",
            ],
        },
    ],
    "certifications": [
        {
            "title": "Complete Artificial Intelligence and Python Developer Course",
            "issuer": "Udemy",
        },
        {
            "title": "Python Django Full Stack Development",
            "issuer": "Udemy",
        },
        {
            "title": "Cyber Security Job Simulation",
            "issuer": "Deloitte / Forage",
        },
        {
            "title": "Basic Python Certificate",
            "issuer": "HackerRank",
        },
        {
            "title": "Basic Problem Solving in Python",
            "issuer": "HackerRank",
        },
        {
            "title": "Web Development Training",
            "issuer": "RS Activity (RS-60 Batch)",
        },
        {
            "title": "UCB Internship Completion Certificate",
            "issuer": "United Commercial Bank (UCB) PLC",
        },
        {
            "title": "Introduction to Cybersecurity",
            "issuer": "CISCO",
        },
    ],
}
