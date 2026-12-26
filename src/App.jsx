import React from 'react';
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Stars, OrbitControls, Sparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Cpu, Database, Globe, Terminal, BrainCircuit, ExternalLink,
  GraduationCap, BriefcaseBusiness, Award, MapPin
} from 'lucide-react';

const profile = {
  name: 'Pankaj Bhardwaj',
  role: 'Software Developer',
  location: 'Palwal, Haryana, India',
  email: 'pankaj.bhardwaj.905050@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pankaj-bhardwaj-i8bb48',
  github: 'https://github.com/Pankaj-Bhardwaj-00',
  summary: 'Computer Science Engineering student interested in building useful digital products, full-stack applications, AI-enabled solutions and emerging technologies. I enjoy solving problems, learning new tools and turning ideas into working experiences.'
};

const skills = [
  { name: 'HTML5', type: 'Frontend', level: 'Core' },
  { name: 'CSS3', type: 'Frontend', level: 'Core' },
  { name: 'JavaScript', type: 'Programming', level: 'Core' },
  { name: 'React.js', type: 'Frontend', level: 'Working knowledge' },
  { name: 'Bootstrap', type: 'Frontend', level: 'Working knowledge' },
  { name: 'Node.js', type: 'Backend', level: 'Working knowledge' },
  { name: 'Python', type: 'Programming', level: 'Working knowledge' },
  { name: 'SQL', type: 'Database', level: 'Working knowledge' },
  { name: 'Linux', type: 'Tools', level: 'Working knowledge' },
  { name: 'Three.js', type: '3D Web', level: 'Currently learning' },
  { name: 'VLA / Robot Learning', type: 'Robotics & AI', level: 'Exposure' },
  { name: 'Multimodal Data', type: 'Robotics & AI', level: 'Exposure' }
];

const experiences = [
  {
    role: 'Robotics Engineer Intern',
    company: 'Addverb Technology',
    period: 'July 2026 – Present',
    details: [
      'Contributing to robot learning and Vision-Language-Action (VLA) workflows.',
      'Supporting multimodal data collection, validation and testing activities.',
      'Working around manipulation, motion planning and vision-based perception workflows.',
      'Collaborating with engineers on structured testing and Linux-based operational tasks.'
    ]
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'Syntro Tech',
    period: 'June 2026 – Present',
    details: [
      'Researched emerging technologies to support project development.',
      'Collaborated with team members to troubleshoot software issues and improve user experience.',
      'Assisted with feature testing, feedback and software documentation.'
    ]
  },
  {
    role: 'Campus Mantri',
    company: 'GeeksforGeeks',
    period: 'January 2026 – December 2026',
    details: [
      'Participated in campus community activities and coordinated with peers.',
      'Practised problem-solving, communication and collaborative execution.'
    ]
  },
  {
    role: 'Leadership Team Member',
    company: 'GeeksforGeeks',
    period: 'January 2026 – 2026',
    details: [
      'Collaborated with cross-functional teams to improve coordination.',
      'Supported training material preparation and brainstorming activities.'
    ]
  },
  {
    role: 'Technical Head',
    company: 'At Collage',
    period: 'October 2023 – September 2025',
    details: [
      'Led team members in planning and implementing technical solutions.',
      'Supported project workflows, performance review and peer mentoring.'
    ]
  }
];

const projects = [
  {
    number: '01',
    title: 'Amazon Clone',
    category: 'Frontend Development',
    description: 'A responsive e-commerce interface inspired by Amazon, featuring product listings, navigation, search UI and cart-oriented layout.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    symbol: '🛒'
  },
  {
    number: '02',
    title: 'Flipkart Clone',
    category: 'Full Stack Development',
    description: 'An e-commerce application concept built with reusable UI components and a responsive shopping experience.',
    stack: ['React.js', 'Node.js', 'JavaScript', 'CSS'],
    symbol: '📦'
  },
  {
    number: '03',
    title: 'Adventure Travel Website',
    category: 'Web Design',
    description: 'A travel-focused responsive website with destination sections, image gallery and contact page.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    symbol: '🌍'
  },
  {
    number: '04',
    title: 'AI Smart Ambulance',
    category: 'AI-enabled Application',
    description: 'A project concept covering emergency booking, hospital selection, ambulance matching and live journey tracking.',
    stack: ['AI Concept', 'Application Design', 'Problem Solving'],
    symbol: '🚑'
  }
];

