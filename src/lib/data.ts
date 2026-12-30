import type { SceneId } from "@/graphics/engine/sceneRegistry";

export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, "") || "";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://saransh-jajoo.github.io/Saransh-Portfolio";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${basePath}${path}`;
}

export const brand = {
  id: "SARANSH.EXE",
  subtitle: "PERSONAL ENGINEERING PORTFOLIO / INDIA",
  name: "Saransh Jajoo",
  headline: "Engineering Intelligence Beyond Boundaries.",
  roleLine:
    "AI / Machine Learning Engineer | Computer Vision | Embedded Systems & IoT",
  disciplinesTag: "// AI • ML • COMPUTER VISION • EMBEDDED • IoT",
  disciplines: [
    "AI & Machine Learning",
    "Computer Vision & GenAI",
    "MLOps & Cloud Serving",
    "Backend & Data Systems",
    "Embedded Systems & IoT",
  ],
  intro:
    "I build intelligent systems combining AI, computer vision, embedded hardware, and scalable software to solve real-world engineering problems.",
  resumeSummary:
    "Computer Science Engineering undergraduate focused on developing and deploying AI systems for real-world applications. Combines strengths in computer vision, applied machine learning, and edge-to-cloud integration with hands-on experience in embedded systems. Brings a multidisciplinary engineering perspective shaped by industry experience and national-level innovation competitions.",
  aboutParagraphs: [
    "I am a Computer Science Engineering undergraduate focused on developing and deploying AI systems for real-world applications across computer vision, applied machine learning, and edge-to-cloud architectures.",
    "My work spans low-latency multi-camera CCTV pipelines on AWS SageMaker GPUs, predictive maintenance deep learning models, LLM-driven complaint intelligence platforms, and ESP32/ESP8266 connected hardware.",
    "I approach engineering from first principles—connecting physical sensors and edge video streams directly to containerized ML inference, clean FastAPI backends, and practical dashboards.",
  ],
  philosophy: [
    {
      code: "01",
      title: "First-Principles Systems Thinking",
      detail:
        "Understanding the full signal chain—from edge cameras and ESP32 sensor buses to FFmpeg transcoding, FastAPI services, vector databases, and GPU inference.",
    },
    {
      code: "02",
      title: "Edge-to-Cloud Efficiency",
      detail:
        "Designing practical pipelines that balance model accuracy with real latency and compute budgets—such as frame sampling, edge transcoding, and multi-model batching.",
    },
    {
      code: "03",
      title: "Rigorous Evaluation & Execution",
      detail:
        "Prioritizing leak-free validation splits, measured latency/MAE metrics, and deployable hardware-software prototypes over inflated claims.",
    },
  ],
  statusFooter: {
    disciplines: "AI / ML / CV / EMBEDDED / IoT",
    focus: "COMPUTER VISION & INTELLIGENT SYSTEMS",
    status: "BUILDING",
  },
  education: {
    school:
      "Annasaheb Dange College of Engineering and Technology (ADCET), Ashta",
    degree: "B.Tech, Computer Science Engineering",
    years: "2023 – April 2027",
    cgpa: "8.55/10",
    location: "Maharashtra, India",
  },
  contact: {
    email: "saranshjajoo42@gmail.com",
    phone: "+91-8080301842",
    phoneHref: "tel:+918080301842",
    location: "Kolhapur, India",
    linkedin: "https://www.linkedin.com/in/saransh-jajoo/",
    github: "https://github.com/Saransh-Jajoo",
    resumePdf: withBasePath("/assets/Saransh_Resume_Final.pdf"),
    portraitSrc: withBasePath("/assets/saransh-original.jpg"),
    heroSceneSrc: withBasePath("/assets/hero-scene-clean.png"),
  },
} as const;

export const nav = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/skills", label: "SKILLS" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/achievements", label: "ACHIEVEMENTS" },
  { href: "/contact", label: "CONTACT" },
] as const;

export type ProjectMetric = {
  label: string;
  value: string;
  kind: "target" | "measured" | "architecture";
};

