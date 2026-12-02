// All portfolio content lives here — edit this file to update the site.

export const PROFILE = {
  name: 'Dhruthi',
  initial: 'S.',
  role: 'Generative AI & Agentic AI Engineer',
  city: 'Bengaluru, India',
  pitch: 'I build AI agents that do real work: multi-agent assistants, enterprise RAG and secure workflows on Google Cloud.',
  email: 'dhruthi1rao@gmail.com',
  linkedin: 'https://linkedin.com/in/dhruthi-s-rao-31a466163',
}

export const STATS = [
  { value: 5, suffix: ' yrs', label: 'building enterprise AI' },
  { value: 70, suffix: '%', label: 'retrieval accuracy gain, SharePoint RAG' },
  { value: 30, suffix: '%', label: 'of L1 tasks automated, ServiceNow agents' },
  { value: 40, suffix: '%', label: 'less manual shipment tracking' },
  { value: 10, suffix: 'M+', label: 'rows queried by text-to-SQL' },
  { value: 2, suffix: '', label: 'cloud certifications: Google PMLE, AWS' },
]

export const WORK = [
  { title: 'ServiceNow Multi-Agent Assistant', impact: '~30% of L1 tasks automated', desc: 'Agentic workflow for incident triage, ticket creation, tracking, resolution help and closure, with controlled API actions.', tags: ['Python', 'LangGraph', 'LangChain', 'REST APIs'] },
  { title: 'SharePoint RAG Agent', impact: '~70% better retrieval accuracy', desc: 'Chunking, embeddings, FAISS vector search and metadata filtering, with document-freshness checks.', tags: ['Embeddings', 'FAISS', 'Metadata filtering'] },
  { title: 'Gemini Enterprise Workflows', impact: 'Google Cloud agentic AI', desc: 'Enterprise-oriented AI workflows on Gemini, Vertex AI and Google ADK with LangGraph and AlloyDB.', tags: ['Vertex AI', 'Gemini', 'Google ADK', 'AlloyDB'] },
  { title: 'AI Observability & Shipment Tracking', impact: '~40% less manual tracking', desc: 'Intent classification, SQL generation, shipment monitoring and NLP summaries with persistent context.', tags: ['Python', 'LangGraph', 'SQL'] },
  { title: 'Text-to-SQL with ReAct', impact: '10M+ row datasets', desc: 'ReAct reasoning and dynamic few-shot prompting turn plain questions into SQL.', tags: ['ReAct', 'Few-shot', 'SQL'] },
  { title: 'LLM Red-Teaming for BFSI', impact: 'Secure agentic AI', desc: 'Adversarial prompt testing, jailbreak detection, guardrails and secure prompt engineering for banking workflows.', tags: ['Guardrails', 'Prompt injection', 'RBAC'] },
]

export const JOBS = [
  { company: 'Capgemini', role: 'Senior Consultant', when: 'Sep 2026 – Present', points: ['Agentic AI proofs of concept in Banking & Financial Services', 'Multi-agent workflows with Python, LangChain and LangGraph', 'GenAI and LLM integration on Google Cloud', 'LLM security testing, red-teaming and guardrails'] },
  { company: 'NTT DATA', role: 'Services IT Dev Program Sr. Associate II', when: 'Mar 2022 – Sep 2026', points: ['Python AI automation with Generative AI, LangChain and LangGraph', 'SharePoint RAG, ServiceNow agents and shipment-monitoring workflows', 'Integrated AI with ServiceNow, SharePoint, SQL and REST APIs'] },
  { company: 'APS College of Engineering', role: 'B.E., Information Science & Engineering', when: '2015 – 2019', points: ['Bengaluru'] },
]

export const SKILLS: [string, string[]][] = [
  ['Agentic AI', ['Google ADK', 'LangChain', 'LangGraph', 'LangSmith', 'Multi-agent', 'Tool calling', 'ReAct']],
  ['Google Cloud & AI', ['Vertex AI', 'Gemini', 'GCP', 'Model integration']],
  ['RAG & Data', ['RAG', 'Embeddings', 'FAISS', 'ChromaDB', 'Vector search', 'Metadata filtering']],
  ['Programming', ['Python', 'SQL', 'FastAPI', 'Flask', 'REST', 'Pydantic']],
  ['Cloud & Ops', ['AWS', 'Azure', 'Docker', 'CI/CD', 'Monitoring']],
  ['AI Security', ['Prompt-injection prevention', 'Guardrails', 'RBAC', 'Data masking']],
]

// Words that orbit around you in the 360° section
export const ORBIT_WORDS = ['LangGraph', 'Gemini', 'Vertex AI', 'Google ADK', 'RAG', 'FAISS', 'Python', 'Multi-agent', 'Guardrails', 'LangChain', 'FastAPI', 'Red-teaming']

// AI clips and photos sit next to this file.
import work from './work.mp4'
import left from './left.mp4'
import right from './right.mp4'
import hello from './hello.mp4'
import orbit from './orbit.mp4'
import character from './character.jpg'
import photo from './photo.jpg'

export const CLIPS = { work, left, right, hello, orbit }
export const PHOTO = character // AI character still (fallback + poster)
export const REAL_PHOTO = photo

// Set to false before going live to hide the clip-loading panel
export const SHOW_STUDIO = false
