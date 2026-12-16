import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Navigation, LocalTime, CopyEmail } from "@/components/PortfolioControls";
import { OrbitArtwork, ProjectArtwork } from "@/components/PortfolioArtwork";
import { experiments, profile, projects, roles, toolkit } from "@/content/portfolio";

function SectionHeading({ number, title, note }: { number: string; title: string; note: string }) {
  return <div className="section-heading"><div><span className="section-number">{number} /</span><h2>{title}</h2></div><span className="section-note">{note}</span></div>;
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation />
      <main id="main" className="page-width">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <OrbitArtwork />
          <div className="profile-eyebrow"><span className="status-dot" /> BUILDING AT THE INTERSECTION OF TRUST & TECHNOLOGY</div>
          <div className="profile-heading"><h1 id="hero-title">Darshan Gaikwad<span className="name-star" aria-hidden="true">✳</span></h1><a href={profile.github} target="_blank" rel="noopener noreferrer" className="profile-handle">@{profile.handle}<ArrowUpRight size={13} /></a></div>
          <div className="profile-meta"><span>{profile.location}</span><span className="meta-divider" /><span>Protocol engineer & systems builder</span><span className="meta-divider time-divider" /><LocalTime /></div>
          <p className="hero-intro">I turn difficult questions into working systems.<br />Currently thinking about <strong>cryptography, verifiable software,</strong><br className="desktop-break" /> and what happens when autonomous agents meet the real world.</p>
          <div className="hero-links"><a href="#work" className="button button-primary">Explore my work <ArrowDown size={15} /></a><a href={`mailto:${profile.email}`} className="text-link">Let’s talk <ArrowUpRight size={15} /></a></div>
          <div className="hero-footnote"><span>FROM FIRST PRINCIPLES TO THINGS THAT SHIP.</span><span aria-hidden="true">↓</span></div>
        </section>

        <section id="now" className="section-block roles-section" aria-label="Current work">
          <SectionHeading number="01" title="Where I am now" note="TWO ROLES. ONE BUILDER." />
          <div className="roles-grid">{roles.map(role => <article className="role-card" key={role.title}><div className={`role-symbol role-symbol-${role.symbol}`} aria-hidden="true">{role.symbol === "protocol" ? "⌘" : "↗"}</div><div className="role-title-row"><h3>{role.title}</h3><span className="current-badge"><span className="status-dot" />Current</span></div><p className="role-company">{role.company}</p><p className="role-description">{role.description}</p><p className="role-focus">{role.focus}</p></article>)}</div>
        </section>

        <section id="work" className="section-block work-section" aria-labelledby="work-title">
          <div className="section-heading"><div><span className="section-number">02 /</span><h2 id="work-title">Selected work</h2></div><a href={profile.github} target="_blank" rel="noopener noreferrer" className="section-link">All repositories <ArrowUpRight size={13} /></a></div>
          <p className="section-intro">Different problems. A common thread: make it work, make it verifiable.</p>
          <div className="projects-grid">{projects.map(project => <article className="project-card" key={project.id}><ProjectArtwork id={project.id} /><div className="project-content"><div className="project-category"><span>{project.category}</span><span>{project.number}</span></div><h3>{project.name}</h3><p className="project-description">{project.description}</p><ul className="project-stack" aria-label={`${project.name} technologies`}>{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul><div className="project-links"><a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.demoLabel}: ${project.name} (opens in new tab)`}>{project.demoLabel}<ArrowUpRight size={14} /></a><a href={project.repo} target="_blank" rel="noopener noreferrer" className="source-link" aria-label={`${project.name} source code on GitHub (opens in new tab)`}><Github size={15} /><span>Source</span></a></div></div></article>)}</div>
        </section>

        <section id="about" className="section-block about-section" aria-labelledby="about-title">
          <SectionHeading number="03" title="A little about me" note="THE PERSON BEHIND THE REPOS" />
          <div className="about-grid"><div className="about-story"><h3 id="about-title">Curiosity is the<br />through line.</h3><p>I started with electronics. Then came machine learning, a private cloud on a Raspberry Pi, and eventually the Solana rabbit hole.</p><p>These days, I work across protocols, cryptography, and AI-native software. I like the parts where you have to understand how the whole system fits together—not just write the next function.</p><p>AI helps me build further. Understanding the system is still my job.</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">More about my journey <ArrowUpRight size={14} /></a></div><aside className="field-notes"><span className="eyebrow">A NOTE TO SELF</span><span className="note-asterisk" aria-hidden="true">✳</span><blockquote>“Architecture first.<br />Evidence always.<br />Keep building.”</blockquote><div className="note-rule" /><span className="note-signature">Darshan G.</span><span className="note-location">PUNE, INDIA · STILL FIGURING THINGS OUT</span></aside></div>
          <div className="toolkit"><span className="eyebrow">IN THE TOOLBOX</span><ul>{toolkit.map(tool => <li key={tool}>{tool}</li>)}</ul></div>
        </section>

        <section className="section-block experiments-section" id="lab" aria-label="Other experiments">
          <SectionHeading number="04" title="Other rabbit holes" note="EXPERIMENTS & EXPLORATIONS" />
          <div className="experiment-list">{experiments.map((experiment, index) => <a className="experiment" href={experiment.href} key={experiment.name} target="_blank" rel="noopener noreferrer"><span className="experiment-index">0{index + 1}</span><div><h3>{experiment.name}</h3><p>{experiment.description}</p></div><span className="experiment-type">{experiment.type}</span><ArrowUpRight size={18} /></a>)}</div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-topline"><span className="eyebrow">GOOD SYSTEMS START WITH A CONVERSATION</span><span className="contact-star" aria-hidden="true">✳</span></div><h2 id="contact-title">Have a difficult problem?<br /><span>I’d like to hear it.</span></h2><p>Protocols, products, or a question worth chasing.<br />My inbox is open.</p><div className="contact-bottom"><div className="email-group"><a href={`mailto:${profile.email}`} className="email-link"><Mail size={17} /><span>{profile.email}</span><ArrowUpRight size={17} /></a><CopyEmail /></div><a className="back-top" href="#home" aria-label="Back to top">Back to top ↑</a></div></section>
      </main>
      <footer className="site-footer page-width"><a className="footer-signature" href="#home">Darshan Gaikwad<span>Built with intent. Always a work in progress.</span></a><div className="footer-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in new tab)"><Github size={16} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)"><Linkedin size={16} /></a><a href={profile.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (opens in new tab)">𝕏</a><a href={`mailto:${profile.email}`} aria-label="Email Darshan"><ArrowRight size={17} /></a></div></footer>
    </>
  );
}