export type Project = {
  slug: string;
  code: string;
  name: string;
  subtitle: string;
  category: string;
  scene: SceneId;
  accent: string;
  status: string;
  summary: string;
  problem: string;
  approach: string[];
  architecture: string[];
  features: string[];
  contributions: string[];
  technologies: string[];
  resultsNote: string;
  metrics: ProjectMetric[];
  codeLanguage: "python" | "cpp";
  codeFilename: string;
  codeExcerpt: string;
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "computer-vision",
    code: "SYS // 01",
    name: "Multi-Camera CCTV Analytics Pipeline",
    subtitle: "Edge-to-Cloud Real-Time Computer Vision on AWS SageMaker",
    category: "Computer Vision • MLOps • Edge-to-Cloud",
    scene: "computer-vision",
    accent: "#56D8FF",
    status: "Production Internship Pipeline (Saakh)",
    summary:
      "Real-time multi-camera CCTV analytics pipeline serving live detection overlays across 5 CV models at ~325 ms average SageMaker GPU latency while cutting cloud GPU inference calls by >90%.",
    problem:
      "Streaming raw high-resolution feeds from distributed LAN CCTV cameras directly to cloud GPUs creates prohibitive bandwidth, compute costs, and multi-model latency bottlenecks.",
    approach:
      [
        "Ingest distributed LAN cameras at the edge using FFmpeg and MediaMTX with 640p/15 FPS transcoding and 0.75 s frame sampling.",
        "Batch multi-model requests into single-payload inference calls to cut cloud GPU invocations by >90%.",
        "Build custom AWS SageMaker inference handlers packaged via Docker, Amazon ECR, and S3 running on ml.g4dn.xlarge GPUs across 5 vision models.",
      ],
    architecture: [
      "Distributed LAN Camera Ingestion (FFmpeg + MediaMTX)",
      "Edge Transcoding (640p / 15 FPS) & 0.75 s Frame Sampler",
      "Single-Payload Multi-Model Batch Dispatcher",
      "Custom AWS SageMaker Inference Handlers (Docker / ECR / S3)",
      "ml.g4dn.xlarge GPU Serving (Object, Fire/Smoke, Pose, InsightFace/OSNet Re-ID, YOLOE)",
      "Real-Time Annotated Detection Overlay Delivery",
    ],
    features: [
      "Live detection overlays served at ~325 ms average SageMaker model latency",
      "5 production CV models: object, fire/smoke, pose, InsightFace/OSNet Re-ID, and YOLOE segmentation",
      ">90% reduction in cloud GPU inference calls via edge sampling & batching",
      "Containerized GPU serving pipeline on ml.g4dn.xlarge using Docker, ECR, and S3",
    ],
    contributions: [
      "Built the real-time multi-camera CCTV analytics pipeline serving live detection overlays at ~325 ms average SageMaker model latency.",
      "Engineered custom AWS SageMaker inference handlers and containerized serving (Docker, ECR, S3) on ml.g4dn.xlarge GPUs supporting 5 CV models.",
      "Integrated edge-to-cloud video ingestion for distributed LAN cameras (FFmpeg, MediaMTX), cutting cloud GPU inference calls by >90%.",
    ],
    technologies: [
      "Python",
      "YOLO",
      "YOLOE",
      "OpenCV",
      "InsightFace / OSNet",
      "AWS SageMaker",
      "Docker",
      "Amazon ECR",
      "S3",
      "FFmpeg",
      "MediaMTX",
    ],
    resultsNote:
      "Built during the Computer Vision / AI Internship at Saakh (Sep 2026 – Present) with measured ~325 ms average SageMaker latency and >90% reduction in cloud GPU inference calls.",
    metrics: [
      { label: "Avg SageMaker Latency", value: "~325 ms", kind: "measured" },
      { label: "GPU Call Reduction", value: ">90%", kind: "measured" },
      { label: "Active CV Models", value: "5 Models", kind: "architecture" },
    ],
    codeLanguage: "python",
    codeFilename: "sagemaker_batch_pipeline.py",
    codeExcerpt: `# Edge 0.75s frame sampling + single-payload multi-model SageMaker batch
frame_640p = ffmpeg_transcoder.read_sampled_frame(interval_sec=0.75)
payload = encode_batch_payload(frame_640p, models=["object", "fire", "pose", "reid", "yoloe"])
detections = sagemaker_runtime.invoke_endpoint(
    EndpointName="saakh-cv-g4dn-multi",
    ContentType="application/octet-stream",
    Body=payload,
)`,
  },
  {
    slug: "battery-rul",
    code: "SYS // 02",
    name: "Battery Remaining Useful Life (RUL) Prediction",
    subtitle: "Predictive Maintenance ML/DL Pipeline on NASA Li-Ion Data",
    category: "Applied ML • Deep Learning • Predictive Maintenance",
    scene: "battery-rul",
    accent: "#FECC1B",
    status: "Deployed FastAPI + Streamlit Pipeline",
    summary:
      "End-to-end predictive maintenance pipeline on NASA lithium-ion battery degradation data benchmarking classical ensembles and sequence deep learning models, achieving 11.88-cycle MAE with strict battery-level splits.",
    problem:
      "Random row-level train/test splits on battery degradation datasets cause severe temporal data leakage and unrealistic accuracy. Reliable RUL forecasting requires battery-wise generalization and clean deployment.",
    approach: [
      "Preprocess NASA Li-ion charge/discharge cycle features and enforce strict battery-level train/validation/test splits to eliminate data leakage.",
      "Benchmark Random Forest, Gradient Boosting, XGBoost, LSTM+Attention, and Transformer architectures under identical battery-wise MAE evaluation.",
      "Expose the trained inference pipeline through a FastAPI backend paired with an interactive Streamlit monitoring dashboard.",
    ],
    architecture: [
      "NASA Li-Ion Cycle Ingestion & Feature Extraction (NumPy / Pandas)",
      "Leak-Free Battery-Level Splitting & Cross-Validation",
      "Model Benchmark Suite (RF, GB, XGBoost, LSTM+Attention, Transformer)",
      "FastAPI REST Inference Service",
      "Interactive Streamlit Degradation & RUL Dashboard",
    ],
    features: [
      "11.88-cycle MAE achieved on strict battery-wise evaluation",
      "Zero data leakage via battery-level train/test partitioning",
      "5 model families benchmarked from XGBoost to LSTM+Attention and Transformers",
      "Production-style FastAPI prediction service + interactive Streamlit dashboard",
    ],
    contributions: [
      "Built the predictive-maintenance pipeline on NASA Li-ion degradation data evaluating Random Forest, Gradient Boosting, XGBoost, LSTM+Attention, and Transformer architectures.",
      "Achieved 11.88-cycle MAE on battery-wise evaluation using battery-level splits to prevent data leakage.",
      "Deployed the prediction pipeline through a FastAPI backend and interactive Streamlit dashboard.",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "PyTorch",
      "Scikit-learn",
      "LSTM + Attention",
      "Transformers",
      "FastAPI",
      "Streamlit",
      "NumPy",
      "Pandas",
    ],
    resultsNote:
      "Evaluated strictly on unseen batteries (battery-level splits) achieving 11.88-cycle MAE across NASA Li-ion degradation trajectories.",
    metrics: [
      { label: "Battery-Wise MAE", value: "11.88 cycles", kind: "measured" },
      { label: "Architectures Evaluated", value: "5 Models", kind: "architecture" },
      { label: "Deployment Stack", value: "FastAPI + Streamlit", kind: "architecture" },
    ],
    codeLanguage: "python",
    codeFilename: "battery_rul_eval.py",
    codeExcerpt: `# Battery-wise split evaluation preventing cross-cycle leakage
train_df, test_df = split_by_battery_id(nasa_cycles, holdout_batteries=["B0018"])
preds = best_model.predict(test_df[FEATURE_COLS])
mae_cycles = mean_absolute_error(test_df["rul_cycles"], preds)  # 11.88 cycles`,
  },
  {
    slug: "aura-cx",
    code: "SYS // 03",
    name: "AURA-CX: AI Customer Experience Platform",
    subtitle: "Multi-Channel Complaint Intelligence & Golden Profile Engine",
    category: "GenAI • LLMs • Backend Engineering",
    scene: "omnichannel",
    accent: "#9B7CFF",
    status: "Multi-Channel AI Platform",
    summary:
      "Multi-channel complaint intelligence platform integrating customer feedback from email, social media, and manual submissions with embedding-based Golden Profile matching (>0.92 cosine similarity) and automated LLM workflows.",
    problem:
      "Customer complaints arrive fragmented across email, social media, and manual tickets—creating duplicate records, missed escalations, and disconnected customer history.",
    approach: [
      "Normalize inbound complaints from email, social media, and manual submissions into a unified PostgreSQL + Vector DB schema.",
      "Run embedding-based identity resolution and Golden Profile matching achieving cosine similarity above 0.92.",
      "Orchestrate LLM workflows for sentiment analysis, complaint classification, duplicate clustering, priority scoring, and automated escalation.",
    ],
    architecture: [
      "Multi-Channel Feedback Ingestion (Email, Social Media, Manual)",
      "Embedding-Based Identity Resolution & Golden Profile Matcher",
      "Vector Database (ChromaDB) + Structured PostgreSQL Store",
      "LLM Analysis Engine (Sentiment, Classification, Priority Scoring)",
      "Duplicate Clustering & Automated Escalation Orchestrator (FastAPI)",
    ],
    features: [
      "Unified complaint ingestion across email, social media, and manual submissions",
      "Embedding-based Golden Profile matching achieving >0.92 cosine similarity",
      "Automated LLM sentiment analysis, classification, and priority scoring",
      "Duplicate complaint clustering and rule/LLM-driven escalation workflows",
    ],
    contributions: [
      "Designed the multi-channel complaint intelligence platform integrating feedback from email, social media, and manual submissions.",
      "Implemented embedding-based identity resolution and Golden Profile matching achieving cosine similarity above 0.92.",
      "Developed LLM workflows for sentiment analysis, complaint classification, duplicate clustering, priority scoring, and automated escalation.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LLMs",
      "RAG",
      "NLP",
      "PostgreSQL",
      "ChromaDB",
      "Vector Similarity Search",
    ],
    resultsNote:
      "Embedding-based Golden Profile identity resolution achieved >0.92 cosine similarity across multi-channel customer feedback records.",
    metrics: [
      { label: "Golden Profile Similarity", value: "> 0.92", kind: "measured" },
      { label: "Ingestion Channels", value: "Email + Social + Manual", kind: "architecture" },
      { label: "LLM Workflows", value: "5 Automated Stages", kind: "architecture" },
    ],
    codeLanguage: "python",
    codeFilename: "aura_cx_triage.py",
    codeExcerpt: `# AURA-CX: Golden Profile matching + automated LLM complaint triage
embedding = embedder.encode(complaint.text)
match = vector_db.query_golden_profile(embedding, min_cosine=0.92)
triage = llm_pipeline.analyze(
    complaint=complaint,
    profile=match.profile,
    tasks=["sentiment", "classify", "cluster", "priority", "escalate"],
)`,
  },
  {
    slug: "punarjal",
    code: "SYS // 04",
    name: "PunarJAL: IoT Greywater Treatment",
    subtitle: "Automated Sensor-Driven Filtration & Real-Time ESP32 Telemetry",
    category: "IoT • Embedded Systems • Sustainability",
    scene: "water-treatment",
    accent: "#4285FF",
    status: "Award-Winning IoT Hardware System",
    summary:
      "Automated greywater treatment pipeline integrating pH/TDS/Turbidity sensor-based monitoring, flow-controlled PACL dosing, electrocoagulation, and activated carbon filtration with real-time ESP32 telemetry on Blynk and ThingSpeak.",
    problem:
      "Greywater reuse in residential and institutional settings often fails due to manual chemical dosing, inconsistent filtration monitoring, and lack of real-time water-quality visibility.",
    approach: [
      "Interface pH, TDS, and Turbidity sensors with an ESP32 controller to continuously measure water quality across treatment stages.",
      "Automate flow-controlled PACL coagulant dosing, electrocoagulation chambers, and activated carbon filtration.",
      "Stream real-time quality metrics and treatment state to Blynk and ThingSpeak dashboards for continuous remote supervision.",
    ],
    architecture: [
      "pH, TDS & Turbidity Sensor Array",
      "ESP32 Embedded Control & Actuation Unit",
      "Flow-Controlled PACL Dosing & Electrocoagulation Stage",
      "Activated Carbon Filtration & Reuse Routing",
      "Blynk + ThingSpeak Cloud Telemetry & Process Tracking",
    ],
    features: [
      "Real-time pH, TDS, and Turbidity monitoring via ESP32",
      "Automated flow-controlled PACL dosing and electrocoagulation",
      "Activated carbon final-stage filtration for safe greywater reuse",
      "Live cloud telemetry and process tracking via Blynk and ThingSpeak",
    ],
    contributions: [
      "Engineered the automated greywater treatment pipeline integrating sensor-based monitoring, flow-controlled PACL dosing, electrocoagulation, and activated carbon filtration.",
      "Integrated ESP32-based telemetry with Blynk and ThingSpeak for real-time water-quality monitoring and treatment process tracking.",
    ],
    technologies: [
      "ESP32",
      "Embedded C/C++",
      "pH / TDS / Turbidity Sensors",
      "Sensor Integration",
      "Blynk",
      "ThingSpeak",
    ],
    resultsNote:
      "Validated through working hardware prototyping and national/institutional innovation competitions (SIH 2025 Grand Finalist, ADCET Hackathon 2025 Winner).",
    metrics: [
      { label: "Water Quality Array", value: "pH / TDS / Turbidity", kind: "architecture" },
      { label: "Treatment Pipeline", value: "PACL + EC + Carbon", kind: "architecture" },
      { label: "IoT Telemetry", value: "Blynk + ThingSpeak", kind: "architecture" },
    ],
    codeLanguage: "cpp",
    codeFilename: "punarjal_esp32.ino",
    codeExcerpt: `// PunarJAL: Sensor-driven PACL dosing + electrocoagulation telemetry loop
WaterReading w = readSensors(); // pH, TDS, Turbidity
float paclDoseMl = computeFlowControlledPACL(w.turbidity, flowRateLpm);
actuateDosingPump(paclDoseMl);
setElectrocoagulation(w.tds > TDS_THRESHOLD);
publishBlynkAndThingSpeak(w.ph, w.tds, w.turbidity);`,
  },
  {
    slug: "p10-rgb-display",
    code: "SYS // 05",
    name: "P10 RGB Display System",
    subtitle: "Industrial LED Matrix Firmware & Sub-200ms Live Web Feed Engine",
    category: "Embedded Systems • IoT Firmware",
    scene: "p10-display",
    accent: "#FF5E5E",
    status: "Industry Internship Deployment (iThink)",
    summary:
      "Industrial P10 RGB LED display systems built on ESP8266 and ESP32 microcontrollers featuring custom pixel-level rendering for improved text visibility and sub-200 ms live web data feed updates.",
    problem:
      "Microcontroller-driven industrial P10 RGB LED panels often suffer from poor text contrast and display flicker when simultaneously multiplexing rows and polling live web feeds.",
    approach: [
      "Implement custom pixel-level glyph rendering and high-contrast framebuffer mapping tuned for physical P10 RGB matrix geometry.",
      "Optimize non-blocking web data ingestion on ESP8266/ESP32 so live display updates complete in under 200 ms without scanline stutter.",
    ],
    architecture: [
      "Live Web Data Feed Ingestion Client",
      "ESP8266 / ESP32 Microcontroller Firmware",
      "Custom Pixel-Level Framebuffer & Font Renderer",
      "High-Speed Multiplexed HUB75 Row Driver",
      "Industrial P10 RGB LED Matrix Display",
    ],
    features: [
      "Industrial P10 RGB LED firmware built on ESP8266 and ESP32",
      "Custom pixel-level rendering improving text visibility and display readability",
      "Live web data feed integration with sub-200 ms refresh latency",
      "Flicker-free multiplexed scan timing",
    ],
    contributions: [
      "Developed industrial P10 RGB LED display systems using ESP8266/ESP32 at iThink Software Labs.",
      "Implemented custom pixel-level rendering to improve text visibility and display readability.",
      "Integrated live web data feeds with optimized display updates achieving sub-200 ms refresh latency.",
    ],
    technologies: [
      "ESP32",
      "ESP8266",
      "Embedded C/C++",
      "P10 RGB LED Matrix",
      "Pixel-Level Rendering",
      "Live Web Feeds",
    ],
    resultsNote:
      "Completed during the IoT Internship at iThink Software Labs (Jun 2025 – Aug 2025) achieving sub-200 ms live web refresh latency.",
    metrics: [
      { label: "Refresh Latency", value: "< 200 ms", kind: "measured" },
      { label: "Target Hardware", value: "ESP8266 / ESP32", kind: "architecture" },
    ],
    codeLanguage: "cpp",
    codeFilename: "p10_rgb_hub75.ino",
    codeExcerpt: `// High-contrast pixel-buffer scan + sub-200ms web feed swap
void IRAM_ATTR refreshMatrixRow(uint8_t row) {
  selectAddressRow(row);
  pushRGBRowBuffer(activeFrame[row]);
  latchOutput(GAMMA_HIGH_CONTRAST);
}`,
  },
];

