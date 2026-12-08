// Complete bespoke academic data for all 17 engineering branches at VEYRA University of Engineering & Technology
// Note: Marked as Prototype Demonstration Curriculum until officially accredited & verified by the institution.

function buildSemesters(code, coreSem3, coreSem4, coreSem5, coreSem6, coreSem7, coreSem8) {
  return [
    {
      semester: 1,
      title: 'Semester I — Engineering Foundations',
      subjects: [
        { code: `${code}101`, name: 'Engineering Mathematics I (Linear Algebra & Calculus)', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: `${code}102`, name: 'Engineering Physics & Quantum Materials', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: `${code}103`, name: 'Computational Problem Solving & Python', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: `${code}104`, name: 'Engineering Graphics & CAD Studio', credits: 3, type: 'Design Studio', labHours: 4 },
        { code: `${code}105`, name: 'Technical Communication & Engineering Ethics', credits: 2, type: 'Humanities', labHours: 0 },
        { code: `${code}106`, name: 'Innovation & Fabrication Workshop', credits: 3, type: 'Laboratory', labHours: 4 }
      ]
    },
    {
      semester: 2,
      title: 'Semester II — Applied Sciences & Systems',
      subjects: [
        { code: `${code}107`, name: 'Engineering Mathematics II (Differential Equations & Probability)', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: `${code}108`, name: 'Basic Electrical & Digital Electronics', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: `${code}109`, name: 'Data Structures & Algorithmic Thinking', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: `${code}110`, name: 'Engineering Chemistry & Sustainable Materials', credits: 3, type: 'Core Theory', labHours: 2 },
        { code: `${code}111`, name: 'Design Thinking & Prototyping Lab', credits: 3, type: 'Laboratory', labHours: 4 },
        { code: `${code}112`, name: 'Environmental Sustainability & Policy', credits: 2, type: 'Mandatory', labHours: 0 }
      ]
    },
    { semester: 3, title: 'Semester III — Core Discipline I', subjects: coreSem3 },
    { semester: 4, title: 'Semester IV — Core Discipline II', subjects: coreSem4 },
    { semester: 5, title: 'Semester V — Systems & Specialization', subjects: coreSem5 },
    { semester: 6, title: 'Semester VI — Advanced Engineering & Labs', subjects: coreSem6 },
    { semester: 7, title: 'Semester VII — Research, Electives & Industry Studio', subjects: coreSem7 },
    { semester: 8, title: 'Semester VIII — Capstone Thesis & Industry Immersion', subjects: coreSem8 }
  ];
}

const COMMON_CALENDAR = [
  { term: 'Odd Semester (Aug – Dec)', milestone: 'Registration, Course Add/Drop, Mid-Sem Assessments (Oct), Lab Evaluations (Nov), End-Sem Exams (Dec)' },
  { term: 'Winter Research & Internship Break (Dec – Jan)', milestone: 'Industry Micro-Internships, Winter Hackathons & Faculty-Led Research Sprints' },
  { term: 'Even Semester (Jan – May)', milestone: 'TechFest Annual Symposium (Feb), Mid-Sem Assessments (Mar), Project Expo (Apr), End-Sem Exams (May)' },
  { term: 'Summer Industry Immersion (Jun – Jul)', milestone: '8-Week Mandatory Industry Internship / Global Exchange Research Fellowship' }
];

