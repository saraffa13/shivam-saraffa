import { useRef } from 'react';
import { ArrowUpRight, Award, FileText, Mail, SquareTerminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  SiCodeforces, SiDocker, SiJavascript, SiLangchain, SiLanggraph, SiLeetcode, SiMongodb,
  SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiTypescript, SiX,
} from 'react-icons/si';
import portrait from '../assets/profile.jpg';
import TechGlobe from './TechGlobe.jsx';
import './Hero.css';

const profiles = [
  { label: 'GitHub', icon: <FaGithub />, url: 'https://github.com/saraffa13' },
  { label: 'LinkedIn', icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/shivam-kumar-saraffa-66167a1b8/' },
  { label: 'X', icon: <SiX />, url: 'https://x.com/shivam13537194' },
  { label: 'Codeforces', icon: <SiCodeforces />, url: 'https://codeforces.com/profile/shiv13', compact: true },
  { label: 'LeetCode', icon: <SiLeetcode />, url: 'https://leetcode.com/u/ssaraffa/', compact: true },
];

const technologies = [
  ['TS', 'TypeScript', <SiTypescript color="#489aff" />],
  ['PYTHON', 'Python', <SiPython color="#ffd769" />],
  ['SQL', 'PostgreSQL', <SiPostgresql color="#7dbef7" />],
  ['DOCKER', 'Docker', <SiDocker color="#30aaff" />],
  ['LANGCHAIN', 'LangChain', <SiLangchain />],
  ['LANGGRAPH', 'LangGraph', <SiLanggraph color="#54ff99" />],
  ['NEST', 'NestJS', <SiNestjs color="#ff3f65" />],
  ['JS', 'JavaScript', <SiJavascript color="#f5da40" />],
  ['REACT', 'React', <SiReact color="#59e1ff" />],
  ['NEXT', 'Next.js', <SiNextdotjs />],
  ['NODE', 'Node.js', <SiNodedotjs color="#8cd454" />],
  ['MONGO', 'MongoDB', <SiMongodb color="#56c575" />],
];

const stack = [
  ['AI agents', 'LangChain · Python'],
  ['Retrieval', 'Haystack · Qdrant'],
  ['Frontend', 'React · Next.js'],
  ['Backend', 'NestJS · Node.js'],
  ['Storage', 'PostgreSQL · MongoDB'],
  ['Deploy', 'Docker · Cloud Run'],
];

function Profile() {
  return (
    <aside className="hero-profile flex flex-col items-center">
      <div className="scanner">
        <div className="portrait">
          <svg viewBox="0 0 460 460" role="img" aria-label="Shivam Kumar Saraffa">
            <defs>
              {/* Keep the outline in the source photo's coordinates as the frame scales. */}
              <clipPath id="hero-portrait">
                <path d="
                  M 229 2
                  C 206 2 183 16 171 35
                  C 147 52 158 74 156 119
                  C 150 114 150 131 153 144
                  Q 156 157 166 162
                  Q 170 181 177 192
                  L 178 205
                  C 166 210 161 228 139 239
                  L 40 277 Q 30 279 30 291
                  C 31 354 22 402 13 460
                  H 441
                  Q 428 361 411 282
                  L 310 242
                  Q 287 234 278 212
                  L 278 192
                  Q 288 181 290 163
                  C 299 154 303 139 303 125
                  Q 302 120 298 123
                  C 296 98 307 68 295 53
                  Q 293 34 276 24
                  Q 251 2 229 2 Z"
                />
              </clipPath>
            </defs>
            <image href={portrait} width="460" height="460" clipPath="url(#hero-portrait)" />
          </svg>
        </div>
        <svg viewBox="0 0 320 320" className="absolute inset-0 w-full" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="160" cy="160" r="144" strokeDasharray="78 35.1" opacity=".58" />
          <circle cx="160" cy="160" r="133" strokeWidth="10" strokeDasharray="1.4 4.4" opacity=".54" />
          <circle cx="160" cy="160" r="122" strokeWidth="6" strokeDasharray="104 87.64" className="scanner-spin" />
          <circle cx="160" cy="160" r="109" strokeWidth="2" strokeDasharray="6 5" opacity=".8" />
          {[0, 90, 180, 270].map((angle) => (
            <g key={angle} transform={'rotate(' + angle + ' 160 160)'}>
              <path d="M0 38H39L66 65M160 0V31" strokeWidth="1.5" />
              <circle cx="66" cy="65" r="3" fill="currentColor" />
            </g>
          ))}
        </svg>
      </div>
      <div className="agent-id text-center text-xs uppercase leading-5 tracking-widest">
        Agent_ID &nbsp;<strong>SARAFFA13</strong><br />
        Role &nbsp;<strong>Engineer</strong>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {profiles.map(({ label, icon, url, compact }) => (
          <a key={label} href={url} target="_blank" rel="noreferrer" title={label}
            className={compact ? 'coding-link' : 'profile-link'}>
            {icon}<span className={compact ? 'sr-only' : ''}>{label}</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

function StackTerminal() {
  const panel = useRef(null);
  return (
    <div ref={panel} className="flex min-w-0 flex-col gap-4">
      <div className="console flex-1">
        <div className="console-bar justify-center">
          <span className="lights" aria-hidden="true" />
          terminal@saraffa13
        </div>
        <div className="p-4 leading-6">
          <p><strong>saraffa13</strong> ~ $ ./stack.sh</p>
          <ul className="my-2">
            {stack.map(([layer, tools]) => (
              <li key={layer} className="flex flex-wrap gap-x-2">
                <span className="text-cyan-300">[+]</span>
                <span className="w-[10ch] uppercase">{layer}</span>
                <span className="text-slate-300">{tools}</span>
              </li>
            ))}
          </ul>
          <p aria-hidden="true"><strong>saraffa13</strong> ~ $ <span className="cursor" /></p>
        </div>
      </div>
      <div className="hero-stats flex items-center justify-between">
        <div className="grid flex-1 grid-cols-2 gap-y-4">
          <a href="#experience"><strong>[2023]</strong>First dev role</a>
          <a href="#education"><strong>[NIT H]</strong>Hamirpur</a>
          <a href="#projects"><strong>[RAG]</strong>LiveDocs</a>
          <a href="#certifications"><strong>[Claude]</strong>Certified</a>
        </div>
        <TechGlobe panel={panel} />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="page-section cyber-hero relative flex items-center overflow-hidden font-mono">
      <div aria-hidden="true" className="code-rain">
        {Array.from({ length: 36 }, (_, i) => (
          <span key={i} style={{ top: -(i * 73 % 230), animationDelay: '-' + i * 0.7 + 's' }}>
            {i % 2 ? '01FF1A10C091001101BC' : '1010D7120FA100E01011'}
          </span>
        ))}
      </div>
      <div className="section-shell hero-layout relative">
        <header className="hero-heading">
          <h1>Shivam Kumar Saraffa</h1>
          <p>@saraffa13 · FULL STACK &amp; AI ENGINEER</p>
        </header>
        <Profile />
        <div className="hero-bio flex min-w-0 flex-col gap-4">
          <h2 className="font-mono text-[clamp(1.25rem,1.75vw,1.65rem)] font-bold uppercase leading-tight">
            Building autonomous AI agents &amp; full-stack applications
          </h2>
          <p className="font-body text-sm leading-relaxed text-slate-300">
            I build tools that search code and documentation, automate lab reports, and help small businesses sell online.
          </p>
          <div className="console">
            <div className="console-bar gap-2"><strong>saraffa13</strong> ~ $ cat bio.txt</div>
            <div className="space-y-1 p-4">
              <p><strong>&gt; NAME</strong> Shivam Kumar Saraffa</p>
              <p><strong>&gt; EDUCATION</strong> NIT Hamirpur, B.Tech</p>
              <p><strong>&gt; EMAIL</strong> <a href="mailto:ssaraffa786@gmail.com">ssaraffa786@gmail.com</a></p>
              <p><strong>&gt; FOCUS</strong> AI agents, RAG, web apps</p>
            </div>
          </div>
          <a className="inline-flex items-center gap-2 self-start text-xs text-cyan-200" href="https://www.credly.com/badges/12b6d541-99b5-45d6-b162-165c1d214661" target="_blank" rel="noreferrer">
            <Award size={17} /> Claude Certified Architect <ArrowUpRight size={14} />
          </a>
          <div className="hero-actions mt-auto flex flex-wrap gap-2">
            <a href="#projects"><SquareTerminal /> View work</a>
            <a href="https://drive.google.com/drive/folders/1M9fGRqfLtYkLXI8scNpygjkb0XC6Ddcd?usp=sharing" target="_blank" rel="noreferrer">
              <FileText /> Resume <ArrowUpRight /><span className="sr-only"> (opens Google Drive in a new tab)</span>
            </a>
            <a href="#contact" aria-label="Contact me" title="Contact me"><Mail /></a>
          </div>
        </div>
        <StackTerminal />
        <div className="hero-tools">
          <h2 className="mb-3 text-sm font-semibold">Languages &amp; Technologies</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {technologies.map(([code, name, icon]) => (
              <li key={name}>
                {icon}
                <span><b aria-hidden="true">[{code}]</b>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
