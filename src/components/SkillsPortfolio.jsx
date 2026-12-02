import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import reactImage from "../assets/img/react.jpg";
import nodeImage from "../assets/img/nodejs.jpg";
import aiImage from "../assets/img/ai.jpg";
import awsImage from "../assets/img/aws.jpg";
import "./SkillsPortfolio.css";

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  { number: "01", title: "Interfaces", note: "Clear, responsive and expressive.", image: reactImage, alt: "Abstract React interface artwork" },
  { number: "02", title: "Systems", note: "Reliable products behind the screen.", image: nodeImage, alt: "Node.js development artwork" },
  { number: "03", title: "AI workflows", note: "Faster exploration with human judgment.", image: aiImage, alt: "Generative AI visual artwork" },
  { number: "04", title: "Cloud delivery", note: "From local idea to live product.", image: awsImage, alt: "Cloud infrastructure artwork" },
];

const groups = [
  { title: "Web & application", skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Node.js"] },
  { title: "Data & architecture", skills: ["MongoDB", "MySQL", "PostgreSQL", "Data Structures", "System Design"] },
  { title: "Cloud & delivery", skills: ["Docker", "Kubernetes", "AWS CloudFormation", "GitHub"] },
  { title: "AI & product design", skills: ["Python", "Generative AI Development", "ChatGPT", "Vibe Coding", "Figma", "UI & UX Design"] },
];

const skillDetails = {
  HTML: ['Structure', 'Build accessible pages with clear content and navigation.'], CSS: ['Style', 'Create responsive layouts, visual systems and motion.'], JavaScript: ['Interact', 'Make interfaces respond to clicks, forms and live data.'], React: ['Components', 'Build reusable interfaces for complex products.'], 'Next.js': ['Web apps', 'Connect pages, routing and server-rendered experiences.'], 'Node.js': ['APIs', 'Build the services that connect the interface to data.'],
  MongoDB: ['Documents', 'Organize flexible application data.'], MySQL: ['Relations', 'Structure connected records with SQL.'], PostgreSQL: ['Queries', 'Model relational data and query it reliably.'], 'Data Structures': ['Logic', 'Choose how information is stored and processed.'], 'System Design': ['Architecture', 'Plan how product components and services work together.'],
  Docker: ['Containers', 'Package applications into consistent environments.'], Kubernetes: ['Orchestration', 'Coordinate containers and application workloads.'], 'AWS CloudFormation': ['Infrastructure', 'Describe cloud resources as repeatable templates.'], GitHub: ['Collaboration', 'Track code changes and collaborate through reviews.'],
  Python: ['Automation', 'Write scripts, process data and connect AI workflows.'], 'Generative AI Development': ['AI products', 'Integrate generation into useful product experiences.'], ChatGPT: ['AI assistance', 'Explore ideas, draft solutions and review approaches.'], 'Vibe Coding': ['Prototyping', 'Use AI-assisted coding, then review and refine the result.'], Figma: ['Prototypes', 'Design screen layouts, components and interaction flows.'], 'UI & UX Design': ['Experience', 'Turn user tasks into understandable, usable interfaces.'],
};

function SkillGraphic({ index }) {
  return <svg className="skill-graphic" viewBox="0 0 80 80" fill="none" aria-hidden="true"><rect x="10" y="14" width="60" height="52" rx="12" stroke="currentColor" strokeWidth="2"/><path d="M10 28h60" stroke="currentColor"/><circle cx="20" cy="21" r="2" fill="currentColor"/><circle cx="28" cy="21" r="2" fill="currentColor"/>{index % 3 === 0 ? <g className="skill-symbol"><path d="m31 38-10 9 10 9m18-18 10 9-10 9m-6-20-6 22" stroke="currentColor" strokeWidth="3"/></g> : index % 3 === 1 ? <g className="skill-symbol"><circle cx="40" cy="47" r="11" stroke="currentColor" strokeWidth="2"/><ellipse cx="40" cy="47" rx="23" ry="8" stroke="currentColor"/><circle cx="40" cy="47" r="3" fill="currentColor"/></g> : <g className="skill-symbol"><path d="M24 40h32M24 48h22M24 56h28" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></g>}</svg>;
}

export default function SkillsPortfolio() {
  const scope = useRef(null);
  const [active, setActive] = useState('All skills');
  const [paused, setPaused] = useState(false);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        gsap.from(".skills-header > *", {
          y: 32, opacity: 0, stagger: 0.1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 80%" },
        });
        gsap.from(".discipline-card", {
          y: 55, opacity: 0, stagger: 0.09, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ".discipline-grid", start: "top 82%" },
        });
        gsap.from(".skill-filters", {
          y: 28, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: ".skill-filters", start: "top 88%" },
        });
      }, scope);
      return () => context.revert();
    });
    return () => media.revert();
  }, []);

  return (
    <section className={`skills-portfolio ${paused ? 'skills-paused' : ''}`} ref={scope}>
      <header className="skills-header">
        <p>CAPABILITIES / TOOLS I USE</p>
        <h2>What I can build.<br/><em>How I build it.</em></h2>
        <span>21 skills across interfaces, data, cloud and AI. Explore each tool and what I use it for.</span>
      </header>

      <div className="discipline-grid">
        {disciplines.map((item) => (
          <article className="discipline-card" key={item.title}>
            <div className="discipline-image"><img src={item.image} alt={item.alt} loading="lazy" /><span>{item.number}</span></div>
            <h3>{item.title}</h3>
            <p>{item.note}</p>
          </article>
        ))}
      </div>

      <div className="skill-filters" aria-label="Skill categories">{['All skills', ...groups.map(g => g.title)].map(title => <button type="button" key={title} aria-pressed={active === title} onClick={() => setActive(title)}>{title}</button>)}<button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume motion' : 'Pause motion'}</button></div>
      <div className="skill-visual-grid">{groups.filter(g => active === 'All skills' || g.title === active).flatMap((group) => group.skills.map((skill, index) => <article className="skill-tool" key={skill} style={{'--skill-delay': `${index * -.7}s`}}><div className="skill-tool-top"><SkillGraphic index={index}/><span>{skillDetails[skill][0]}</span></div><h3>{skill}</h3><p>{skillDetails[skill][1]}</p></article>))}</div>
    </section>
  );
}
