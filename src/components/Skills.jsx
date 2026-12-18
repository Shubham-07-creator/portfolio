import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BookMarked,
  Binary,
  Layers,
  Terminal,
  Boxes,
  Network,
  Radio,
  Wifi,
  KeyRound,
} from 'lucide-react';
import {
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiSocketdotio,
  SiWebrtc,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiVscodium,
  SiPostman,
  SiRender,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

export default function Skills() {
  const { skills } = portfolioData;

  const skillContext = {
    'Socket.IO': 'TradeXpert · LiveLink',
    'WebRTC': 'LiveLink',
    'OAuth 2.0': 'LiveLink · StayHub',
    'JWT Authentication': 'TradeXpert · LiveLink',
    'Razorpay': 'StayHub',
    'Bootstrap': 'StayHub',
  };

  const categoryIcons = {
    Languages: <Code2 className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    Frontend: <Layout className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    Backend: <Server className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    'Real-Time': <Radio className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    Databases: <Database className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    Tools: <Wrench className="w-5 h-5 text-muted" strokeWidth={1.5} />,
    'Core CS': <BookMarked className="w-5 h-5 text-muted" strokeWidth={1.5} />,
  };

  const getSkillIcon = (skill) => {
    switch (skill) {
      // Languages
      case 'Java (Core Java)':
        return <FaJava className="w-4 h-4 text-[#ED8B00]" aria-hidden="true" />;
      case 'JavaScript':
        return <SiJavascript className="w-4 h-4 text-[#F7DF1E]" aria-hidden="true" />;
      case 'SQL':
        return <Database className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;

      // Frontend
      case 'React.js':
        return <SiReact className="w-4 h-4 text-[#61DAFB]" aria-hidden="true" />;
      case 'HTML5':
        return <SiHtml5 className="w-4 h-4 text-[#E34F26]" aria-hidden="true" />;
      case 'CSS3':
        return <SiCss className="w-4 h-4 text-[#1572B6]" aria-hidden="true" />;
      case 'Tailwind CSS':
        return <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />;
      case 'Bootstrap':
        return <SiBootstrap className="w-4 h-4 text-[#7952B3]" aria-hidden="true" />;
      case 'Material UI':
        return <SiMui className="w-4 h-4 text-[#007FFF]" aria-hidden="true" />;

      // Backend
      case 'Node.js':
        return <SiNodedotjs className="w-4 h-4 text-[#5FA04E]" aria-hidden="true" />;
      case 'Express.js':
        return <SiExpress className="w-4 h-4 text-text" aria-hidden="true" />;
      case 'REST APIs':
        return <Server className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'Middleware':
        return <Layers className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'JWT Authentication':
        return <SiJsonwebtokens className="w-4 h-4 text-muted" aria-hidden="true" />;
      case 'OAuth 2.0':
        return <KeyRound className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;

      // Real-Time
      case 'WebRTC':
        return <SiWebrtc className="w-4 h-4 text-text" aria-hidden="true" />;
      case 'Socket.IO':
        return <SiSocketdotio className="w-4 h-4 text-text" aria-hidden="true" />;
      case 'WebSockets':
        return <Wifi className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;

      // Databases
      case 'MongoDB':
        return <SiMongodb className="w-4 h-4 text-[#47A248]" aria-hidden="true" />;
      case 'MySQL':
        return <SiMysql className="w-4 h-4 text-[#4479A1]" aria-hidden="true" />;

      // Tools
      case 'Git':
        return <SiGit className="w-4 h-4 text-[#F05032]" aria-hidden="true" />;
      case 'GitHub':
        return <SiGithub className="w-4 h-4 text-text" aria-hidden="true" />;
      case 'VS Code':
        return <SiVscodium className="w-4 h-4 text-[#007ACC]" aria-hidden="true" />;
      case 'Postman':
        return <SiPostman className="w-4 h-4 text-[#FF6C37]" aria-hidden="true" />;
      case 'Render':
        return <SiRender className="w-4 h-4 text-text" aria-hidden="true" />;

      // Core CS
      case 'Data Structures':
        return <Binary className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'DBMS':
        return <Database className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'Operating Systems':
        return <Terminal className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'OOP':
        return <Boxes className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
      case 'Computer Networks':
        return <Network className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;

      default:
        return <Code2 className="w-4 h-4 text-muted" strokeWidth={1.5} aria-hidden="true" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 bg-surface/30 border-y border-border">
      <div className="page-container">
        <SectionHeading
          number="04"
          title="Skills & technologies"
          intro="Technologies, frameworks, and foundational computer science principles applied in project architectures."
        />

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {skills.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className={`p-5 sm:p-6 rounded-[20px] editorial-card flex flex-col justify-between relative group ${
                idx === skills.length - 1 && skills.length % 3 === 1
                  ? 'md:col-span-2 lg:col-span-3'
                  : ''
              }`}
            >
              {/* Architectural registration marks */}
              <span className="absolute top-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
              <span className="absolute bottom-2.5 right-2.5 font-mono text-[10px] text-border/60 group-hover:text-accent/60 select-none pointer-events-none transition-colors" aria-hidden="true">+</span>
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border">
                  <div className="p-2 rounded-lg bg-surface-2 border border-border">
                    {categoryIcons[cat.category] || <Code2 className="w-5 h-5 text-muted" strokeWidth={1.5} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-normal text-text">
                      {cat.category}
                    </h3>
                    <span className="text-[11px] font-mono text-muted">
                      {cat.skills.length} skills
                    </span>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skillName) => (
                    <div
                      key={skillName}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border border-border text-xs font-mono text-text transition-colors hover:border-accent group"
                    >
                      {getSkillIcon(skillName)}
                      <span>{skillName}</span>
                      {skillContext[skillName] && (
                        <span className="text-[10px] text-muted font-normal pl-1.5 border-l border-border/70 hidden sm:inline">
                          {skillContext[skillName]}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
