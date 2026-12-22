import { SiUml, SiOpenapiinitiative, SiFlyway, SiQdrant, SiSqlalchemy } from 'react-icons/si'
import {
  TbSql,
  TbApi,
  TbInfinity,
  TbSchema,
  TbGraph,
  TbVector,
  TbTimeline,
  TbHierarchy,
  TbRoute,
  TbCube3dSphere,
  TbHorse,
  TbBrandApple,
  TbBinaryTree,
} from 'react-icons/tb'
import {
  FiMic,
  FiVolume2,
  FiCpu,
  FiClipboard,
  FiShield,
  FiRepeat,
  FiCheckSquare,
  FiCoffee,
  FiBookOpen,
  FiCompass,
  FiBox,
  FiTriangle,
} from 'react-icons/fi'
import gorm from '../assets/gorm.svg'
import sqlServer from '../assets/microsoftsqlserver.svg'
import playwright from '../assets/playwright.svg'
import React from 'react'
import { FiAperture, FiFilm, FiLayers, FiPenTool, FiSliders } from 'react-icons/fi'
import {
  FaJava,
  FaAws,
  FaDatabase,
  FaCode,
  FaDiagramProject,
  FaFlask,
  FaRobot,
  FaWandMagicSparkles,
  FaNetworkWired,
} from 'react-icons/fa6'
import {
  SiGo,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiGin,
  SiSpringboot,
  SiReact,
  SiQt,
  SiPostgresql,
  SiMongodb,
  SiSwagger,
  SiDocker,
  SiGithubactions,
  SiGit,
  SiGithub,
  SiGitlab,
  SiPostman,
  SiApachejmeter,
  SiMermaid,
  SiDiagramsdotnet,
  SiMinio,
  SiCloudinary,
  SiRedis,
  SiApachekafka,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiThreedotjs,
  SiWebgl,
  SiFastapi,
  SiSqlite,
  SiCloudflare,
  SiVercel,
  SiPytest,
  SiJunit5,
  SiJsonwebtokens,
  SiPytorch,
} from 'react-icons/si'
import codex from '@lobehub/icons-static-svg/icons/codex.svg'
import openai from '@lobehub/icons-static-svg/icons/openai.svg'
import mmf from '../assets/mental-model-first.png'