export const skillCategories = [
  {
    id: "languages",
    code: "DOM // 01",
    title: "Languages",
    accent: "#FECC1B",
    description:
      "Core languages for machine learning pipelines, embedded systems, and relational querying.",
    items: ["Python", "C", "SQL"],
  },
  {
    id: "ml-dl",
    code: "DOM // 02",
    title: "ML / DL",
    accent: "#9B7CFF",
    description:
      "Classical ensembles, deep sequence modeling, attention mechanisms, and Transformer architectures.",
    items: [
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "Random Forest",
      "Gradient Boosting",
      "LSTM",
      "Attention",
      "Transformers",
    ],
  },
  {
    id: "cv-genai",
    code: "DOM // 03",
    title: "Computer Vision & GenAI",
    accent: "#56D8FF",
    description:
      "Real-time visual intelligence, large language models, retrieval-augmented generation, and semantic matching.",
    items: [
      "YOLO",
      "OpenCV",
      "NLP",
      "LLMs",
      "RAG",
      "Vector Similarity Search",
    ],
  },
  {
    id: "backend-data",
    code: "DOM // 04",
    title: "Backend & Data",
    accent: "#34D399",
    description:
      "High-throughput ML APIs, interactive model dashboards, relational & vector databases, and numerical computing.",
    items: [
      "FastAPI",
      "Streamlit",
      "PostgreSQL",
      "ChromaDB",
      "NumPy",
      "Pandas",
    ],
  },
  {
    id: "mlops-cloud",
    code: "DOM // 05",
    title: "MLOps & Cloud",
    accent: "#FFB35C",
    description:
      "Containerized GPU model serving, cloud artifact pipelines, Linux environments, and reproducible workflows.",
    items: [
      "AWS SageMaker",
      "Amazon ECR",
      "S3",
      "Docker",
      "Git",
      "GitHub",
      "Linux",
    ],
  },
  {
    id: "embedded-iot",
    code: "DOM // 06",
    title: "Embedded / IoT",
    accent: "#4285FF",
    description:
      "Microcontroller firmware, environmental sensor interfacing, and real-time IoT telemetry platforms.",
    items: [
      "ESP32",
      "ESP8266",
      "Embedded C/C++",
      "Sensor Integration",
      "Blynk",
      "ThingSpeak",
    ],
  },
] as const;

