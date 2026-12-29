export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'ai-rural-attendance-system',
    title: 'AI Rural Area Attendance System',
    type: 'AI & Computer Vision System',
    role: 'AI & Full-Stack Developer',
    tech: ['Python', 'AI / Computer Vision', 'Flask', 'SQL', 'Web App'],
    description:
      'An AI-based attendance system engineered for rural areas with low-connectivity resilience, fast automated check-ins, and reliable record syncing.',
    overview:
      'A practical, AI-powered attendance management platform tailored for schools and organizations in rural areas. Designed to minimize manual roll-call effort, operate smoothly on modest hardware, and provide administrators with clear attendance analytics.',
    architecture:
      'Combines an AI recognition pipeline with a lightweight Python/Flask backend and structured SQL database storage. Handles offline-friendly or low-bandwidth usage patterns gracefully.',
    implementation:
      'Built automated attendance capture, student/staff roster management, daily report generation, and an intuitive web dashboard for easy adoption by non-technical staff.',
    stats: [
      { value: 'AI', label: 'Automated check-in' },
      { value: 'Rural', label: 'Low-bandwidth ready' },
      { value: 'GitHub', label: 'Source available' },
    ],
    myRole: [
      'Designed and built the AI-powered attendance workflow for rural deployments.',
      'Developed the backend API and database schema for attendance logs and reports.',
      'Created a clean, easy-to-use interface for teachers and administrators.',
    ],
    images: ['/Projects/c-study/02_CSP.webp', '/Projects/c-study/01_CSP.webp'],
    hoverImage: '/Projects/c-study/02_CSP.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://github.com/AbdulRahmanAnasA',
  },
  {
    id: 2,
    slug: 'smart-specialized-billing-software',
    title: 'Smart Specialized Billing Software',
    type: 'Client Business Software',
    role: 'Full-Stack Developer',
    tech: ['MERN Stack', 'React', 'Node.js', 'SQL / MySQL', 'REST API'],
    description:
      'Custom client billing software built to streamline invoicing, tax calculations, inventory tracking, and fast receipt generation.',
    overview:
      'A specialized, client-focused billing solution designed to replace manual spreadsheets and slow legacy tools. Offers quick invoice creation, accurate itemization, customer history, and downloadable billing summaries.',
    architecture:
      'Built with a responsive React frontend connected to a robust backend API and relational/document storage for reliable invoice numbering, product catalogs, and transaction history.',
    implementation:
      'Implemented rapid billing workflows, automatic totals and tax calculations, search and filter over past invoices, and clean printable/exportable bill layouts.',
    stats: [
      { value: 'Fast', label: 'One-click invoicing' },
      { value: 'Client', label: 'Production delivery' },
      { value: 'Accurate', label: 'Automated totals' },
    ],
    myRole: [
      'Gathered client requirements and designed the specialized billing workflow.',
      'Built the full-stack application including invoice generation and sales tracking.',
      'Delivered a fast, responsive UI tailored for daily counter operations.',
    ],
    images: ['/Projects/financeTracker/01_FT.webp'],
    hoverImage: '/Projects/financeTracker/01_FT.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
  {
    id: 3,
    slug: 'whatsapp-meta-api-rag-automation',
    title: 'WhatsApp Meta API RAG Automation',
    type: 'AI Agent & Workflow Automation',
    role: 'AI Automation Developer',
    tech: ['WhatsApp Meta API', 'n8n', 'Pinecone', 'Mistral AI', 'RAG'],
    description:
      'An end-to-end WhatsApp automation powered by Meta Cloud API and a RAG pipeline that answers customer queries accurately from your knowledge base.',
    overview:
      'Connects the official WhatsApp Business Meta API with a Retrieval-Augmented Generation (RAG) engine so businesses can deliver instant, context-accurate replies on WhatsApp 24/7.',
    architecture:
      'Incoming WhatsApp messages hit a webhook orchestrated in n8n, which retrieves relevant document chunks from Pinecone vector storage and feeds them to an LLM (Mistral AI) before replying via the Meta Graph API.',
    implementation:
      'Built automated webhook verification, knowledge-base ingestion, semantic vector search, session-aware message routing, and fallback responses for out-of-scope queries.',
    stats: [
      { value: '24/7', label: 'Automated replies' },
      { value: 'RAG', label: 'Grounded answers' },
      { value: 'Meta API', label: 'Official WhatsApp' },
    ],
    myRole: [
      'Integrated the WhatsApp Business Meta API webhooks and message templates.',
      'Built the RAG retrieval pipeline using Pinecone and n8n automation workflows.',
      'Tuned prompt engineering and fallbacks for accurate customer support.',
    ],
    images: ['/Projects/c-study/03_CSP.webp', '/Projects/c-study/02_CSP.webp'],
    hoverImage: '/Projects/c-study/03_CSP.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
  {
    id: 4,
    slug: 'ai-psychometric-test-website',
    title: 'AI Psychometric Test Website',
    type: 'AI Assessment Platform',
    role: 'Full-Stack & AI Developer',
    tech: ['React', 'Next.js', 'AI Agents', 'REST API', 'Tailwind CSS'],
    description:
      'An interactive AI-driven psychometric testing platform that guides users through assessments and generates personalized, structured insights.',
    overview:
      'A modern web platform for psychometric evaluations combining a distraction-free assessment UI with AI-assisted scoring, trait breakdowns, and clear, actionable feedback reports.',
    architecture:
      'Responsive multi-step React/Next.js assessment engine paired with an AI evaluation backend that processes user responses and structures personalized result summaries.',
    implementation:
      'Implemented timed/stepped question flows, progress tracking, automated score aggregation, and AI-generated interpretation cards tailored to each participant.',
    stats: [
      { value: 'AI', label: 'Personalized reports' },
      { value: 'Interactive', label: 'Multi-step flow' },
      { value: 'Responsive', label: 'Mobile & desktop' },
    ],
    myRole: [
      'Built the responsive multi-step assessment interface and progress UX.',
      'Integrated AI scoring and personalized report generation.',
      'Structured clean result views for easy interpretation.',
    ],
    images: ['/Projects/HMS/01_HMS.webp'],
    hoverImage: '/Projects/HMS/01_HMS.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
  {
    id: 5,
    slug: 'bootstrap-blog',
    title: 'Bootstrap-Blog',
    type: 'Responsive Blogging Website',
    role: 'Frontend Developer',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
    description:
      'A responsive and visually appealing blogging website built using Bootstrap to practice layout grids, navigation, and reusable UI components.',
    overview:
      'Bootstrap Blog is a responsive and visually appealing blogging website built using Bootstrap. This project was designed to provide hands-on experience with Bootstrap layout and design components, making it a practical foundation for mastering front-end development and responsive web design.',
    architecture:
      'Structured with semantic HTML5 and Bootstrap grid utilities to adapt smoothly across desktop, tablet, and mobile viewports. Reusable card, navbar, and article layout components keep the interface clean and consistent.',
    implementation:
      'Implemented responsive navigation, featured post sections, categorized blog cards, and clean typography using Bootstrap components and custom CSS overrides.',
    stats: [
      { value: '100%', label: 'Responsive layout' },
      { value: 'Bootstrap', label: 'UI framework' },
      { value: 'GitHub', label: 'Open source' },
    ],
    myRole: [
      'Designed and built the responsive blogging layout using Bootstrap grid and utility classes.',
      'Created reusable navigation, article cards, and footer components.',
      'Tested responsiveness across desktop and mobile screen sizes.',
    ],
    images: ['/Projects/blogsite/01_blog.webp'],
    hoverImage: '/Projects/blogsite/01_blog.webp',
    github: 'https://github.com/AbdulRahmanAnasA/Bootstrap-Blog',
    liveUrl: 'https://github.com/AbdulRahmanAnasA/Bootstrap-Blog',
  },
  {
    id: 6,
    slug: 'crud-api-react',
    title: 'CRUD Using API - React',
    type: 'Frontend Web Application',
    role: 'React Developer',
    tech: ['React', 'JavaScript', 'REST API', 'CSS'],
    description:
      'A React application demonstrating full Create, Read, Update, and Delete (CRUD) operations integrated with a REST API.',
    overview:
      'A clean React CRUD application focused on managing data through REST API requests, handling asynchronous state updates, and providing an intuitive interface for creating, viewing, editing, and deleting records.',
    architecture:
      'Uses modular React components with client-side state management synced to REST API endpoints for create, read, update, and delete workflows.',
    implementation:
      'Implemented form handling, API integration for all CRUD verbs, dynamic UI updates after mutations, and clear feedback for user actions.',
    stats: [
      { value: '4 Ops', label: 'Create, Read, Update, Delete' },
      { value: 'React', label: 'Component architecture' },
      { value: 'REST', label: 'API integration' },
    ],
    myRole: [
      'Built React components for listing, creating, editing, and deleting records.',
      'Integrated REST API calls and managed asynchronous loading and state updates.',
      'Published the source code on GitHub.',
    ],
    images: ['/Projects/financeTracker/01_FT.webp'],
    hoverImage: '/Projects/financeTracker/01_FT.webp',
    github: 'https://github.com/AbdulRahmanAnasA/CRUD-using-API-REACT-',
    liveUrl: 'https://github.com/AbdulRahmanAnasA/CRUD-using-API-REACT-',
  },
  {
    id: 7,
    slug: 'ai-rag-chatbot',
    title: 'AI Chatbot with RAG Pipeline',
    type: 'Generative AI Application',
    role: 'AI & Full-Stack Developer',
    tech: ['Pinecone', 'n8n', 'Mistral AI', 'RAG', 'AI Agents'],
    description:
      'An AI chatbot powered by a Retrieval-Augmented Generation (RAG) pipeline using Pinecone, n8n workflows, and Mistral AI.',
    overview:
      'Built an intelligent chatbot that grounds LLM responses in external knowledge using a Retrieval-Augmented Generation (RAG) pipeline. Vector embeddings are stored and queried via Pinecone, orchestrated with n8n automation workflows, and answered using Mistral AI.',
    architecture:
      'Documents are ingested, chunked, and indexed as vectors in Pinecone. User queries flow through an n8n workflow that retrieves relevant context from Pinecone and passes it to Mistral AI to produce grounded, context-aware answers.',
    implementation:
      'Combined no-code/low-code workflow automation (n8n) with vector search (Pinecone) and Mistral AI to deliver an extensible RAG chatbot pipeline.',
    stats: [
      { value: 'RAG', label: 'Retrieval-augmented' },
      { value: 'Pinecone', label: 'Vector database' },
      { value: 'Mistral AI', label: 'LLM engine' },
    ],
    myRole: [
      'Designed the end-to-end RAG workflow in n8n.',
      'Configured Pinecone vector storage and semantic retrieval.',
      'Integrated Mistral AI for context-grounded responses.',
    ],
    images: ['/Projects/c-study/02_CSP.webp'],
    hoverImage: '/Projects/c-study/02_CSP.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
  {
    id: 8,
    slug: 'mern-ecommerce',
    title: 'Mini E-Commerce Website',
    type: 'Full-Stack Web Application',
    role: 'MERN Stack Developer',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'MERN Stack'],
    description:
      'A mini e-commerce web application built with the MERN stack featuring product browsing and full-stack data management.',
    overview:
      'A full-stack mini e-commerce platform developed with MongoDB, Express.js, React, and Node.js to cover core online shopping workflows and backend API integration.',
    architecture:
      'Follows a classic MERN architecture with a React frontend consuming an Express/Node.js REST API backed by MongoDB.',
    implementation:
      'Implemented product display, interactive UI flows, and backend persistence for managing catalog data.',
    stats: [
      { value: 'MERN', label: 'Full-stack architecture' },
      { value: 'REST API', label: 'Express & Node.js' },
      { value: 'MongoDB', label: 'Database layer' },
    ],
    myRole: [
      'Built the full-stack MERN application from frontend UI to backend APIs.',
      'Structured MongoDB data models and Express routes.',
    ],
    images: ['/Projects/ecommerce/01_EC.webp'],
    hoverImage: '/Projects/ecommerce/01_EC.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
  {
    id: 9,
    slug: 'blood-bank-sql',
    title: 'SQL Blood Bank Management System',
    type: 'Database Management System',
    role: 'Database & Backend Developer',
    tech: ['SQL', 'MySQL', 'Database Design', 'Normalization'],
    description:
      'A relational database system for managing blood bank donors, inventory, and requests using SQL.',
    overview:
      'A structured SQL-based Blood Bank Management System designed to organize donor records, blood group inventory, and hospital/patient requests with relational integrity.',
    architecture:
      'Uses normalized relational tables in SQL/MySQL with primary and foreign key constraints to track donors, stock levels, and transactions accurately.',
    implementation:
      'Authored relational schemas, SQL queries for inventory tracking and donor lookup, and data integrity constraints.',
    stats: [
      { value: 'SQL', label: 'Relational queries' },
      { value: 'MySQL', label: 'Database engine' },
      { value: '3NF', label: 'Schema design' },
    ],
    myRole: [
      'Designed the relational database schema for donors, blood inventory, and requests.',
      'Wrote SQL queries for managing and retrieving blood bank records.',
    ],
    images: ['/Projects/HMS/01_HMS.webp'],
    hoverImage: '/Projects/HMS/01_HMS.webp',
    github: 'https://github.com/AbdulRahmanAnasA',
    liveUrl: 'https://www.linkedin.com/in/abdulrahmananas123456/',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}