export const agent = 'AI Agents'
export const created = 'Mental Model First'
export const groups = [
  ['Languages', FaCode, 'Go|Java|Python', 'JavaScript|TypeScript'],
  [
    'Backend',
    FaNetworkWired,
    'Gin|Spring Boot|RESTful API|Authentication & Authorization|Swagger|API Specification',
    'FastAPI|WebSocket|JWT',
    'Kafka',
  ],
  [
    'Data',
    FaDatabase,
    'SQL|PostgreSQL|SQL Server|MongoDB|GORM|Ent|Atlas|Database Design',
    'SQLite|Qdrant|SQLAlchemy|Flyway',
    'Redis',
  ],
  [
    'Interfaces',
    FaWandMagicSparkles,
    'React|PyQt6',
    'Next.js|Tailwind CSS|Vite|Three.js|WebGL|GLSL|Remotion',
  ],
  [
    'Infrastructure',
    FaNetworkWired,
    'Docker|CI/CD|AWS EC2|GitHub Actions|MinIO|Cloudinary|Git|GitHub|GitLab',
    'Docker Compose|Cloudflare Pages|Vercel',
  ],
  ['Testing', FaFlask, 'Postman|JMeter', 'Playwright|JUnit|Mockito|TestNG|Pytest'],
  [
    'Analysis & design',
    FaDiagramProject,
    'Requirement Analysis|ERD|MVC Architecture|UML|Process Diagram|Sequence Diagram|Draw.io|PlantUML|Mermaid',
  ],
  ['AI integration', FaRobot, '', 'RAG|Embeddings|STT|TTS|LLM Integration|PyTorch'],
  [
    agent,
    FaRobot,
    'Codex|ChatGPT',
    'Ponytail|Taste Skill|Apple Design|Video Shotcraft|Remotion Skills',
    'Agent Harness Engineering',
    created,
  ],
]
export const levels = ['Core', 'Applied', 'Exploring', 'Created by me']
export const skills = groups.flatMap(([domain, icon, ...lists], index) =>
  lists.flatMap((list, i) =>
    list ? list.split('|').map((name) => ({ name, domain, icon, index, level: levels[i] })) : [],
  ),
)
export const byName = Object.fromEntries(skills.map((s) => [s.name, s]))
const icons = {
  Go: SiGo,
  Java: FaJava,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Gin: SiGin,
  'Spring Boot': SiSpringboot,
  React: SiReact,
  PyQt6: SiQt,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Swagger: SiSwagger,
  Docker: SiDocker,
  'AWS EC2': FaAws,
  'GitHub Actions': SiGithubactions,
  Git: SiGit,
  GitHub: SiGithub,
  GitLab: SiGitlab,
  Postman: SiPostman,
  JMeter: SiApachejmeter,
  Mermaid: SiMermaid,
  'Draw.io': SiDiagramsdotnet,
  MinIO: SiMinio,
  Cloudinary: SiCloudinary,
  Redis: SiRedis,
  Kafka: SiApachekafka,
  'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss,
  Vite: SiVite,
  'Three.js': SiThreedotjs,
  WebGL: SiWebgl,
  FastAPI: SiFastapi,
  SQLite: SiSqlite,
  'Cloudflare Pages': SiCloudflare,
  Vercel: SiVercel,
  Pytest: SiPytest,
  JUnit: SiJunit5,
  JWT: SiJsonwebtokens,
  PyTorch: SiPytorch,
}
const art = {
  GORM: gorm,
  Playwright: playwright,
  'SQL Server': sqlServer,
  Codex: codex,
  ChatGPT: openai,
  [created]: mmf,
}
Object.assign(icons, {
  'RESTful API': TbApi,
  'Authentication & Authorization': FiShield,
  'API Specification': SiOpenapiinitiative,
  WebSocket: FiRepeat,
  SQL: TbSql,
  Ent: TbGraph,
  Atlas: FiCompass,
  'Database Design': TbSchema,
  Qdrant: SiQdrant,
  SQLAlchemy: SiSqlalchemy,
  Flyway: SiFlyway,
  GLSL: TbCube3dSphere,
  Remotion: FiTriangle,
  'CI/CD': TbInfinity,
  'Docker Compose': FiLayers,
  Mockito: FiCoffee,
  TestNG: FiCheckSquare,
  'Requirement Analysis': FiClipboard,
  ERD: TbBinaryTree,
  'MVC Architecture': FiBox,
  UML: SiUml,
  'Process Diagram': TbRoute,
  'Sequence Diagram': TbTimeline,
  PlantUML: TbHierarchy,
  RAG: FiBookOpen,
  Embeddings: TbVector,
  STT: FiMic,
  TTS: FiVolume2,
  'LLM Integration': FiCpu,
  Ponytail: TbHorse,
  'Agent Harness Engineering': FiSliders,
  'Apple Design': TbBrandApple,
  'Taste Skill': FiPenTool,
  'Video Shotcraft': FiAperture,
  'Remotion Skills': FiFilm,
})
export function Logo({ name }) {
  const Icon = icons[name] || byName[name].icon
  return art[name] ? (
    <img alt="" className={name === created ? 'mmf-mark' : 'agent-mark'} src={art[name]} />
  ) : (
    <Icon aria-hidden="true" />
  )
}
export const stories = {
  Go: 'My starting point for backend services. I use Gin to route requests, PostgreSQL to store data and Docker to run the pieces together.',
  Codex:
    'I work with Codex to prototype ideas, review changes and test interactions. This particle portrait was one of our experiments.',
  [created]:
    'I built this open-source agent skill to explain difficult ideas through familiar examples, cause and effect, and interactive visuals.',
  'Three.js':
    'The wave and my portrait share one particle system. A vertex shader moves each point as you scroll.',
  Redis:
    'I’m curious about what happens when cached data goes stale and how to keep it in sync with a database.',
  Kafka:
    'I want to explore how independent services can share events and recover when one falls behind.',
  'Agent Harness Engineering':
    'I’m exploring how tools, context and feedback shape what an agent can do reliably.',
  Ponytail: 'A skill that encourages an agent to find the smallest change that solves the problem.',
  React:
    'I use React to connect interface state to the scenes you see here. Pick a skill and every copy of its logo lights up.',
  Python:
    'I used Python to turn the light and contours in my photo into coordinates for the portrait in The Origin.',
  'Video Shotcraft':
    'A collection of shot recipes for directing motion and building editable videos with AI.',
  'Taste Skill':
    'Design guidance for coding agents, from type and layout to checking the result in a browser.',
  'Apple Design':
    'An agent skill for exploring the typography, materials and interactions of Apple platforms.',
  'Remotion Skills': 'Guidance for building video scenes and timing animations in React.',
  ChatGPT:
    'I use conversations to challenge early ideas. The five chapters of this portfolio started that way.',
}
export const projects = [
  ['Quiz', 'exploding-kittens-quiz', ['Next.js']],
  ['Cognia', 'cognia', ['Cloudflare Pages', 'JavaScript']],
  ['Mental Model First', 'mental-model-first', ['GitHub Actions']],
  ['Mental Model First', 'mental-model-first', [created]],
  ['Bookmark Management', 'bookmark-management', ['Go', 'Gin', 'Swagger']],
  [
    'MiMi AI',
    'mimi-ai',
    [
      'Python',
      'FastAPI',
      'STT',
      'TTS',
      'LLM Integration',
      'Remotion',
      'Playwright',
      'React',
      'WebSocket',
      'Vite',
      'TypeScript',
      'AWS EC2',
    ],
  ],
  [
    'SkillForge',
    'skillforge-bsc',
    ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'JWT', 'Docker Compose'],
  ],
  ['RAG Chunking', 'rag-chunking', ['RAG', 'Qdrant', 'Embeddings', 'PyTorch', 'MinIO', 'Docker']],
  ['FastAPI Book', 'fast-api-book', ['SQLAlchemy']],
]