export const experience = [
  {
    id: "saakh",
    code: "EXP // 01",
    role: "Computer Vision / AI Intern",
    org: "Saakh (AI-First B2B Intelligence Platform)",
    location: "Ahmedabad, India",
    period: "Sep 2026 – Present",
    badge: "Industry Internship",
    accent: "#56D8FF",
    scene: "computer-vision" as SceneId,
    summary:
      "Building low-latency multi-camera CCTV analytics, custom AWS SageMaker GPU inference containers, and bandwidth-efficient edge-to-cloud video pipelines.",
    highlights: [
      "Built a real-time multi-camera CCTV analytics pipeline serving live detection overlays at ~325 ms average SageMaker model latency.",
      "Built custom AWS SageMaker inference handlers and containerized serving (Docker, ECR, S3) on ml.g4dn.xlarge GPUs supporting 5 CV models (object, fire/smoke, pose, InsightFace/OSNet Re-ID, YOLOE segmentation).",
      "Integrated edge-to-cloud video ingestion for distributed LAN cameras (FFmpeg, MediaMTX), cutting cloud GPU inference calls by >90% via 0.75 s frame sampling, 640p/15 FPS edge transcoding, and single-payload multi-model batching.",
    ],
    technologies: [
      "AWS SageMaker",
      "Docker",
      "Amazon ECR",
      "S3",
      "FFmpeg",
      "MediaMTX",
      "YOLO / YOLOE",
      "InsightFace / OSNet",
    ],
  },
  {
    id: "ithink",
    code: "EXP // 02",
    role: "IoT Intern",
    org: "iThink Software Labs",
    location: "Kolhapur, India",
    period: "Jun 2025 – Aug 2025",
    badge: "Industry Internship",
    accent: "#FECC1B",
    scene: "p10-display" as SceneId,
    summary:
      "Engineered industrial P10 RGB LED display systems and sub-200 ms live web data feed firmware on ESP8266 and ESP32 microcontrollers.",
    highlights: [
      "Developed industrial P10 RGB LED display systems using ESP8266/ESP32, implementing custom pixel-level rendering to improve text visibility and display readability.",
      "Integrated live web data feeds with optimized display updates, achieving sub-200 ms refresh latency.",
    ],
    technologies: [
      "ESP32",
      "ESP8266",
      "Embedded C/C++",
      "P10 RGB LED",
      "Pixel-Level Rendering",
      "Live Web Feeds",
    ],
  },
] as const;