function Scene() {
  return (
    <div className="scene" aria-label="Animated 3D abstract object">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 4, 4]} intensity={2.5} color="#a78bfa" />
        <pointLight position={[-4, -2, 2]} intensity={2} color="#22d3ee" />
        <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh>
            <torusKnotGeometry args={[1.05, 0.31, 180, 24, 2, 3]} />
            <meshStandardMaterial color="#9b7bff" metalness={0.78} roughness={0.19} emissive="#34166e" emissiveIntensity={0.6} />
          </mesh>
        </Float>
        <Sparkles count={90} scale={5.5} size={2.2} speed={0.35} color="#b9a5ff" />
        <Stars radius={35} depth={25} count={700} factor={3} fade speed={0.5} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} />
      </Canvas>
    </div>
  );
}

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']];
  return (
    <header className="navbar">
      <a className="brand" href="#home">PB<span>.</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <span className="status-dot" /> COMPUTER SCIENCE ENGINEERING STUDENT
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }}>
          Building digital<br />experiences that <span className="gradient-text">move</span><br />ideas forward.
        </motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
          I'm <strong>{profile.name}</strong> — a software developer interested in frontend engineering, full-stack development, AI and robotics.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
          <a className="button button-ghost" href="#contact">Contact me <Mail size={16} /></a>
        </motion.div>
        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-glow" />
        <Scene />
        <div className="floating-label label-top"><Code2 size={16} /> Creative Development</div>
        <div className="floating-label label-bottom"><BrainCircuit size={16} /> AI + Robotics</div>
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap section" id="about">
      <SectionTitle eyebrow="01 / ABOUT" title="A little about me." text="Curious by nature. Focused on building, learning and improving." />
      <div className="about-grid">
        <div className="about-card glass-card">
          <div className="about-icon"><Code2 size={25} /></div>
          <h3>Developer mindset</h3>
          <p>{profile.summary}</p>
          <div className="location-line"><MapPin size={15} /> {profile.location}</div>
        </div>
        <div className="about-facts">
          <div className="fact-card glass-card"><span className="fact-number">01</span><div><strong>Problem solving</strong><p>Breaking down challenges into practical steps.</p></div></div>
          <div className="fact-card glass-card"><span className="fact-number">02</span><div><strong>Continuous learning</strong><p>Exploring modern tools and emerging technologies.</p></div></div>
          <div className="fact-card glass-card"><span className="fact-number">03</span><div><strong>Team collaboration</strong><p>Learning and building with people across teams.</p></div></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    { title: 'Frontend', icon: <Globe />, names: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap'] },
    { title: 'Backend & Data', icon: <Database />, names: ['Node.js', 'SQL'] },
    { title: 'Programming & Tools', icon: <Terminal />, names: ['Python', 'Linux'] },
    { title: 'AI & Robotics', icon: <Cpu />, names: ['VLA', 'Robot Learning', 'Multimodal Data'] }
  ];
  return (
    <section className="section-wrap section" id="skills">
      <SectionTitle eyebrow="02 / TOOLKIT" title="Tools I work with." text="A growing toolkit across web development, programming and robotics." />
      <div className="skill-groups">
        {groups.map((group, i) => (
          <motion.div className="skill-card glass-card" key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
            <div className="skill-heading">{group.icon}<h3>{group.title}</h3></div>
            <div className="tag-list">{group.names.map(name => <span className="tag" key={name}>{name}</span>)}</div>
          </motion.div>
        ))}
      </div>
      <p className="small-note">Skill levels are intentionally not scored; this portfolio reflects a learning and growth journey.</p>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-wrap section" id="experience">
      <SectionTitle eyebrow="03 / JOURNEY" title="Experience & leadership." text="Learning through internships, campus communities and hands-on collaboration." />
      <div className="timeline">
        {experiences.map((item, i) => (
          <motion.article className="timeline-item" key={item.role + item.company} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}>
            <div className="timeline-marker"><BriefcaseBusiness size={16} /></div>
            <div className="timeline-content glass-card">
              <div className="timeline-top"><div><h3>{item.role}</h3><span className="company">{item.company}</span></div><span className="period">{item.period}</span></div>
              <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-wrap section" id="projects">
      <SectionTitle eyebrow="04 / SELECTED WORK" title="Projects I've built." text="A selection of web and application projects. Add your live demo and repository links when ready." />
      <div className="project-grid">
        {projects.map((project, i) => (
          <motion.article className="project-card glass-card" key={project.number} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
            <div className="project-top"><span className="project-number">{project.number} / 04</span><span className="project-symbol">{project.symbol}</span></div>
            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            <div className="project-footer"><span>PROJECT OVERVIEW</span><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-wrap section" id="education">
      <SectionTitle eyebrow="05 / EDUCATION" title="The learning foundation." />
      <div className="education-card glass-card">
        <div className="education-icon"><GraduationCap size={30} /></div>
        <div><span className="project-category">BACHELOR'S DEGREE</span><h3>B.Tech — Computer Science Engineering</h3><p>J.C. Bose University of Science and Technology, YMCA · Faridabad, India</p><span className="period">Expected graduation: September 2027</span></div>
      </div>
      <div className="achievement-card glass-card">
        <Award size={23} />
        <div><h3>Hackathon & extracurricular</h3><p>Selected for Hacksastra Hackathon Round 2. Also participated in campus and collaborative technical activities.</p></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-wrap section contact-section" id="contact">
      <div className="contact-card">
        <span className="eyebrow">06 / GET IN TOUCH</span>
        <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
        <p>I'm open to connecting about software development, frontend opportunities, projects and emerging technology.</p>
        <a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>Say hello <ArrowUpRight size={17} /></a>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ExternalLink size={13} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ExternalLink size={13} /></a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <div className="background-grid" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer"><a className="brand" href="#home">Pankaj Bhardwaj<span>.</span></a><span>Designed & built by Pankaj Bhardwaj</span><span>© {new Date().getFullYear()}</span></footer>
    </>
  );
}

