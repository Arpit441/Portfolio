export const portfolio = {
  name: 'Arpit Gupta',
  title: 'AI Engineer',
  tagline:
    'Building production LLM systems — RAG pipelines, agentic workflows, and FastAPI backends with a focus on retrieval quality and observability.',
  email: 'arpitgupta3687@gmail.com',
  phone: '+91 8279756336',
  location: 'India',
  availability: 'Open to opportunities',
  social: {
    github: 'https://github.com/Arpit441',
    linkedin: 'https://www.linkedin.com/in/arpit-gupta-b9745a278/',
  },
  about: {
    bio: `AI Engineer with 2+ years of experience building LLM-powered applications and backends. My work spans RAG pipelines (embeddings, vector search, hybrid retrieval), agentic workflows (ReAct, tool use, multi-step orchestration), and prompt engineering — with LangGraph-style systems, FastAPI services, and API model integration (Gemini, Groq, OpenAI). Familiar with reranking, chunking, and fine-tuning basics (LoRA/QLoRA). I focus on practical, production-ready systems — retrieval quality, cost control, and observability — not just demo prompts.`,
    highlights: [
      { label: 'Years Experience', value: '2+' },
      { label: 'Production AI Projects', value: '3' },
      { label: 'CGPA (BITS Pilani)', value: '7.2' },
    ],
  },
  skills: [
    {
      category: 'RAG & Vector Search',
      items: [
        'RAG Pipelines',
        'Hybrid Search (Dense + BM25)',
        'Cohere Rerank',
        'FAISS & Chroma',
        'sentence-transformers & BGE',
      ],
    },
    {
      category: 'Agentic AI',
      items: [
        'LangChain & LlamaIndex',
        'ReAct Pattern',
        'Tool Use & Function Calling',
        'Multi-step Workflows',
        'Memory Management',
      ],
    },
    {
      category: 'Fine-tuning & ML',
      items: ['LoRA', 'QLoRA', 'Prompt Engineering', 'GenAI', 'OCR & Vision LLMs'],
    },
    {
      category: 'Languages & Backend',
      items: [
        'Python',
        'Java',
        'JavaScript (ES6+)',
        'FastAPI',
        'Spring Boot',
        'Node.js',
        'Docker',
        'Microservices',
      ],
    },
  ],
  projects: [
    {
      title: 'Code Archaeologist',
      description:
        'Production-style RAG codebase explorer using FastAPI, ChromaDB, and Gemini/Groq. Answers natural language questions with grounded citations via AST/symbol chunking, hybrid BM25+dense fusion, cross-encoder rerank, and incremental ingest. Deployed on Render with rate limits and eval harness.',
      tags: ['FastAPI', 'ChromaDB', 'RAG', 'Gemini', 'Docker'],
      liveUrl: 'https://code-archaelogist.onrender.com/',
      githubUrl: '',
      featured: true,
      deployed: true,
    },
    {
      title: 'Multi-Agent Orchestration Framework',
      description:
        'Custom multi-agent graph engine in Python/FastAPI with shared state, HITL checkpoints, retries, and crash-resumable runs. Shipped research and support workflows with bounded ReAct, token budgets, circuit breakers, and a live SSE trace dashboard.',
      tags: ['Python', 'FastAPI', 'LangChain', 'ReAct', 'SSE'],
      liveUrl: 'https://multi-agent-orchestration-1.onrender.com/',
      githubUrl: '',
      featured: true,
      deployed: true,
    },
    {
      title: 'Document Analyzer & Intelligent Classifier',
      description:
        'Vision LLM (Gemini 1.5 Flash) + OCR pipeline extracting structured JSON from unstructured PDFs. React + Flask dashboard with confidence scoring and failure mode detection — 70% extraction accuracy with automated compliance validation.',
      tags: ['Gemini', 'OCR', 'React', 'Flask', 'IDP'],
      liveUrl: '',
      githubUrl: 'https://github.com/Arpit441/Document-Analyzer-Intelligent-Classifier',
      featured: false,
      deployed: false,
    },
  ],
  experience: [
    {
      role: 'AI Engineer',
      company: 'ADAEQUARE',
      period: 'Apr 2025 — Present',
      description:
        'Built a RAG chatbot using LangChain and vector stores, improving document retrieval and reducing support response time by ~60%. Developed an IDP pipeline with OCR and generative AI for multi-document loan bundle classification. Designed a business-priority rules engine for compliance validation (~75% accuracy improvement). Containerized AI services with Docker for consistent staging and production deployments.',
    },
    {
      role: 'Software Engineer 1',
      company: 'Veritas Prime',
      period: 'May 2024 — Feb 2025',
      description:
        'Contributed to feature development and bug fixes for executor-side components of the query engine. Optimized executor-side code paths, reducing runtime by approximately 45%.',
    },
  ],
  education: {
    school: 'Birla Institute of Technology and Science, Pilani',
    degree: 'B.E. in Electronics and Instrumentation',
    period: 'Jul 2020 — Jun 2024',
    gpa: '7.2 CGPA',
    minor: 'Computer and Intelligence',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management',
      'System Design',
      'AI, ML & GenAI',
    ],
  },
}