export const achievements = [
  {
    id: "M-01",
    year: "2025",
    title: "Smart India Hackathon 2025 — Grand Finalist",
    rank: "GRAND FINALIST",
    accent: "#56D8FF",
    detail:
      "Reached the Grand Finale of Smart India Hackathon (SIH) 2025 building real-world hardware and software engineering solutions.",
  },
  {
    id: "M-02",
    year: "2026",
    title: "Anveshan 2026 — National Finalist",
    rank: "NATIONAL FINALIST",
    accent: "#9B7CFF",
    detail:
      "Selected as National Finalist at the Anveshan 2026 student research and innovation convention.",
  },
  {
    id: "M-03",
    year: "2026",
    title: "TechUtsav 2026 — 1st Place",
    rank: "1ST PLACE",
    accent: "#FECC1B",
    detail:
      "Secured 1st Place at TechUtsav 2026 engineering innovation competition.",
  },
  {
    id: "M-04",
    year: "2025",
    title: "ADCET Hackathon 2025 — Winner",
    rank: "WINNER",
    accent: "#34D399",
    detail:
      "Won 1st Place at ADCET Hackathon 2025 building an end-to-end IoT and software engineering prototype.",
  },
  {
    id: "M-05",
    year: "2025",
    title: "Samsung Solve for Tomorrow 2025 — Top 40",
    rank: "TOP 40 NATIONWIDE",
    accent: "#FFB35C",
    detail:
      "Ranked among the Top 40 teams nationwide in Samsung Solve for Tomorrow 2025 for sustainable technology innovation.",
  },
] as const;

