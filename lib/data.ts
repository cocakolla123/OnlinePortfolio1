export const person = {
  name: "Sai Kolla",
  roles: [
    "Software Engineer",
    "AI Builder",
    "Full-Stack Developer",
    "LLM Engineer",
    "Creative Technologist",
  ],
  tagline:
    "Building production systems, fine-tuned LLMs, and AI-powered products.",
  about: `I'm a Computer Science graduate from Arizona State University with a drive for building things that matter. From shipping full-stack React + Spring Boot features at First Citizens Bank to fine-tuning Llama-3.2 with QLoRA and building AI-powered WordPress plugins, I sit at the intersection of engineering rigour and creative problem-solving. I thrive in fast-paced teams and love turning ambitious ideas into working software.`,
  stats: [
    { value: "2", label: "Internships" },
    { value: "3+", label: "AI Projects" },
    { value: "200+", label: "Hackathon Participants" },
    { value: "2", label: "Certifications" },
  ],
  email: "sailokesh.kolla@gmail.com",
  github: "https://github.com/cocakolla123",
  linkedin: "https://www.linkedin.com/in/sai-kolla-424977187/",
  resume: "/resume.pdf",
  photo: "/profile.jpg",
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  accent: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    company: "First Citizens Bank",
    role: "Software Engineering Intern",
    location: "Phoenix, AZ",
    period: "June 2023 – August 2025",
    accent: "#7c3aed",
    bullets: [
      "Developed full-stack application features using JavaScript and React across production banking systems.",
      "Built backend REST APIs and services with Java and Spring Boot supporting mission-critical workflows.",
      "Wrote unit and integration tests (JUnit / Mockito) ensuring reliability of production services.",
      "Collaborated within Agile SCRUM teams across multiple development cycles.",
    ],
  },
  {
    company: "Alameda County ITD",
    role: "Software Engineering Intern",
    location: "Oakland, CA",
    period: "June 2021 – August 2021",
    accent: "#06b6d4",
    bullets: [
      "Built Vue.js web applications for citizen-facing services, including logic-driven survey workflows used by county residents.",
      "Created a reusable HTML component library compatible with Node.js, Vue.js, and AngularJS deployed across multiple county websites.",
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  period?: string;
  description: string;
  bullets: string[];
  tags: string[];
  links: { label: string; url: string }[];
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
};

export const projects: Project[] = [
  {
    title: "AI Powered Chatbot WordPress Plugin",
    subtitle: "Vloe Advertising",
    period: "Aug 2024 – May 2025",
    description:
      "Full-stack platform for generating customizable AI chatbot plugins that can be embedded into any WordPress site with flexible knowledge base ingestion and dynamic LLM-powered responses.",
    bullets: [
      "Designed and built the complete full-stack platform — frontend UI, Python backend, and PHP WordPress plugin layer.",
      "Implemented flexible knowledge base ingestion supporting variable data inputs for context-aware responses.",
      "Integrated LLM APIs to deliver dynamic, context-aware chatbot responses within the plugin.",
      "Designed end-to-end workflows connecting frontend, backend AI processing, and WordPress plugin runtime.",
    ],
    tags: ["Python", "PHP", "WordPress", "LLM APIs", "FastAPI", "Full-Stack"],
    links: [],
    featured: true,
    accentFrom: "#7c3aed",
    accentTo: "#06b6d4",
  },
  {
    title: "Instruction-Tuned Llama-3.2-3B",
    subtitle: "ASU CSE476 — ML Engineering",
    description:
      "Fine-tuned Meta's Llama-3.2-3B language model using QLoRA 4-bit quantization for compute-efficient training, with a FastAPI inference endpoint for GPU-hosted serving.",
    bullets: [
      "Fine-tuned Llama-3.2-3B using QLoRA 4-bit quantization for compute-efficient training.",
      "Engineered a ~12K sample training dataset combining instruction-response corpora.",
      "Improved reasoning quality via Chain-of-Thought prompt strategies; tuned inference params to reduce hallucinations.",
      "Built FastAPI REST API for GPU-hosted model inference and serving.",
    ],
    tags: [
      "Python",
      "Hugging Face",
      "QLoRA",
      "Llama 3.2",
      "FastAPI",
      "NLP",
      "PyTorch",
    ],
    links: [],
    featured: true,
    accentFrom: "#06b6d4",
    accentTo: "#7c3aed",
  },
  {
    title: "DubHacks",
    subtitle: "Co-Founder · Director of Technology & Sponsorships",
    period: "2019 – 2022",
    description:
      "Founded and ran an annual high school hackathon with 200+ participants each year, managing the technology stack, sponsorships, and event infrastructure.",
    bullets: [
      "Co-founded and ran DubHacks annually from 2019 to 2022 with 200+ participants per event.",
      "Served as Director of Technology & Sponsorships, overseeing the website, platform, and sponsor relationships.",
      "Built and maintained dubhacks.org throughout the program's lifespan.",
    ],
    tags: ["Hackathon", "Entrepreneurship", "Web Dev", "Event Tech"],
    links: [{ label: "dubhacks.org", url: "http://www.dub-hacks.org" }],
    featured: false,
    accentFrom: "#f59e0b",
    accentTo: "#ef4444",
  },
];

export type SkillCategory = {
  label: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "PHP"],
  },
  {
    label: "Frameworks",
    skills: [
      "React",
      "Spring Boot",
      "Hibernate / JPA",
      "FastAPI",
      "Vue.js",
      "AngularJS",
      "Node.js",
    ],
  },
  {
    label: "Databases & Infra",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Kafka",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    label: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, RDS, VPC)",
      "Azure",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    label: "AI / ML",
    skills: [
      "Hugging Face Transformers",
      "scikit-learn",
      "NumPy",
      "Pandas",
      "SHAP & LIME",
      "Matplotlib / Seaborn",
      "QLoRA",
    ],
  },
  {
    label: "Security & Testing",
    skills: ["OAuth2 / JWT", "IAM", "JUnit", "Mockito", "ISC2 CC", "AWS CCP"],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  period: string;
  accent: string;
};

export const certifications: Certification[] = [
  {
    name: "Certified in Cybersecurity (CC)",
    issuer: "ISC2",
    period: "Jun 2025 – May 2028",
    accent: "#7c3aed",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    period: "Feb 2026 – Feb 2029",
    accent: "#f59e0b",
  },
];