export const DEPARTMENTS_DATA = [
  {
    slug: 'cse',
    code: 'CSE',
    name: 'Computer Science Engineering',
    shortName: 'CSE',
    heroImage: '/images/lab-ai-robotics.jpg',
    tagline: 'Architecting scalable software, distributed systems, and next-generation computing platforms.',
    introduction: 'The Department of Computer Science Engineering at VEYRA University combines rigorous theoretical foundations in algorithms, operating systems, and computer architecture with intensive full-stack, cloud-native, and systems engineering studio practice.',
    vision: 'To be a globally respected center of excellence in computing education, foundational research, and high-impact software innovation.',
    mission: [
      'Deliver a research-aligned curriculum balancing core computer science theory with production-grade systems engineering.',
      'Foster an entrepreneurial laboratory culture where students build resilient distributed, cloud, and AI-enabled software.',
      'Partner with global technology leaders to ensure graduates lead complex engineering teams with ethical clarity.'
    ],
    peos: [
      'PEO1: Design, verify, and deploy scalable software and computing infrastructures across global industries.',
      'PEO2: Pursue doctoral research, technical leadership, or deep-tech entrepreneurship.',
      'PEO3: Uphold engineering ethics, privacy-by-design, and lifelong technical mastery.'
    ],
    pos: [
      'PO1: Apply algorithmic complexity, discrete mathematics, and systems theory to engineering problems.',
      'PO2: Architect distributed cloud platforms, compilers, databases, and secure software lifecycles.',
      'PO3: Collaborate effectively in multidisciplinary agile engineering teams.'
    ],
    learningOpportunities: [
      'High-Performance Computing & Cloud Architecture Studio',
      'Annual 48-Hour VEYRA CodeForge Global Hackathon',
      'Open-Source Systems & Kernel Contribution Track',
      'Undergraduate Research Assistantships from Semester 4'
    ],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 75% aggregate) + VEYRA-EET / National Engineering Entrance Score.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard, and personal technical interaction for merit scholarships.',
    labs: [
      { name: 'Distributed Systems & Cloud Computing Lab', image: '/images/lab-ai-robotics.jpg', equipment: '24-Node Kubernetes Blade Cluster, 10GbE Managed Fabric, Edge Gateways', software: 'Docker, Kubernetes, Terraform, Prometheus, Go, Rust', experiments: 'Consensus protocols (Raft), microservices fault injection, distributed key-value store', projects: 'Auto-scaling campus compute grid & real-time telemetry engine' },
      { name: 'Systems Architecture & Compiler Design Lab', image: '/images/lab-engineering.jpg', equipment: 'RISC-V FPGA Dev Kits, Multi-core Workstations, Logic Analyzers', software: 'LLVM, GCC, QEMU, Linux Kernel SDK, GDB', experiments: 'Custom RISC-V pipelined processor simulation, LLVM IR optimization passes', projects: 'Lightweight RTOS scheduler & domain-specific shader compiler' }
    ],
    projects: [
      { title: 'VeyraMesh Distributed Graph Engine', image: '/images/research-ai.jpg', description: 'A fault-tolerant in-memory graph processing engine written in Rust capable of sub-millisecond social and telemetry queries.', technologies: ['Rust', 'gRPC', 'Raft', 'React'] },
      { title: 'Zero-Latency Collaborative IDE', image: '/images/lab-ai-robotics.jpg', description: 'CRDT-powered multi-user cloud coding workspace with sandboxed container execution.', technologies: ['TypeScript', 'WebAssembly', 'Docker', 'CRDT'] }
    ],
    careers: {
      paths: ['Principal Software Engineer', 'Distributed Systems Architect', 'Cloud Infrastructure Engineer', 'Compiler & Kernel Engineer', 'Full-Stack Tech Lead'],
      sectors: ['Cloud Hyperscalers', 'FinTech & Quant Trading', 'Enterprise SaaS', 'Semiconductor & Systems', 'Deep-Tech Startups'],
      internships: 'Mandatory 8-week summer internship after Semester 6 + optional 6-month Semester 8 industry residency.',
      skills: ['Data Structures & Algorithms', 'System Design', 'C++ / Rust / Go / TypeScript', 'Cloud & DevOps', 'Database Internals'],
      higherEd: 'MS / PhD in Computer Science at global research universities, MBA in Tech Management.'
    },
    news: [
      { date: '18 Apr 2026', type: 'Hackathon', title: 'CSE Team Wins Grand Prize at National Distributed Systems Challenge' },
      { date: '04 Apr 2026', type: 'Workshop', title: '3-Day Hands-On Workshop on Rust Systems Programming & WebAssembly' },
      { date: '22 Mar 2026', type: 'Research', title: 'New Grant Awarded for Low-Power Edge Compiler Optimization' }
    ],
    placement: { eligible: 180, placed: 173, pct: 96.1, avg: 16.8, highest: 45.0, median: 14.5, internships: 162, companies: 78 },
    semesters: buildSemesters('CSE',
      [
        { code: 'CSE201', name: 'Discrete Mathematics & Graph Theory', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CSE202', name: 'Object-Oriented Systems & Software Design', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CSE203', name: 'Computer Organization & Architecture', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE204', name: 'Database Management Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CSE205', name: 'Formal Languages & Automata Theory', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'CSE206', name: 'Design & Analysis of Algorithms', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE207', name: 'Operating Systems & Kernel Internals', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CSE208', name: 'Computer Networks & Internet Protocols', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE209', name: 'Software Engineering & Agile Practice', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CSE210', name: 'Probability & Statistical Computing', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'CSE301', name: 'Compiler Design & Language Runtimes', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE302', name: 'Distributed Systems & Microservices', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CSE303', name: 'Foundations of Artificial Intelligence', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CSE304', name: 'Information & Network Security', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE305', name: 'Full-Stack Web & Cloud Studio', credits: 4, type: 'Laboratory', labHours: 4 }
      ],
      [
        { code: 'CSE306', name: 'Cloud-Native Architecture & DevOps', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CSE307', name: 'High-Performance Parallel Computing', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CSE308', name: 'Machine Learning Engineering', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CSE309', name: 'Advanced Database Internals & NoSQL', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CSE310', name: 'Mini Project & Research Seminar', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'CSE401', name: 'Quantum Computing Algorithms', credits: 4, type: 'Elective', labHours: 0 },
        { code: 'CSE402', name: 'Large-Scale System Design Studio', credits: 4, type: 'Core Studio', labHours: 4 },
        { code: 'CSE403', name: 'Blockchain & Cryptographic Ledgers', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CSE404', name: 'Capstone Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'CSE405', name: 'Capstone Engineering Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'CSE406', name: '6-Month Industry Residency / Research Fellowship', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'ai-ml',
    code: 'AIML',
    name: 'Artificial Intelligence and Machine Learning',
    shortName: 'AI & ML',
    heroImage: '/images/research-ai.jpg',
    tagline: 'Pioneering foundation models, autonomous intelligence, and ethical machine learning systems.',
    introduction: 'The Department of Artificial Intelligence and Machine Learning equips engineers with deep mathematical command over statistical learning, deep neural architectures, reinforcement learning, computer vision, and production MLOps on dedicated GPU compute clusters.',
    vision: 'To lead transformative AI research and cultivate engineers who build trustworthy, human-centered intelligent systems.',
    mission: [
      'Provide rigorous grounding in linear algebra, optimization, probabilistic modeling, and deep learning theory.',
      'Give every undergraduate hands-on access to multi-GPU supercomputing labs and real-world multimodal datasets.',
      'Embed AI safety, interpretability, and fairness into every stage of model design and deployment.'
    ],
    peos: [
      'PEO1: Architect and train production-scale machine learning, NLP, and computer vision models.',
      'PEO2: Advance state-of-the-art AI through peer-reviewed research and patented algorithms.',
      'PEO3: Champion responsible, auditable, and energy-efficient artificial intelligence.'
    ],
    pos: [
      'PO1: Formulate complex perception, reasoning, and decision problems using probabilistic and neural methods.',
      'PO2: Build end-to-end MLOps pipelines with reproducible training, evaluation, and low-latency inference.',
      'PO3: Evaluate algorithmic bias, robustness, and alignment across safety-critical deployments.'
    ],
    learningOpportunities: [
      'Dedicated NVIDIA-Class GPU Supercomputing Lab Access',
      'Multimodal LLM & Autonomous Agents Research Track',
      'AI Safety & Alignment Reading Group',
      'Industry Co-Sponsored Capstone AI Challenges'
    ],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 75% aggregate) + VEYRA-EET / National Entrance Score.',
    admissionRequirements: 'Online application, academic records, entrance exam rank, and optional portfolio of coding/AI projects.',
    labs: [
      { name: 'Neural Supercomputing & Deep Learning Lab', image: '/images/lab-ai-robotics.jpg', equipment: 'Multi-GPU Compute Nodes, High-Speed NVMe Fabric, Edge AI Jetson Clusters', software: 'PyTorch, JAX, CUDA, Hugging Face, Ray, MLflow', experiments: 'Transformer fine-tuning, diffusion model sampling, quantized edge inference', projects: 'Multilingual campus academic assistant & medical imaging diagnostics' },
      { name: 'Computer Vision & Autonomous Perception Lab', image: '/images/research-ai.jpg', equipment: 'Stereo Depth Cameras, LiDAR Scanners, Motion Capture Rig', software: 'OpenCV, ROS2, Isaac Sim, TensorRT', experiments: '3D SLAM reconstruction, real-time object tracking, visual-inertial odometry', projects: 'Autonomous indoor campus delivery rover' }
    ],
    projects: [
      { title: 'VeyraVision Diagnostic Pathology Suite', image: '/images/research-ai.jpg', description: 'Explainable vision transformer pipeline assisting radiologists with calibrated uncertainty maps.', technologies: ['PyTorch', 'ViT', 'FastAPI', 'ONNX'] },
      { title: 'Reinforcement Learning Smart Microgrid Controller', image: '/images/lab-ai-robotics.jpg', description: 'Multi-agent RL controller optimizing solar storage and campus HVAC energy load by 24%.', technologies: ['JAX', 'RLlib', 'Python', 'MQTT'] }
    ],
    careers: {
      paths: ['Machine Learning Engineer', 'AI Research Scientist', 'LLM & Generative AI Architect', 'Computer Vision Engineer', 'MLOps Platform Lead'],
      sectors: ['AI Research Labs', 'Autonomous Vehicles & Robotics', 'Healthcare AI', 'Quantitative Finance', 'Enterprise Intelligence'],
      internships: 'Research internships with partner AI labs and product engineering teams starting Semester 5.',
      skills: ['PyTorch / JAX', 'Linear Algebra & Optimization', 'Transformers & LLMs', 'Reinforcement Learning', 'Distributed GPU Training'],
      higherEd: 'MS / PhD in Machine Learning, Robotics, or Computational Neuroscience.'
    },
    news: [
      { date: '21 Apr 2026', type: 'Research', title: 'AI & ML Lab Publishes Paper on Sparse Attention for Edge Devices' },
      { date: '10 Apr 2026', type: 'Symposium', title: 'Annual VEYRA Summit on Generative AI & Responsible Alignment' },
      { date: '28 Mar 2026', type: 'Hackathon', title: '200+ Students Compete in Multimodal Agent Buildathon' }
    ],
    placement: { eligible: 150, placed: 145, pct: 96.7, avg: 18.2, highest: 45.0, median: 15.8, internships: 142, companies: 72 },
    semesters: buildSemesters('AIML',
      [
        { code: 'AIML201', name: 'Linear Algebra & Matrix Computations for AI', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AIML202', name: 'Probability, Bayesian Inference & Statistics', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'AIML203', name: 'Data Structures & Graph Algorithms', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML204', name: 'Foundations of Artificial Intelligence & Search', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AIML205', name: 'Database Systems & Vector Indexing', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'AIML206', name: 'Statistical Machine Learning', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML207', name: 'Convex Optimization & Numerical Methods', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AIML208', name: 'Operating Systems & GPU Architecture', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AIML209', name: 'Feature Engineering & Data Pipelines', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML210', name: 'Cognitive Computing & Knowledge Graphs', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'AIML301', name: 'Deep Learning & Neural Architectures', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML302', name: 'Natural Language Processing & Transformers', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML303', name: 'Computer Vision & 3D Perception', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML304', name: 'Reinforcement Learning & Sequential Decision Making', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AIML305', name: 'AI Ethics, Governance & Explainability', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'AIML306', name: 'Generative AI, Diffusion & Foundation Models', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML307', name: 'MLOps, Model Serving & Edge Quantization', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML308', name: 'Multi-Agent Systems & Tool-Using Agents', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIML309', name: 'Speech Processing & Multimodal Fusion', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIML310', name: 'AI Research Studio & Paper Reproduction', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'AIML401', name: 'AI Safety, Red-Teaming & Alignment', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIML402', name: 'Distributed Training at Scale (CUDA/NCCL)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIML403', name: 'Graph Neural Networks & Geometric Deep Learning', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIML404', name: 'Capstone AI Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'AIML405', name: 'Capstone AI Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'AIML406', name: 'Industry AI Residency / Research Fellowship', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'ai-ds',
    code: 'AIDS',
    name: 'Artificial Intelligence and Data Science',
    shortName: 'AI & DS',
    heroImage: '/images/lab-ai-robotics.jpg',
    tagline: 'Transforming petabyte-scale data into strategic intelligence, predictive models, and real-time decisions.',
    introduction: 'The Department of Artificial Intelligence and Data Science bridges advanced statistical inference, big-data engineering, causal analytics, and applied AI to solve high-stakes problems across finance, climate science, genomics, and global supply chains.',
    vision: 'To cultivate analytical pioneers who convert complex real-world data into transparent, high-value scientific and business intelligence.',
    mission: [
      'Integrate mathematical statistics, distributed data engineering, and machine learning into a cohesive curriculum.',
      'Train students on real-time streaming pipelines, lakehouse architectures, and causal inference frameworks.',
      'Promote ethical data stewardship, privacy-preserving analytics, and visual storytelling.'
    ],
    peos: [
      'PEO1: Engineer resilient big-data platforms and predictive analytics solutions.',
      'PEO2: Lead data-driven strategy and quantitative research in global organizations.',
      'PEO3: Practice rigorous statistical validation and responsible data governance.'
    ],
    pos: [
      'PO1: Apply multivariate statistics, econometrics, and Bayesian modeling to real-world datasets.',
      'PO2: Design scalable ETL, streaming, and warehouse systems using modern cloud data stacks.',
      'PO3: Communicate quantitative insights through interactive executive visualizations.'
    ],
    learningOpportunities: [
      'Real-Time Financial & Climate Analytics Lab',
      'National DataThon & Kaggle Grandmaster Mentorship',
      'Privacy-Preserving Federated Analytics Track'
    ],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 75% aggregate) + VEYRA-EET / National Entrance Score.',
    admissionRequirements: 'Online application, 10+2 transcripts, and entrance test score.',
    labs: [
      { name: 'Big Data & Lakehouse Engineering Lab', image: '/images/lab-ai-robotics.jpg', equipment: 'High-Memory Analytics Cluster, Streaming Ingestion Nodes', software: 'Apache Spark, Kafka, Airflow, dbt, DuckDB, Snowflake SQL', experiments: 'Real-time clickstream anomaly detection, distributed SQL query tuning', projects: 'Smart city traffic & air-quality forecasting engine' },
      { name: 'Visual Analytics & Decision Intelligence Studio', image: '/images/campus-library.jpg', equipment: '4K Multi-Display Visualization Wall, Statistical Workstations', software: 'Python, R, D3.js, Tableau, PowerBI, Stan', experiments: 'Causal uplift modeling, A/B experimentation engines, geospatial dashboards', projects: 'National renewable grid demand visualizer' }
    ],
    projects: [
      { title: 'PulseStream Fraud Detection Engine', image: '/images/lab-ai-robotics.jpg', description: 'Sub-50ms Kafka + Spark streaming fraud detection pipeline with graph feature extraction.', technologies: ['Kafka', 'Spark', 'Python', 'XGBoost'] },
      { title: 'ClimateTwin Regional Yield Forecaster', image: '/images/campus-aerial.jpg', description: 'Satellite imagery + weather time-series fusion model predicting agricultural yields.', technologies: ['PyTorch', 'GeoPandas', 'dbt', 'React'] }
    ],
    careers: {
      paths: ['Data Scientist', 'Staff Data Engineer', 'Quantitative Analyst', 'Analytics Architect', 'Decision Intelligence Lead'],
      sectors: ['FinTech & Banking', 'E-Commerce & Retail', 'Healthcare Analytics', 'Climate & Energy', 'Management Consulting'],
      internships: 'Summer analytics & data engineering residencies with partner enterprises.',
      skills: ['SQL & Distributed Data', 'Statistical Inference', 'Apache Spark & Kafka', 'Causal Modeling', 'Python / R'],
      higherEd: 'MS in Data Science, Quantitative Finance, or Operations Research.'
    },
    news: [
      { date: '15 Apr 2026', type: 'Competition', title: 'AI & DS Undergraduates Rank Top 3 in Global Climate Data Challenge' },
      { date: '02 Apr 2026', type: 'Seminar', title: 'Guest Lecture on Causal Inference in Modern Tech Platforms' }
    ],
    placement: { eligible: 140, placed: 133, pct: 95.0, avg: 15.4, highest: 38.0, median: 13.6, internships: 128, companies: 65 },
    semesters: buildSemesters('AIDS',
      [
        { code: 'AIDS201', name: 'Probability Theory & Mathematical Statistics', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AIDS202', name: 'Data Structures & Scalable Algorithms', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS203', name: 'Relational Databases & Advanced SQL', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS204', name: 'Linear Algebra for Data Science', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AIDS205', name: 'Exploratory Data Analysis & Visualization', credits: 4, type: 'Core + Lab', labHours: 3 }
      ],
      [
        { code: 'AIDS206', name: 'Statistical Learning & Regression Modeling', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AIDS207', name: 'Data Warehousing & Lakehouse Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS208', name: 'Time-Series Analysis & Forecasting', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AIDS209', name: 'Discrete Optimization & Operations Research', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AIDS210', name: 'Data Privacy, Security & Compliance', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'AIDS301', name: 'Big Data Processing (Spark & Distributed Compute)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS302', name: 'Deep Learning for Structured & Unstructured Data', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS303', name: 'Real-Time Streaming Analytics (Kafka/Flink)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS304', name: 'Causal Inference & Experimental Design (A/B)', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'AIDS305', name: 'Information Retrieval & Recommendation Systems', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'AIDS306', name: 'Cloud Data Engineering & Orchestration', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AIDS307', name: 'Natural Language Analytics & Text Mining', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIDS308', name: 'Geospatial & Graph Analytics', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIDS309', name: 'Financial & Econometric Modeling', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIDS310', name: 'Data Science Capstone Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'AIDS401', name: 'Federated Learning & Differential Privacy', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AIDS402', name: 'Decision Intelligence & Executive Dashboards', credits: 4, type: 'Core Studio', labHours: 3 },
        { code: 'AIDS403', name: 'Capstone Data Product Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'AIDS404', name: 'Capstone Data Science Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'AIDS405', name: 'Industry Analytics Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'cybersecurity',
    code: 'CYB',
    name: 'Cybersecurity Engineering',
    shortName: 'Cybersecurity',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Defending critical digital infrastructure through cryptography, zero-trust architecture, and threat intelligence.',
    introduction: 'The Department of Cybersecurity Engineering trains elite security architects, cryptographers, and incident responders in an isolated Cyber Range featuring live red-team/blue-team simulations, hardware security modules, and cloud threat hunting labs.',
    vision: 'To safeguard global digital sovereignty by developing principled cybersecurity engineers and foundational cryptographic research.',
    mission: [
      'Provide deep technical mastery of network security, applied cryptography, reverse engineering, and secure software design.',
      'Operate a state-of-the-art isolated Cyber Range for realistic ethical defense and incident response drills.',
      'Instill uncompromising legal, ethical, and governance standards in every security practitioner.'
    ],
    peos: [
      'PEO1: Architect zero-trust enterprise, cloud, and critical-infrastructure security systems.',
      'PEO2: Conduct ethical vulnerability research, digital forensics, and rapid incident response.',
      'PEO3: Uphold strict cyber law, responsible disclosure, and privacy governance.'
    ],
    pos: [
      'PO1: Analyze cryptographic primitives, post-quantum algorithms, and protocol security proofs.',
      'PO2: Detect, contain, and remediate complex intrusions across networks, endpoints, and cloud workloads.',
      'PO3: Audit software binaries, smart contracts, and IoT firmware for security resilience.'
    ],
    learningOpportunities: [
      '24/7 Isolated VEYRA Cyber Range & SOC Simulator',
      'Capture-The-Flag (CTF) National Championship Squad',
      'Post-Quantum Cryptography Research Group'
    ],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 75% aggregate) + VEYRA-EET / National Entrance Score.',
    admissionRequirements: 'Online application, academic transcripts, entrance exam scorecard.',
    labs: [
      { name: 'VEYRA Cyber Range & SOC Operations Lab', image: '/images/lab-ai-robotics.jpg', equipment: 'Air-Gapped Enterprise Network Rack, Hardware Firewalls, SIEM Nodes', software: 'Wireshark, Wazuh, Zeek, Ghidra, Metasploit (Isolated Sandbox), Burp Suite', experiments: 'Live blue-team intrusion detection, packet forensics, zero-trust micro-segmentation', projects: 'Automated threat-hunting playbook & ransomware containment simulator' },
      { name: 'Cryptography & Hardware Security Lab', image: '/images/lab-engineering.jpg', equipment: 'Side-Channel Oscilloscopes, FPGA Crypto Boards, Smartcard Readers', software: 'OpenSSL, SageMath, Liboqs (Post-Quantum), ChipWhisperer', experiments: 'Post-quantum lattice key exchange, power-analysis side-channel defense', projects: 'Hardware-backed identity attestation token' }
    ],
    projects: [
      { title: 'AegisZero Cloud Posture Guardian', image: '/images/lab-ai-robotics.jpg', description: 'Continuous Kubernetes & IAM misconfiguration analyzer with automated remediation PRs.', technologies: ['Go', 'eBPF', 'Kubernetes', 'React'] },
      { title: 'Post-Quantum TLS Gateway', image: '/images/lab-engineering.jpg', description: 'Hybrid ML-KEM + X25519 TLS reverse proxy benchmarked for IoT industrial gateways.', technologies: ['C', 'Rust', 'Liboqs', 'Linux'] }
    ],
    careers: {
      paths: ['Security Architect', 'Cloud Security Engineer', 'Threat Intelligence Analyst', 'Cryptography Engineer', 'Application Security Lead'],
      sectors: ['Cybersecurity Firms', 'Banking & FinTech', 'Defense & Aerospace', 'Cloud Providers', 'Critical Infrastructure'],
      internships: 'SOC analyst, AppSec, and security engineering internships with verified partner teams.',
      skills: ['Network & Linux Internals', 'Applied Cryptography', 'Cloud & K8s Security', 'Reverse Engineering', 'SIEM & Incident Response'],
      higherEd: 'MS / PhD in Information Security, Cryptography, or Cyber Policy.'
    },
    news: [
      { date: '19 Apr 2026', type: 'CTF', title: 'VEYRA Cyber Squad Secures 1st Place at Inter-University National CTF' },
      { date: '06 Apr 2026', type: 'Workshop', title: 'Hands-On Workshop: Securing Cloud-Native Workloads with eBPF' }
    ],
    placement: { eligible: 110, placed: 105, pct: 95.5, avg: 16.2, highest: 42.0, median: 14.2, internships: 102, companies: 54 },
    semesters: buildSemesters('CYB',
      [
        { code: 'CYB201', name: 'Number Theory & Algebraic Foundations for Crypto', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CYB202', name: 'Computer Networks & Protocol Internals', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB203', name: 'Operating Systems & Linux Security', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB204', name: 'Data Structures & Secure Coding in C/Rust', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CYB205', name: 'Cyber Law, Ethics & Compliance Frameworks', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'CYB206', name: 'Applied Cryptography & PKI', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CYB207', name: 'Web & Application Security Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB208', name: 'Database Security & Identity Management', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CYB209', name: 'Ethical Hacking & Vulnerability Assessment', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB210', name: 'System Architecture & Assembly Language', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'CYB301', name: 'Network Defense, Firewalls & Zero-Trust', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB302', name: 'Malware Analysis & Reverse Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB303', name: 'Digital Forensics & Incident Response (DFIR)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB304', name: 'Cloud & DevSecOps Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB305', name: 'Threat Intelligence & SOC Operations', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'CYB306', name: 'Post-Quantum Cryptography', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CYB307', name: 'IoT, Embedded & OT/SCADA Security', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CYB308', name: 'AI for Cyber Defense & Adversarial ML', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CYB309', name: 'Hardware Security & Side-Channel Analysis', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CYB310', name: 'Cyber Range Red/Blue Team Capstone I', credits: 4, type: 'Laboratory', labHours: 6 }
      ],
      [
        { code: 'CYB401', name: 'Enterprise Risk Governance & ISO 27001', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CYB402', name: 'Kernel Security & eBPF Instrumentation', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'CYB403', name: 'Capstone Security Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'CYB404', name: 'Capstone Security Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'CYB405', name: 'Industry Security Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'it',
    code: 'IT',
    name: 'Information Technology',
    shortName: 'IT',
    heroImage: '/images/campus-library.jpg',
    tagline: 'Engineering enterprise cloud ecosystems, digital platforms, and human-centered information systems.',
    introduction: 'The Department of Information Technology focuses on enterprise architecture, cloud operations, mobile and web ecosystems, IT service governance, and scalable human-computer interaction for global digital enterprises.',
    vision: 'To develop agile technology leaders capable of modernizing enterprise digital infrastructure at global scale.',
    mission: [
      'Blend software engineering, cloud administration, enterprise networking, and UX design.',
      'Provide real-world ERP, SaaS, and site reliability engineering labs.',
      'Equip graduates with strong product management and cross-functional communication skills.'
    ],
    peos: ['PEO1: Lead digital transformation and cloud modernization initiatives.', 'PEO2: Design reliable, accessible enterprise web and mobile ecosystems.', 'PEO3: Govern enterprise IT infrastructure securely and sustainably.'],
    pos: ['PO1: Architect cloud-hosted web, mobile, and API ecosystems.', 'PO2: Manage enterprise networks, databases, and observability stacks.', 'PO3: Apply UX research and product engineering principles.'],
    learningOpportunities: ['Enterprise Cloud & SRE Studio', 'Mobile & Cross-Platform Product Lab', 'IT Consulting & Digital Strategy Club'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 70% aggregate) + VEYRA-EET / National Entrance Score.',
    admissionRequirements: 'Online application, 10+2 transcripts, and entrance exam scorecard.',
    labs: [
      { name: 'Enterprise Cloud & SRE Lab', image: '/images/lab-ai-robotics.jpg', equipment: 'Hybrid Cloud Rack, Load Balancers, Observability Monitors', software: 'AWS/GCP Simulators, Terraform, Ansible, Grafana', experiments: 'Zero-downtime blue/green deployments, chaos testing', projects: 'Multi-tenant campus ERP & portal infrastructure' },
      { name: 'UX & Omnichannel Application Studio', image: '/images/campus-library.jpg', equipment: 'Usability Testing Pods, iOS/Android Device Farm', software: 'Figma, React Native, Flutter, TypeScript, GraphQL', experiments: 'Accessibility auditing, responsive design systems', projects: 'Accessible citizen-services mobile platform' }
    ],
    projects: [
      { title: 'OmniCampus Digital Twin Portal', image: '/images/campus-hero.jpg', description: 'Unified campus scheduling, smart room booking, and facility telemetry application.', technologies: ['React', 'Node.js', 'PostgreSQL', 'WebSockets'] }
    ],
    careers: {
      paths: ['Cloud Solutions Architect', 'Site Reliability Engineer', 'Full-Stack Engineer', 'Enterprise Systems Consultant', 'Product Engineer'],
      sectors: ['Global IT Consulting', 'SaaS & Cloud Platforms', 'FinTech', 'Telecom & Digital Media'],
      internships: 'Enterprise cloud, DevOps, and product engineering internships.',
      skills: ['Cloud Platforms', 'Web & Mobile Frameworks', 'DevOps & CI/CD', 'API Design', 'Database Administration'],
      higherEd: 'MS in Information Systems, MBA in Technology & Operations.'
    },
    news: [{ date: '12 Apr 2026', type: 'Workshop', title: 'Site Reliability Engineering Bootcamp with Cloud Architects' }],
    placement: { eligible: 130, placed: 122, pct: 93.8, avg: 13.4, highest: 34.0, median: 11.8, internships: 115, companies: 60 },
    semesters: buildSemesters('IT',
      [
        { code: 'IT201', name: 'Discrete Structures & Logic', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'IT202', name: 'Enterprise Database Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT203', name: 'Web Technologies & Modern JavaScript', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT204', name: 'Computer Networks & Switching', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'IT205', name: 'Human-Computer Interaction & UX Design', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'IT206', name: 'Operating Systems & Virtualization', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'IT207', name: 'Software Architecture & Design Patterns', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'IT208', name: 'Mobile Application Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT209', name: 'Information Security Fundamentals', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'IT210', name: 'Data Analytics & Business Intelligence', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'IT301', name: 'Cloud Computing & Infrastructure as Code', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT302', name: 'API Engineering & Microservices', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT303', name: 'Site Reliability & Observability', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'IT304', name: 'Enterprise Resource Planning & SaaS', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'IT305', name: 'IT Project Management & Agile Delivery', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'IT306', name: 'DevOps Automation & Container Orchestration', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT307', name: 'Applied Machine Learning for Enterprise', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'IT308', name: 'Edge Computing & IoT Platforms', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'IT309', name: 'IT Capstone Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'IT401', name: 'Digital Transformation & IT Governance', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'IT402', name: 'High-Availability Systems Design', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'IT403', name: 'Capstone Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'IT404', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'IT405', name: 'Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'software-engineering',
    code: 'SWE',
    name: 'Software Engineering',
    shortName: 'Software Eng.',
    heroImage: '/images/lab-ai-robotics.jpg',
    tagline: 'Mastering the craft of large-scale software architecture, formal verification, and continuous delivery.',
    introduction: 'The Department of Software Engineering immerses students in end-to-end software craftsmanship—from domain-driven design, automated verification, and reliability engineering to developer tooling and large-scale product delivery.',
    vision: 'To set the benchmark for rigorous, studio-based software engineering education.',
    mission: ['Train engineers in formal specification, testing, and maintainable architecture.', 'Run year-long studio cohorts mirroring elite global engineering organizations.', 'Advance empirical software engineering and AI-assisted developer tooling research.'],
    peos: ['PEO1: Architect maintainable, high-reliability software products.', 'PEO2: Lead engineering quality, DevOps, and release velocity.', 'PEO3: Innovate in software tooling and verification methods.'],
    pos: ['PO1: Apply domain-driven design, testing pyramids, and CI/CD pipelines.', 'PO2: Measure and optimize latency, throughput, and system reliability.', 'PO3: Lead code reviews, RFC design docs, and agile release cycles.'],
    learningOpportunities: ['Software Craftsmanship Studio', 'Automated Testing & Verification Lab', 'Open-Source Maintainership Fellowship'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 72% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, and entrance score.',
    labs: [
      { name: 'Software Architecture & Verification Lab', image: '/images/lab-ai-robotics.jpg', equipment: 'CI Build Runners, Load-Testing Cluster', software: 'TypeScript, Java, Go, Playwright, k6, SonarQube', experiments: 'Property-based testing, mutation testing, load benchmarking', projects: 'Automated release verification platform' }
    ],
    projects: [{ title: 'SpecGuard Contract Testing Suite', image: '/images/lab-ai-robotics.jpg', description: 'Zero-config API contract verification tool for polyglot microservice architectures.', technologies: ['Go', 'OpenAPI', 'Docker', 'TypeScript'] }],
    careers: { paths: ['Software Architect', 'Staff Software Engineer', 'Developer Productivity Engineer', 'QA Automation Architect'], sectors: ['Product Tech', 'FinTech', 'Cloud Tooling', 'Enterprise SaaS'], internships: '6-month co-op software engineering residencies.', skills: ['System Architecture', 'Automated Testing', 'CI/CD', 'Polyglot Engineering'], higherEd: 'MS in Software Engineering or Computer Science.' },
    news: [{ date: '08 Apr 2026', type: 'Seminar', title: 'Design Docs & Large-Scale Refactoring Colloquium' }],
    placement: { eligible: 100, placed: 95, pct: 95.0, avg: 15.6, highest: 39.0, median: 13.8, internships: 92, companies: 52 },
    semesters: buildSemesters('SWE',
      [
        { code: 'SWE201', name: 'Software Construction & Clean Architecture', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'SWE202', name: 'Data Structures & Algorithm Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'SWE203', name: 'Requirements Engineering & Domain Modeling', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'SWE204', name: 'Database Design & Query Optimization', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'SWE205', name: 'Software Engineering Studio I', credits: 4, type: 'Studio', labHours: 4 }
      ],
      [
        { code: 'SWE206', name: 'Software Testing, Verification & QA', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'SWE207', name: 'Operating Systems & Concurrency', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'SWE208', name: 'Networked Applications & Protocols', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'SWE209', name: 'Design Patterns & Refactoring', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'SWE210', name: 'Software Engineering Studio II', credits: 4, type: 'Studio', labHours: 4 }
      ],
      [
        { code: 'SWE301', name: 'Distributed Software Architecture', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'SWE302', name: 'Continuous Delivery, DevOps & Platform Eng.', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'SWE303', name: 'Secure Software Development Lifecycle', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'SWE304', name: 'Performance Engineering & Profiling', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'SWE305', name: 'Formal Methods & Static Analysis', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'SWE306', name: 'AI-Assisted Software Engineering & Tooling', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'SWE307', name: 'Product Engineering & Telemetry', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'SWE308', name: 'Studio Capstone Phase I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'SWE401', name: 'Software Evolution & Legacy Modernization', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'SWE402', name: 'Capstone Product Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'SWE403', name: 'Capstone Engineering Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'SWE404', name: 'Industry Software Co-op', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'ece',
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    shortName: 'ECE',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Designing VLSI silicon, 5G/6G wireless systems, photonics, and intelligent embedded hardware.',
    introduction: 'The Department of Electronics and Communication Engineering bridges nanometer-scale semiconductor chip design, RF & 6G communication systems, digital signal processing, and embedded IoT hardware.',
    vision: 'To pioneer semiconductor, communication, and embedded systems innovation for a hyper-connected world.',
    mission: ['Deliver hands-on VLSI, FPGA, RF, and embedded hardware design training.', 'Collaborate with semiconductor fabrication and telecom research labs.', 'Foster multidisciplinary hardware-software co-design.'],
    peos: ['PEO1: Architect ASIC/FPGA silicon and embedded firmware.', 'PEO2: Engineer next-gen wireless, satellite, and optical communication links.', 'PEO3: Advance semiconductor packaging and low-power electronics.'],
    pos: ['PO1: Analyze analog/digital circuits, electromagnetics, and signal processing.', 'PO2: Use industry-grade EDA tools for RTL design, synthesis, and verification.', 'PO3: Prototype PCB and embedded IoT systems from schematic to silicon.'],
    learningOpportunities: ['VLSI & Chip Tape-Out Club', '5G/6G & Satellite SDR Lab', 'Embedded Hardware Hackathon'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [
      { name: 'VLSI & Semiconductor Design Lab', image: '/images/lab-engineering.jpg', equipment: 'Xilinx/Altera FPGA Boards, High-Speed Mixed-Signal Oscilloscopes', software: 'Cadence Virtuoso, Synopsys, Vivado, Verilog/SystemVerilog', experiments: 'CMOS inverter characterization, RISC-V FPGA synthesis, UVM verification', projects: 'Low-power neural accelerator IP core on FPGA' },
      { name: 'RF, Photonics & 5G Communication Lab', image: '/images/lab-engineering.jpg', equipment: 'Vector Network Analyzers, USRP Software-Defined Radios, Anechoic Chamber', software: 'MATLAB, Simulink, HFSS, GNU Radio', experiments: 'MIMO beamforming, OFDM modulation, microstrip antenna design', projects: 'CubeSat telemetry transceiver prototype' }
    ],
    projects: [{ title: 'EdgeNN RISC-V FPGA Accelerator', image: '/images/lab-engineering.jpg', description: 'Custom systolic-array matrix engine synthesized on FPGA achieving 8x speedup for edge audio classification.', technologies: ['SystemVerilog', 'Vivado', 'RISC-V', 'C'] }],
    careers: { paths: ['VLSI Design & Verification Engineer', 'Embedded Systems Architect', 'RF & 5G Systems Engineer', 'Signal Processing Engineer'], sectors: ['Semiconductors & Fabless IC', 'Telecommunications', 'Automotive Electronics', 'Aerospace & Defense'], internships: 'Semiconductor verification and embedded hardware internships.', skills: ['Verilog / SystemVerilog', 'Embedded C / RTOS', 'PCB Design', 'DSP & RF Engineering'], higherEd: 'MS / PhD in Microelectronics, Photonics, or Communications.' },
    news: [{ date: '14 Apr 2026', type: 'Research', title: 'ECE Faculty & Students Complete First Open-Source 130nm Chip Tape-Out' }],
    placement: { eligible: 140, placed: 129, pct: 92.1, avg: 13.8, highest: 36.0, median: 11.5, internships: 118, companies: 58 },
    semesters: buildSemesters('ECE',
      [
        { code: 'ECE201', name: 'Analog Electronic Circuits', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ECE202', name: 'Digital Logic & Verilog HDL', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ECE203', name: 'Signals & Linear Systems', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'ECE204', name: 'Network Analysis & Synthesis', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'ECE205', name: 'Electromagnetic Field Theory', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'ECE206', name: 'Microcontrollers & Embedded Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ECE207', name: 'Analog & Digital Communication', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ECE208', name: 'Control Systems Engineering', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'ECE209', name: 'Semiconductor Device Physics', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'ECE210', name: 'PCB Design & Instrumentation Lab', credits: 4, type: 'Laboratory', labHours: 4 }
      ],
      [
        { code: 'ECE301', name: 'CMOS VLSI Design & Verification', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ECE302', name: 'Digital Signal Processing', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ECE303', name: 'RF, Microwave & Antenna Engineering', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ECE304', name: 'Real-Time Operating Systems (RTOS)', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'ECE305', name: '5G/6G Wireless & Satellite Communications', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ECE306', name: 'System-on-Chip (SoC) Architecture', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'ECE307', name: 'Optical Fiber & Photonics Systems', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ECE308', name: 'Hardware Design Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'ECE401', name: 'Edge AI Hardware Acceleration', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'ECE402', name: 'Capstone Hardware Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'ECE403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'ECE404', name: 'Semiconductor / Telecom Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'ee',
    code: 'EE',
    name: 'Electrical Engineering',
    shortName: 'EE',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Powering the clean energy transition with smart grids, EV powertrains, and high-voltage engineering.',
    introduction: 'The Department of Electrical Engineering prepares engineers to design intelligent renewable power grids, electric vehicle drive systems, high-efficiency power electronics, and resilient energy storage infrastructure.',
    vision: 'To engineer a carbon-neutral, resilient global energy future through electrical power and control innovation.',
    mission: ['Combine classical power systems with modern smart-grid digitization and power electronics.', 'Provide real-time hardware-in-the-loop (HIL) testing for EV and renewable systems.', 'Advance research in grid-scale storage and wide-bandgap semiconductors.'],
    peos: ['PEO1: Design clean power generation, transmission, and smart-grid systems.', 'PEO2: Develop EV powertrains, battery management, and motor drives.', 'PEO3: Lead sustainable energy infrastructure projects globally.'],
    pos: ['PO1: Model electrical machines, power electronics converters, and grid stability.', 'PO2: Simulate power flows and fault protection using industry tools.', 'PO3: Integrate solar, wind, and battery storage into microgrids.'],
    learningOpportunities: ['Smart Microgrid Living Lab', 'Electric Formula Vehicle Powertrain Team', 'Renewable Energy Policy & Storage Forum'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [
      { name: 'Power Electronics & EV Drive Lab', image: '/images/lab-engineering.jpg', equipment: 'SiC/GaN Inverter Test Benches, Dynamometers, BMS Simulators', software: 'MATLAB/Simulink, PLECS, ETAP, PSCAD', experiments: 'Field-oriented motor control, bidirectional DC-DC conversion', projects: 'Fast-charging solid-state EV charger prototype' }
    ],
    projects: [{ title: 'SolarGrid AI Microgrid Balancer', image: '/images/campus-aerial.jpg', description: 'Hardware-in-the-loop smart inverter controller stabilizing campus solar microgrid frequency.', technologies: ['Simulink', 'DSP', 'Modbus', 'Python'] }],
    careers: { paths: ['Power Systems Engineer', 'EV Powertrain Engineer', 'Power Electronics Designer', 'Smart Grid Architect'], sectors: ['Clean Energy & Utilities', 'Electric Vehicles', 'Industrial Automation', 'Energy Storage'], internships: 'Power utility, EV OEM, and automation internships.', skills: ['Power Electronics', 'MATLAB/ETAP', 'Motor Drives & BMS', 'Smart Grid SCADA'], higherEd: 'MS / PhD in Power Engineering or Sustainable Energy.' },
    news: [{ date: '11 Apr 2026', type: 'Lab', title: 'New 50kW Bidirectional EV Microgrid Testbed Commissioned' }],
    placement: { eligible: 110, placed: 100, pct: 90.9, avg: 11.8, highest: 28.0, median: 10.2, internships: 94, companies: 46 },
    semesters: buildSemesters('EE',
      [
        { code: 'EE201', name: 'Electrical Circuit Theory & Networks', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'EE202', name: 'Electrical Machines I (DC & Transformers)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'EE203', name: 'Electromagnetic Fields & Energy Conversion', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'EE204', name: 'Analog & Digital Electronics', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'EE205', name: 'Electrical Machines II (AC & Synchronous)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'EE206', name: 'Power Electronics & Converters', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'EE207', name: 'Control Systems & State-Space Design', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'EE208', name: 'Power Generation & Transmission Systems', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'EE301', name: 'Power System Analysis & Protection', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'EE302', name: 'Electric Vehicle Powertrains & BMS', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'EE303', name: 'Renewable Energy & Microgrid Integration', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'EE304', name: 'Industrial Automation & PLC/SCADA', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'EE305', name: 'High-Voltage Engineering & Insulation', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'EE306', name: 'Smart Grid Communications & Metering', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'EE307', name: 'Electrical Design Capstone I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'EE401', name: 'Grid-Scale Energy Storage & Hydrogen', credits: 4, type: 'Elective', labHours: 0 },
        { code: 'EE402', name: 'Capstone Energy Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'EE403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'EE404', name: 'Energy Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'me',
    code: 'ME',
    name: 'Mechanical Engineering',
    shortName: 'ME',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Engineering precision machinery, thermal-fluid systems, additive manufacturing, and autonomous mobility.',
    introduction: 'The Department of Mechanical Engineering fuses classical mechanics, thermodynamics, and materials science with digital twin simulation, CNC/3D metal additive manufacturing, and sustainable propulsion.',
    vision: 'To advance mechanical design, precision manufacturing, and clean thermal-energy systems for global industry.',
    mission: ['Combine strong analytical mechanics with hands-on CAD/CAE/CAM fabrication.', 'Equip students with metal additive manufacturing and digital-twin skills.', 'Promote sustainable mobility and green manufacturing practices.'],
    peos: ['PEO1: Design high-reliability mechanical, thermal, and mobility systems.', 'PEO2: Lead Industry 4.0 smart manufacturing facilities.', 'PEO3: Innovate in lightweight composites and clean propulsion.'],
    pos: ['PO1: Apply solid mechanics, fluid dynamics, and heat transfer principles.', 'PO2: Perform FEA/CFD simulations and CNC/additive prototyping.', 'PO3: Optimize manufacturing systems for precision and sustainability.'],
    learningOpportunities: ['Formula Student & Baja Engineering Garage', 'Metal 3D Printing & CNC Precision Center', 'CFD & Thermal Digital Twin Lab'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [
      { name: 'Additive Manufacturing & CNC Precision Lab', image: '/images/lab-engineering.jpg', equipment: '5-Axis CNC Mill, Metal SLS 3D Printer, Coordinate Measuring Machine', software: 'SolidWorks, ANSYS, Autodesk Fusion, Mastercam', experiments: 'Topology optimization, thermal stress FEA, 5-axis toolpath machining', projects: 'Lightweight titanium-lattice drone chassis' }
    ],
    projects: [{ title: 'AeroThermal Phase-Change Battery Cooler', image: '/images/lab-engineering.jpg', description: '3D-printed micro-channel thermal management plate reducing EV cell peak temperatures by 18°C.', technologies: ['ANSYS Fluent', 'SolidWorks', 'Metal 3D Printing'] }],
    careers: { paths: ['Mechanical Design Engineer', 'Thermal / CFD Specialist', 'Manufacturing Systems Lead', 'Automotive R&D Engineer'], sectors: ['Automotive & EV', 'Aerospace & Defense', 'Heavy Machinery', 'Energy & Robotics'], internships: 'Design, manufacturing, and R&D internships.', skills: ['CAD/CAE (SolidWorks/ANSYS)', 'Thermodynamics & Fluids', 'GD&T & Manufacturing', 'Digital Twins'], higherEd: 'MS / PhD in Mechanical Engineering, Robotics, or Materials.' },
    news: [{ date: '09 Apr 2026', type: 'Competition', title: 'VEYRA Motorsport Team Unveils Carbon-Fiber EV Prototype' }],
    placement: { eligible: 120, placed: 108, pct: 90.0, avg: 10.6, highest: 26.0, median: 9.2, internships: 102, companies: 50 },
    semesters: buildSemesters('ME',
      [
        { code: 'ME201', name: 'Engineering Thermodynamics', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'ME202', name: 'Mechanics of Solids & Materials', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ME203', name: 'Kinematics & Dynamics of Machinery', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ME204', name: 'Manufacturing Processes & Metallurgy', credits: 4, type: 'Core + Lab', labHours: 3 }
      ],
      [
        { code: 'ME205', name: 'Fluid Mechanics & Hydraulic Machines', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ME206', name: 'Heat & Mass Transfer', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ME207', name: 'Machine Design & GD&T', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ME208', name: 'CAD/CAM & Digital Twin Studio', credits: 4, type: 'Laboratory', labHours: 4 }
      ],
      [
        { code: 'ME301', name: 'Finite Element Analysis (FEA)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ME302', name: 'Computational Fluid Dynamics (CFD)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ME303', name: 'Additive Manufacturing & CNC Automation', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ME304', name: 'Vibrations, Acoustics & Condition Monitoring', credits: 4, type: 'Core Theory', labHours: 2 }
      ],
      [
        { code: 'ME305', name: 'Smart Manufacturing & Industry 4.0', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ME306', name: 'Composite Materials & Lightweight Structures', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ME307', name: 'Mechanical Systems Capstone I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'ME401', name: 'Sustainable Propulsion & Thermal Energy', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ME402', name: 'Capstone Design Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'ME403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'ME404', name: 'Industrial Engineering Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'ce',
    code: 'CE',
    name: 'Civil Engineering',
    shortName: 'CE',
    heroImage: '/images/campus-aerial.jpg',
    tagline: 'Designing resilient smart cities, sustainable megastructures, and climate-adaptive infrastructure.',
    introduction: 'The Department of Civil Engineering combines structural mechanics, geotechnical science, and transportation engineering with BIM digital twins, green concrete technology, and seismic-resilient urban planning.',
    vision: 'To shape resilient, low-carbon cities and iconic infrastructure that endure for generations.',
    mission: ['Deliver rigorous structural, geotechnical, and hydraulic engineering education.', 'Integrate Building Information Modeling (BIM) and GIS spatial analytics.', 'Champion net-zero construction materials and disaster resilience.'],
    peos: ['PEO1: Engineer seismic-safe buildings, bridges, and transit networks.', 'PEO2: Lead sustainable urban planning and smart infrastructure projects.', 'PEO3: Innovate in carbon-negative concrete and modular construction.'],
    pos: ['PO1: Perform structural analysis and seismic design per international codes.', 'PO2: Manage construction workflows using BIM 4D/5D platforms.', 'PO3: Design water resources and resilient transportation corridors.'],
    learningOpportunities: ['BIM & Smart City Digital Twin Lab', 'Seismic Shake-Table Structural Testing', 'National Concrete Canoe & Bridge Competition'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 68% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [
      { name: 'Structural Dynamics & Smart Materials Lab', image: '/images/campus-aerial.jpg', equipment: 'Universal Testing Machine (1000kN), Shake Table, LiDAR Drone', software: 'ETABS, STAAD.Pro, Revit BIM, Civil 3D, ArcGIS', experiments: 'High-strength fiber-reinforced concrete testing, seismic damping simulation', projects: 'Self-healing bio-concrete bridge deck prototype' }
    ],
    projects: [{ title: 'SmartCity Flood Resilience Digital Twin', image: '/images/campus-aerial.jpg', description: 'GIS + hydrodynamic simulation mapping urban stormwater mitigation strategies.', technologies: ['ArcGIS', 'HEC-RAS', 'Revit', 'Python'] }],
    careers: { paths: ['Structural Engineer', 'BIM & Digital Twin Lead', 'Transportation Planner', 'Geotechnical Consultant', 'Infrastructure Project Manager'], sectors: ['Infrastructure & EPC', 'Urban Mobility & Metro', 'Real Estate & Smart Cities', 'Water & Climate Engineering'], internships: 'Site engineering, structural consulting, and BIM studio internships.', skills: ['ETABS / STAAD.Pro', 'Revit BIM & GIS', 'Seismic & Structural Codes', 'Project Management'], higherEd: 'MS / PhD in Structural, Geotechnical, or Urban Engineering.' },
    news: [{ date: '05 Apr 2026', type: 'Workshop', title: 'BIM 5D & Sustainable Megastructures Industry Symposium' }],
    placement: { eligible: 100, placed: 89, pct: 89.0, avg: 9.4, highest: 22.0, median: 8.4, internships: 85, companies: 42 },
    semesters: buildSemesters('CE',
      [
        { code: 'CE201', name: 'Structural Mechanics & Strength of Materials', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CE202', name: 'Geomatics, Surveying & LiDAR Mapping', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CE203', name: 'Fluid Mechanics & Hydraulics', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CE204', name: 'Sustainable Building Materials & Concrete Tech', credits: 4, type: 'Core + Lab', labHours: 3 }
      ],
      [
        { code: 'CE205', name: 'Structural Analysis & Matrix Methods', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CE206', name: 'Geotechnical & Foundation Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CE207', name: 'Transportation & Smart Mobility Systems', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CE208', name: 'BIM Modeling & CAD Studio', credits: 4, type: 'Laboratory', labHours: 4 }
      ],
      [
        { code: 'CE301', name: 'Reinforced Concrete & Prestressed Structures', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CE302', name: 'Steel Structures & Bridge Engineering', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CE303', name: 'Water Resources & Hydrologic Modeling', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CE304', name: 'Environmental & Sanitary Engineering', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'CE305', name: 'Earthquake-Resistant Structural Design', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CE306', name: 'Construction Management & 5D BIM', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CE307', name: 'Infrastructure Design Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'CE401', name: 'Smart Cities, GIS & Urban Analytics', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CE402', name: 'Capstone Infrastructure Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'CE403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'CE404', name: 'Infrastructure Field Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'robotics-automation',
    code: 'ROB',
    name: 'Robotics and Automation',
    shortName: 'Robotics',
    heroImage: '/images/lab-ai-robotics.jpg',
    tagline: 'Building autonomous manipulators, swarm drones, and human-robot collaborative intelligence.',
    introduction: 'The Department of Robotics and Automation unites kinematics, embedded perception, ROS2 autonomy stacks, and industrial automation to create intelligent physical machines.',
    vision: 'To pioneer autonomous robotic systems that elevate human capability across manufacturing, healthcare, and exploration.',
    mission: ['Integrate mechanical actuation, embedded control, and AI perception.', 'Operate a full-scale Robotics Arena for aerial, legged, and manipulator robots.', 'Foster safe human-robot interaction research.'],
    peos: ['PEO1: Engineer autonomous mobile robots and collaborative manipulators.', 'PEO2: Lead factory automation and robotic workcell deployment.', 'PEO3: Conduct research in embodied AI and bio-inspired robotics.'],
    pos: ['PO1: Derive forward/inverse kinematics, dynamics, and trajectory control.', 'PO2: Build ROS2 perception, SLAM, and motion-planning stacks.', 'PO3: Integrate vision, tactile sensors, and safety-rated industrial controllers.'],
    learningOpportunities: ['Autonomous Drone & Quadruped Arena', '6-DOF Collaborative Cobot Lab', 'International RoboCup & Autonomous Challenge Team'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 72% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, transcripts, entrance scorecard.',
    labs: [{ name: 'Autonomous Robotics & Cobot Arena', image: '/images/lab-ai-robotics.jpg', equipment: '6-DOF Industrial Manipulators, Quadruped Robots, Vicon Motion Capture', software: 'ROS2, Gazebo, MoveIt, NVIDIA Isaac Sim, C++', experiments: 'Visual servoing, SLAM navigation, force-controlled grasping', projects: 'Autonomous warehouse picking swarm' }],
    projects: [{ title: 'VeyraBot Autonomous Quadruped Inspector', image: '/images/research-ai.jpg', description: 'Legged robot equipped with thermal vision and LiDAR for autonomous industrial facility inspection.', technologies: ['ROS2', 'C++', 'PyTorch', 'LiDAR'] }],
    careers: { paths: ['Robotics Software Engineer', 'Autonomy & SLAM Engineer', 'Industrial Automation Architect', 'Motion Control Specialist'], sectors: ['Robotics & Autonomous Mobility', 'Smart Warehousing', 'Surgical Robotics', 'Aerospace'], internships: 'Autonomy, robotics R&D, and factory automation internships.', skills: ['ROS2 & C++', 'Kinematics & Control', 'Computer Vision & SLAM', 'Embedded RTOS'], higherEd: 'MS / PhD in Robotics or Autonomous Systems.' },
    news: [{ date: '17 Apr 2026', type: 'Showcase', title: 'Robotics Arena Hosts Live Quadruped & Drone Autonomy Demo' }],
    placement: { eligible: 85, placed: 80, pct: 94.1, avg: 14.8, highest: 36.0, median: 12.9, internships: 78, companies: 44 },
    semesters: buildSemesters('ROB',
      [
        { code: 'ROB201', name: 'Robot Kinematics & Spatial Transformations', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ROB202', name: 'Sensors, Actuators & Drive Electronics', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB203', name: 'Embedded C++ & Real-Time Control', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB204', name: 'Linear Control Systems', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'ROB205', name: 'Robot Dynamics & Trajectory Planning', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB206', name: 'ROS2 Middleware & Simulation Studio', credits: 4, type: 'Laboratory', labHours: 4 },
        { code: 'ROB207', name: 'Machine Vision & 3D Perception', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB208', name: 'Microcontrollers & Fieldbus Protocols', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'ROB301', name: 'Autonomous Navigation & SLAM', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB302', name: 'Industrial Automation, PLC & Cobots', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ROB303', name: 'Deep Reinforcement Learning for Control', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ROB304', name: 'Aerial Robotics & Autonomous Drones', credits: 4, type: 'Elective', labHours: 3 }
      ],
      [
        { code: 'ROB305', name: 'Human-Robot Interaction & Safety', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'ROB306', name: 'Swarm Intelligence & Multi-Robot Systems', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ROB307', name: 'Robotics Integration Capstone I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'ROB401', name: 'Embodied AI & Vision-Language-Action Models', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'ROB402', name: 'Capstone Robotics Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'ROB403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'ROB404', name: 'Robotics Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'mechatronics',
    code: 'MTR',
    name: 'Mechatronics Engineering',
    shortName: 'Mechatronics',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Synergizing precision mechanics, intelligent electronics, and real-time software into smart products.',
    introduction: 'The Department of Mechatronics Engineering trains multidisciplinary product engineers who design electro-mechanical systems—from smart medical devices and precision semiconductor equipment to intelligent automotive subsystems.',
    vision: 'To develop versatile systems engineers who bridge mechanical design, electronics, and embedded intelligence.',
    mission: ['Provide integrated mechanical-electrical-software project studios every semester.', 'Train students in precision instrumentation, pneumatics, and embedded firmware.', 'Partner with smart-hardware and automotive innovators.'],
    peos: ['PEO1: Architect integrated electro-mechanical products.', 'PEO2: Lead R&D in smart manufacturing and precision instrumentation.', 'PEO3: Bridge cross-disciplinary hardware and firmware teams.'],
    pos: ['PO1: Co-design mechanical assemblies, PCBs, and control firmware.', 'PO2: Model coupled multi-domain physical systems.', 'PO3: Prototype and test smart consumer and industrial hardware.'],
    learningOpportunities: ['Smart Product Prototyping Studio', 'Precision Instrumentation & MEMS Lab', 'Cross-Disciplinary Hardware Incubator'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Integrated Mechatronics & Pneumatic Lab', image: '/images/lab-engineering.jpg', equipment: 'Servo Test Rigs, Electro-Pneumatic Trainers, Rapid PCB Mills', software: 'SolidWorks, KiCad, MATLAB/Simulink, LabVIEW', experiments: 'PID servo positioning, closed-loop pneumatic actuation, FPGA motor control', projects: 'Automated precision optical sorting machine' }],
    projects: [{ title: 'SmartExosuit Rehabilitation Actuator', image: '/images/lab-engineering.jpg', description: 'Compact series-elastic actuator with EMG sensing for assisted wrist rehabilitation.', technologies: ['STM32', 'KiCad', 'SolidWorks', 'C++'] }],
    careers: { paths: ['Mechatronics Systems Engineer', 'Hardware-Firmware Architect', 'Automotive ADAS Engineer', 'Instrumentation Lead'], sectors: ['Automotive & EV', 'Consumer Hardware', 'Medical Devices', 'Precision Manufacturing'], internships: 'Hardware R&D and systems integration internships.', skills: ['Electro-Mechanical CAD', 'Embedded Firmware', 'Control Systems', 'PCB & Sensors'], higherEd: 'MS in Mechatronics, Robotics, or Systems Engineering.' },
    news: [{ date: '03 Apr 2026', type: 'Exhibition', title: 'Mechatronics Hardware Demo Day Features 32 Working Prototypes' }],
    placement: { eligible: 80, placed: 74, pct: 92.5, avg: 12.4, highest: 30.0, median: 10.8, internships: 72, companies: 40 },
    semesters: buildSemesters('MTR',
      [
        { code: 'MTR201', name: 'Mechanics of Machines & Mechanisms', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'MTR202', name: 'Analog & Power Electronics for Actuation', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR203', name: 'Sensors, Transducers & Signal Conditioning', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR204', name: 'Digital Systems & Microprocessors', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'MTR205', name: 'Hydraulics, Pneumatics & Fluid Power', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR206', name: 'Mechatronic System Modeling & Simulation', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'MTR207', name: 'Embedded Firmware & RTOS', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR208', name: 'Precision Manufacturing & Metrology', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'MTR301', name: 'Digital Control & State-Space Design', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'MTR302', name: 'MEMS & Micro-Electro-Mechanical Systems', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'MTR303', name: 'Industrial IoT & Cyber-Physical Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR304', name: 'Automotive Electronics & ADAS', credits: 4, type: 'Elective', labHours: 2 }
      ],
      [
        { code: 'MTR305', name: 'Hardware-in-the-Loop (HIL) Verification', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'MTR306', name: 'Mechatronics Product Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'MTR401', name: 'Smart Factory Systems Integration', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'MTR402', name: 'Capstone Hardware Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'MTR403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'MTR404', name: 'Industry Systems Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'aerospace',
    code: 'AERO',
    name: 'Aerospace Engineering',
    shortName: 'Aerospace',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Pushing the boundaries of flight, orbital mechanics, sustainable propulsion, and autonomous UAVs.',
    introduction: 'The Department of Aerospace Engineering covers subsonic and supersonic aerodynamics, jet & rocket propulsion, aerospace composite structures, avionics, and small-satellite orbital mission design.',
    vision: 'To inspire the next generation of flight, space propulsion, and autonomous aerospace pioneers.',
    mission: ['Deliver wind-tunnel, propulsion, and avionics laboratory mastery.', 'Support student CubeSat, rocketry, and autonomous UAV flight programs.', 'Advance research in electric aviation and sustainable aerospace materials.'],
    peos: ['PEO1: Engineer aircraft, spacecraft, and UAV airframes and propulsion.', 'PEO2: Lead flight-dynamics, GNC, and avionics software development.', 'PEO3: Contribute to commercial space and sustainable aviation.'],
    pos: ['PO1: Analyze compressible aerodynamics, aeroelasticity, and orbital trajectories.', 'PO2: Design lightweight composite structures and flight control laws.', 'PO3: Test airfoils, propulsion nozzles, and avionics rigs safely.'],
    learningOpportunities: ['Subsonic Wind Tunnel & Propulsion Lab', 'VEYRA CubeSat & High-Altitude Rocketry Club', 'Autonomous VTOL Flight Testing Field'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 75% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Aerodynamics Wind Tunnel & Propulsion Lab', image: '/images/lab-engineering.jpg', equipment: 'Subsonic Wind Tunnel, PIV Laser Velocimetry, Jet Turbine Test Stand', software: 'ANSYS Fluent, CATIA, XFLR5, STK, MATLAB Aerospace', experiments: 'Airfoil lift-drag polar measurement, nozzle thrust profiling, flutter analysis', projects: 'Solar-assisted long-endurance surveillance UAV' }],
    projects: [{ title: 'VeyraSat-1 3U CubeSat Bus', image: '/images/lab-engineering.jpg', description: 'Student-designed attitude determination and control subsystem (ADCS) for low-Earth orbit imaging.', technologies: ['C++', 'STK', 'MATLAB', 'Composite CAD'] }],
    careers: { paths: ['Aerodynamics Engineer', 'Propulsion Systems Engineer', 'GNC & Avionics Specialist', 'Spacecraft Mission Engineer'], sectors: ['Commercial Aviation', 'SpaceTech & Satellites', 'Defense & UAVs', 'Propulsion R&D'], internships: 'Aerospace OEM, SpaceTech startup, and national research lab internships.', skills: ['CFD & Aerodynamics', 'Orbital Mechanics & GNC', 'CATIA / ANSYS', 'Flight Control Systems'], higherEd: 'MS / PhD in Aerospace Engineering or Astrodynamics.' },
    news: [{ date: '16 Apr 2026', type: 'Milestone', title: 'Aerospace UAV Squad Completes Autonomous 15km Beyond-Line-of-Sight Flight Test' }],
    placement: { eligible: 75, placed: 69, pct: 92.0, avg: 13.5, highest: 32.0, median: 11.4, internships: 68, companies: 34 },
    semesters: buildSemesters('AERO',
      [
        { code: 'AERO201', name: 'Incompressible Aerodynamics', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AERO202', name: 'Aerospace Structures & Thin-Walled Beams', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AERO203', name: 'Aerospace Thermodynamics & Gas Dynamics', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'AERO204', name: 'Flight Mechanics & Performance', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'AERO205', name: 'Compressible & Supersonic Aerodynamics', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AERO206', name: 'Aircraft Propulsion & Turbomachinery', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AERO207', name: 'Stability, Control & Flight Dynamics', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AERO208', name: 'Aerospace Composite Materials', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'AERO301', name: 'Rocket Propulsion & Space Launch Systems', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'AERO302', name: 'Orbital Mechanics & Astrodynamics', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'AERO303', name: 'Avionics, Navigation & GNC Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AERO304', name: 'Computational Aerodynamics (CFD)', credits: 4, type: 'Core + Lab', labHours: 3 }
      ],
      [
        { code: 'AERO305', name: 'Unmanned Aerial Systems (UAV) Design', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'AERO306', name: 'Aeroelasticity & Structural Vibrations', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AERO307', name: 'Aircraft / Spacecraft Design Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'AERO401', name: 'Electric & Hybrid-Electric Aviation', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'AERO402', name: 'Capstone Aerospace Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'AERO403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'AERO404', name: 'Aerospace Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'biomedical',
    code: 'BME',
    name: 'Biomedical Engineering',
    shortName: 'Biomedical',
    heroImage: '/images/research-ai.jpg',
    tagline: 'Engineering life-saving medical devices, neural interfaces, medical imaging, and biomechatronics.',
    introduction: 'The Department of Biomedical Engineering bridges engineering innovation with clinical medicine—developing wearable diagnostics, AI-assisted medical imaging, biocompatible prosthetics, and point-of-care biosensors.',
    vision: 'To transform global healthcare accessibility and clinical outcomes through ethical biomedical engineering.',
    mission: ['Integrate electronics, signal processing, biomechanics, and physiology.', 'Collaborate with partner teaching hospitals for clinical immersion.', 'Train engineers in ISO 13485 & FDA/CDSCO medical device compliance.'],
    peos: ['PEO1: Design safe, regulatory-compliant diagnostic and therapeutic devices.', 'PEO2: Advance medical imaging AI and neural engineering.', 'PEO3: Improve global healthcare equity through affordable MedTech.'],
    pos: ['PO1: Acquire and process physiological signals (ECG, EEG, EMG).', 'PO2: Design biocompatible implants, prosthetics, and biosensors.', 'PO3: Navigate clinical trials, risk management, and device standards.'],
    learningOpportunities: ['Clinical Hospital Immersion Program', 'Neuro-Engineering & BCI Research Lab', 'MedTech Startup Biodesign Fellowship'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics/Biology (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Medical Instrumentation & Biosignal Lab', image: '/images/research-ai.jpg', equipment: 'Multi-Channel EEG/ECG Amplifiers, Ultrasound Phantom, 3D Bioprinter', software: 'MATLAB BioSignal, 3D Slicer, COMSOL, LabVIEW', experiments: 'Artifact-free EEG extraction, ultrasonic Doppler flowmetry, prosthetic force sensing', projects: 'Low-cost wireless neonatal vital-signs monitor' }],
    projects: [{ title: 'NeuroLink Assistive BCI Speller', image: '/images/research-ai.jpg', description: 'Non-invasive dry-electrode EEG brain-computer interface enabling hands-free communication.', technologies: ['Python', 'MNE', 'PyTorch', 'BLE'] }],
    careers: { paths: ['Medical Device R&D Engineer', 'Clinical AI Imaging Specialist', 'Biomechatronics Engineer', 'Regulatory Affairs Engineer'], sectors: ['MedTech & Diagnostics', 'Healthcare AI', 'Prosthetics & Robotics', 'Clinical Research'], internships: 'MedTech R&D and hospital clinical engineering internships.', skills: ['Biosignal Processing', 'Medical Imaging', 'Embedded Sensors', 'ISO 13485 Compliance'], higherEd: 'MS / PhD in Biomedical Engineering or MD-Engineering.' },
    news: [{ date: '13 Apr 2026', type: 'Research', title: 'Biomedical Team Patents Non-Invasive Optical Glucose Sensor Prototype' }],
    placement: { eligible: 70, placed: 64, pct: 91.4, avg: 11.2, highest: 26.0, median: 9.8, internships: 65, companies: 32 },
    semesters: buildSemesters('BME',
      [
        { code: 'BME201', name: 'Human Anatomy & Quantitative Physiology', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'BME202', name: 'Biomedical Sensors & Instrumentation', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BME203', name: 'Biomaterials & Biocompatibility', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'BME204', name: 'Signals & Systems for Medicine', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'BME205', name: 'Biomechanics & Rehabilitation Engineering', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'BME206', name: 'Biosignal Processing (ECG/EEG/EMG)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BME207', name: 'Medical Embedded Systems & Wearables', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BME208', name: 'Biostatistics & Clinical Trial Design', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'BME301', name: 'Medical Imaging Systems (MRI/CT/Ultrasound)', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BME302', name: 'AI & Deep Learning in Healthcare', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BME303', name: 'Tissue Engineering & Regenerative Medicine', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'BME304', name: 'Medical Device Regulation & ISO 13485', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'BME305', name: 'Neural Engineering & Brain-Computer Interfaces', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'BME306', name: 'Microfluidics & Lab-on-a-Chip Diagnostics', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'BME307', name: 'Biodesign Capstone Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'BME401', name: 'Clinical Immersion & Hospital Engineering', credits: 4, type: 'Practicum', labHours: 4 },
        { code: 'BME402', name: 'Capstone MedTech Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'BME403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'BME404', name: 'MedTech Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'chemical',
    code: 'CHE',
    name: 'Chemical Engineering',
    shortName: 'Chemical',
    heroImage: '/images/lab-engineering.jpg',
    tagline: 'Scaling green hydrogen, battery materials, pharmaceutical processes, and carbon capture.',
    introduction: 'The Department of Chemical Engineering transforms molecular science into industrial-scale sustainable processes—spanning clean fuels, solid-state battery electrolytes, biopharmaceutical manufacturing, and process intensification.',
    vision: 'To drive sustainable molecular and process engineering for clean energy, materials, and healthcare.',
    mission: ['Combine transport phenomena and reaction engineering with AI process simulation.', 'Advance green chemistry, carbon capture, and electrochemical energy storage.', 'Embed process safety and circular manufacturing into every curriculum stage.'],
    peos: ['PEO1: Design safe, energy-efficient chemical and biochemical plants.', 'PEO2: Innovate in battery materials, green hydrogen, and polymers.', 'PEO3: Champion zero-waste industrial decarbonization.'],
    pos: ['PO1: Apply thermodynamics, reaction kinetics, and transport phenomena.', 'PO2: Simulate complex plants with Aspen Plus and digital process controls.', 'PO3: Conduct HAZOP safety and lifecycle sustainability assessments.'],
    learningOpportunities: ['Green Hydrogen & Electrochemistry Lab', 'Process Simulation & Digital Twin Center', 'Sustainable Polymers Research Group'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 68% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Reaction Engineering & Clean Energy Lab', image: '/images/lab-engineering.jpg', equipment: 'Automated CSTR/PFR Reactors, PEM Electrolyzer Bench, Gas Chromatograph', software: 'Aspen Plus, HYSYS, COMSOL, MATLAB', experiments: 'Catalytic CO2 hydrogenation, membrane gas separation, distillation column control', projects: 'Modular direct-air carbon capture absorber' }],
    projects: [{ title: 'EcoCell Solid-State Electrolyte Optimizer', image: '/images/lab-engineering.jpg', description: 'Machine-learning-guided synthesis of high-conductivity ceramic battery electrolytes.', technologies: ['Aspen Plus', 'Python', 'Electrochemistry'] }],
    careers: { paths: ['Process Design Engineer', 'Battery Materials Engineer', 'Green Hydrogen Specialist', 'Biopharma Process Lead'], sectors: ['Clean Energy & Hydrogen', 'Specialty Chemicals', 'Pharmaceuticals', 'Semiconductor Materials'], internships: 'Process plant, clean-energy R&D, and pharma internships.', skills: ['Aspen Plus / HYSYS', 'Reaction Engineering', 'Process Control & Safety', 'Materials Science'], higherEd: 'MS / PhD in Chemical Engineering or Energy Materials.' },
    news: [{ date: '07 Apr 2026', type: 'Grant', title: 'Chemical Engineering Receives Grant for Modular Green Hydrogen Catalysis' }],
    placement: { eligible: 80, placed: 72, pct: 90.0, avg: 10.4, highest: 24.0, median: 9.1, internships: 70, companies: 38 },
    semesters: buildSemesters('CHE',
      [
        { code: 'CHE201', name: 'Chemical Process Calculations & Stoichiometry', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CHE202', name: 'Chemical Engineering Thermodynamics', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'CHE203', name: 'Momentum Transfer & Fluid Operations', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CHE204', name: 'Materials Science & Polymer Chemistry', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'CHE205', name: 'Heat Transfer & Energy Recovery', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CHE206', name: 'Mass Transfer & Separation Processes', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CHE207', name: 'Chemical Reaction Engineering I', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'CHE208', name: 'Numerical Methods & Process Modeling', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'CHE301', name: 'Process Dynamics, Control & Automation', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CHE302', name: 'Plant Design, Economics & Aspen Simulation', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'CHE303', name: 'Electrochemical Engineering & Batteries', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'CHE304', name: 'Process Safety, HAZOP & Risk Analysis', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'CHE305', name: 'Carbon Capture & Green Hydrogen Systems', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CHE306', name: 'Biochemical & Pharmaceutical Processing', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CHE307', name: 'Process Design Capstone I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'CHE401', name: 'AI & Digital Twins in Chemical Plants', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'CHE402', name: 'Capstone Process Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'CHE403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'CHE404', name: 'Process Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'environmental',
    code: 'ENV',
    name: 'Environmental Engineering',
    shortName: 'Environmental',
    heroImage: '/images/campus-aerial.jpg',
    tagline: 'Engineering climate resilience, circular water systems, air quality monitoring, and net-zero ecosystems.',
    introduction: 'The Department of Environmental Engineering integrates hydrology, environmental chemistry, IoT climate sensing, and circular waste-to-energy engineering to solve urgent planetary sustainability challenges.',
    vision: 'To lead climate-tech engineering and build regenerative water, air, and urban ecological systems.',
    mission: ['Train engineers in clean water treatment, air dispersion modeling, and circular economy design.', 'Deploy campus-wide IoT environmental sensor networks for live research.', 'Equip graduates for global ESG, climate-tech, and sustainability leadership.'],
    peos: ['PEO1: Engineer zero-liquid-discharge water and waste-to-energy systems.', 'PEO2: Lead climate risk modeling and ESG decarbonization initiatives.', 'PEO3: Innovate in nature-based and sensor-driven environmental restoration.'],
    pos: ['PO1: Analyze water, air, and soil quality using analytical instrumentation.', 'PO2: Model watershed hydrology, carbon footprints, and lifecycle impacts.', 'PO3: Design regulatory-compliant environmental remediation systems.'],
    learningOpportunities: ['Campus Net-Zero Living Lab', 'IoT Air & Water Telemetry Network', 'UN SDG Climate Innovation Fellowship'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics (minimum 68% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Water Resources & Climate Analytics Lab', image: '/images/campus-aerial.jpg', equipment: 'ICP-MS Water Analyzer, Air Quality IoT Pods, Membrane Bioreactor Pilot', software: 'ArcGIS, SWMM, OpenLCA, Python', experiments: 'Advanced membrane desalination, carbon lifecycle auditing, urban heat-island mapping', projects: 'Solar-powered decentralized greywater recycler' }],
    projects: [{ title: 'AeroSense Campus Carbon & AQI Mesh', image: '/images/campus-aerial.jpg', description: 'LoRaWAN sensor network mapping micro-climate particulates and guiding green-corridor planning.', technologies: ['LoRaWAN', 'Python', 'GIS', 'React'] }],
    careers: { paths: ['Climate Tech Engineer', 'Water & Wastewater Architect', 'ESG & Decarbonization Consultant', 'Environmental GIS Specialist'], sectors: ['Climate Tech Startups', 'Water & Renewable Utilities', 'Global ESG Consulting', 'Urban Sustainability'], internships: 'Sustainability engineering, water-tech, and climate analytics internships.', skills: ['Lifecycle Assessment (LCA)', 'Hydrologic & GIS Modeling', 'Water Treatment Design', 'ESG & Carbon Accounting'], higherEd: 'MS / PhD in Environmental Engineering or Climate Science.' },
    news: [{ date: '10 Apr 2026', type: 'Initiative', title: 'VEYRA Campus Achieves 85% Water Recycling via Student-Led Bioreactor' }],
    placement: { eligible: 65, placed: 58, pct: 89.2, avg: 9.6, highest: 21.0, median: 8.5, internships: 60, companies: 30 },
    semesters: buildSemesters('ENV',
      [
        { code: 'ENV201', name: 'Environmental Chemistry & Microbiology', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ENV202', name: 'Fluid Mechanics & Open-Channel Hydrology', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ENV203', name: 'Atmospheric Science & Air Quality Engineering', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'ENV204', name: 'GIS, Remote Sensing & Spatial Analytics', credits: 4, type: 'Core + Lab', labHours: 3 }
      ],
      [
        { code: 'ENV205', name: 'Water Supply & Advanced Treatment Systems', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ENV206', name: 'Wastewater Engineering & Resource Recovery', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ENV207', name: 'Solid & Hazardous Waste Circularity', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'ENV208', name: 'Environmental Impact & Lifecycle Assessment', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'ENV301', name: 'Climate Change Mitigation & Carbon Accounting', credits: 4, type: 'Core Theory', labHours: 2 },
        { code: 'ENV302', name: 'IoT Environmental Sensing & Telemetry', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'ENV303', name: 'Renewable Energy & Waste-to-Energy Systems', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'ENV304', name: 'Environmental Law, ESG & Policy', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'ENV305', name: 'Soil Remediation & Ecological Restoration', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ENV306', name: 'Urban Climate Resilience Studio', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'ENV401', name: 'Net-Zero Industrial Systems Design', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'ENV402', name: 'Capstone Climate Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'ENV403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'ENV404', name: 'Climate-Tech Industry Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  },
  {
    slug: 'biotechnology',
    code: 'BT',
    name: 'Biotechnology Engineering',
    shortName: 'Biotechnology',
    heroImage: '/images/research-ai.jpg',
    tagline: 'Engineering synthetic biology, computational genomics, precision bioprocessing, and AI drug discovery.',
    introduction: 'The Department of Biotechnology Engineering merges molecular biology, CRISPR genetic engineering, bioinformatics, and bioprocess automation to accelerate breakthroughs in therapeutics, sustainable biomaterials, and agritech.',
    vision: 'To pioneer computational and synthetic biotechnology for human health and bio-sustainable industry.',
    mission: ['Integrate wet-lab molecular biology with dry-lab AI bioinformatics.', 'Provide automated bioreactor and genomic sequencing lab training.', 'Uphold strict biosafety and bioethics standards.'],
    peos: ['PEO1: Lead bioprocess engineering and computational drug discovery.', 'PEO2: Innovate in synthetic biology, genomics, and sustainable biomanufacturing.', 'PEO3: Practice responsible bioethics and regulatory compliance.'],
    pos: ['PO1: Execute molecular cloning, PCR, and bioreactor scale-up protocols.', 'PO2: Apply machine learning to protein folding and genomic pipelines.', 'PO3: Design GMP-compliant downstream purification workflows.'],
    learningOpportunities: ['Synthetic Biology & iGEM Competition Team', 'AI Protein Folding & Bioinformatics Cluster', 'Bioprocess Scale-Up Pilot Plant'],
    eligibility: '10+2 with Physics, Chemistry, and Mathematics/Biology (minimum 70% aggregate) + VEYRA-EET.',
    admissionRequirements: 'Online application, academic transcripts, entrance scorecard.',
    labs: [{ name: 'Genomics, CRISPR & Bioprocess Lab', image: '/images/research-ai.jpg', equipment: 'Automated Bioreactors, Real-Time qPCR, Nanopore Sequencer, HPLC', software: 'Biopython, AlphaFold/ESMFold, SnapGene, R Bioconductor', experiments: 'Recombinant protein expression, CRISPR guide design, fed-batch fermentation optimization', projects: 'Bio-engineered enzyme degrading PET microplastics' }],
    projects: [{ title: 'FoldCraft AI Enzyme Designer', image: '/images/research-ai.jpg', description: 'Generative protein modeling pipeline optimizing thermostable enzymes for plastic bioremediation.', technologies: ['PyTorch', 'Biopython', 'AlphaFold', 'qPCR'] }],
    careers: { paths: ['Bioinformatics Scientist', 'Bioprocess Engineer', 'Synthetic Biology R&D Lead', 'Computational Drug Discovery Analyst'], sectors: ['Biopharma & Therapeutics', 'Genomics & Precision Medicine', 'Synthetic Biology', 'Agri-Biotech'], internships: 'Biopharma R&D, bioinformatics, and clinical genomics internships.', skills: ['Molecular Biology & PCR', 'Bioinformatics & Python/R', 'Bioreactor Engineering', 'GMP & Regulatory Standards'], higherEd: 'MS / PhD in Biotechnology, Computational Biology, or Bioengineering.' },
    news: [{ date: '18 Apr 2026', type: 'Research', title: 'Biotechnology Team Advances to Finals of International Synthetic Biology Challenge' }],
    placement: { eligible: 75, placed: 68, pct: 90.7, avg: 10.8, highest: 27.0, median: 9.5, internships: 69, companies: 35 },
    semesters: buildSemesters('BT',
      [
        { code: 'BT201', name: 'Cell & Molecular Biology', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT202', name: 'Biochemistry & Enzyme Kinetics', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT203', name: 'Microbiology & Bioprocess Principles', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'BT204', name: 'Biostatistics & Python for Life Sciences', credits: 4, type: 'Core + Lab', labHours: 2 }
      ],
      [
        { code: 'BT205', name: 'Genetic Engineering & Recombinant DNA', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT206', name: 'Bioinformatics & Sequence Analytics', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT207', name: 'Bioreactor Design & Mass Transfer', credits: 4, type: 'Core + Lab', labHours: 2 },
        { code: 'BT208', name: 'Immunology & Therapeutic Antibodies', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'BT301', name: 'Downstream Processing & Bioseparations', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT302', name: 'Synthetic Biology & Metabolic Engineering', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT303', name: 'Computational Genomics & Proteomics', credits: 4, type: 'Core + Lab', labHours: 3 },
        { code: 'BT304', name: 'Biosafety, IPR & Bioethics', credits: 4, type: 'Core Theory', labHours: 0 }
      ],
      [
        { code: 'BT305', name: 'AI for Drug Discovery & Protein Folding', credits: 4, type: 'Elective', labHours: 3 },
        { code: 'BT306', name: 'Biopharma GMP & Quality Assurance', credits: 4, type: 'Core Theory', labHours: 0 },
        { code: 'BT307', name: 'Biotech Research Studio I', credits: 4, type: 'Project', labHours: 6 }
      ],
      [
        { code: 'BT401', name: 'Sustainable Biomaterials & Biomanufacturing', credits: 4, type: 'Elective', labHours: 2 },
        { code: 'BT402', name: 'Capstone Biotech Project Phase I', credits: 6, type: 'Project', labHours: 8 }
      ],
      [
        { code: 'BT403', name: 'Capstone Thesis Phase II', credits: 10, type: 'Thesis', labHours: 12 },
        { code: 'BT404', name: 'Biopharma / Genomics Residency', credits: 8, type: 'Residency', labHours: 0 }
      ]
    )
  }
];

export { COMMON_CALENDAR };