export const signalRunCheckpoints = [
  {
    id: "ai",
    code: "NODE_01",
    title: "AI & ML Systems",
    color: "#9B7CFF",
    x: 0.24,
    y: 0.35,
    summary:
      "Battery RUL Prediction (11.88-cycle MAE across XGBoost, LSTM+Attention & Transformers) and AURA-CX Golden Profile matching (>0.92 cosine similarity).",
    route: "/projects/battery-rul",
  },
  {
    id: "cv",
    code: "NODE_02",
    title: "Computer Vision",
    color: "#56D8FF",
    x: 0.54,
    y: 0.62,
    summary:
      "Multi-camera CCTV analytics on AWS SageMaker ml.g4dn.xlarge GPUs (~325 ms latency, 5 CV models, >90% cloud inference reduction via FFmpeg & MediaMTX).",
    route: "/projects/computer-vision",
  },
  {
    id: "hw",
    code: "NODE_03",
    title: "Embedded & IoT",
    color: "#FECC1B",
    x: 0.8,
    y: 0.38,
    summary:
      "PunarJAL automated greywater treatment (ESP32, pH/TDS/Turbidity, PACL dosing, Blynk & ThingSpeak) and sub-200 ms industrial P10 RGB LED displays.",
    route: "/projects/punarjal",
  },
] as const;
