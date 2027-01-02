import Image from "next/image";
import Link from "next/link";
import { ClientMap } from "@/components/client-map";
import { awards, careerExperience, careerSummary, engineeringPrinciples, featuredWork, heroStats, projects, services, site, skillGroups, stackHighlights, verdictRun } from "@/content/site";

const Arrow = () => <span aria-hidden="true">↗</span>;

function SystemDrawing({ market = false }: { market?: boolean }) {
  return <svg className="system-drawing" viewBox="0 0 480 340" fill="none" aria-hidden="true">
    {market ? <>
      <path className="drawing-grid" d="M40 70H440M40 120H440M40 170H440M40 220H440M40 270H440M120 45V290M200 45V290M280 45V290M360 45V290" />
      <path className="drawing-line" d="M40 252H104V227H152V195H201V173H239V149" />
      <path className="drawing-accent" d="M239 149H281V121H324V97H385V71H440" />
      <path className="drawing-dash" d="M239 45V290" />
      <text x="40" y="30">L2 / ORDER BOOK</text><text x="40" y="318">BID</text><text x="390" y="318">ASK</text>
      <circle cx="239" cy="149" r="6" className="drawing-dot" />
    </> : <>
      <path className="drawing-grid" d="M40 65H440M40 125H440M40 185H440M40 245H440M100 35V305M170 35V305M240 35V305M310 35V305M380 35V305" />
      <path className="drawing-line" d="M45 170H135M345 170H435M240 75V115M240 225V285" />
      <path className="drawing-accent" d="M240 65L345 170L240 275L135 170Z" />
      <rect x="188" y="142" width="104" height="56" className="drawing-box" />
      <text x="240" y="175" textAnchor="middle">POLICY</text>
      <circle cx="45" cy="170" r="5" className="drawing-dot" /><circle cx="435" cy="170" r="5" className="drawing-dot" />
      <text x="40" y="145">REQUEST</text><text x="373" y="145">EXECUTE</text>
      <text x="240" y="40" textAnchor="middle">CAPABILITY / PRIVACY</text>
      <text x="240" y="316" textAnchor="middle">DECISION + RECEIPT</text>
    </>}
  </svg>;
}

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org", "@type": "ProfilePage",
    mainEntity: { "@type": "Person", name: site.name, url: site.url, email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Sarasota", addressRegion: "FL", addressCountry: "US" },
      sameAs: [site.links.github, site.links.linkedin, site.links.upwork] },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replaceAll("<", "\\u003c") }} />
    <section className="intro" aria-labelledby="hero-title">
      <div className="intro-copy">
        <p className="intro-label">{"// "}Senior software engineer · 15+ years · Sarasota, FL</p>
        <h1 id="hero-title">Senior engineer. <em>Across the stack.</em></h1>
        <p className="lede">{site.summary}</p>
        <div className="intro-actions">
          <a className="pill pill-primary" href={site.links.upwork} target="_blank" rel="noreferrer">Hire me on Upwork <Arrow /><span className="sr-only"> (opens in a new tab)</span></a>
          <a className="pill pill-secondary" href={`mailto:${site.email}`}>Discuss a role</a>
          <Link className="text-link quiet-link" href="/resume">Review resume <Arrow /></Link>
        </div>
      </div>
      <figure className="intro-map">
        <ClientMap />
        <figcaption>fig. 01 — 15+ years, one engineer</figcaption>
      </figure>
    </section>

    <section className="run-panel" aria-labelledby="run-title" data-reveal>
      <div className="run-head">
        <span className="run-lights" aria-hidden="true"><i /><i /><i /></span>
        <h2 id="run-title">Verdict · demo run</h2>
        <Link className="run-link" href="/docs/verdict">How it works <span aria-hidden="true">→</span></Link>
      </div>
      <ol className="run-steps">{verdictRun.map((line) => <li key={line.step} className={"warn" in line ? "is-warn" : "done" in line ? "is-done" : undefined}><span className="run-step">{line.step}</span><span>{line.text}</span></li>)}</ol>
      <p className="run-note">Credential-free demo with fixtures, not live providers.</p>
    </section>

    <section className="section resume-section" id="experience" aria-labelledby="experience-title">
      <div className="section-heading" data-reveal><div><p className="eyebrow">01 / A career in software</p><h2 id="experience-title">The work behind<br /><em>the experience.</em></h2></div><p>Hands-on engineering and team leadership across automotive, healthcare, retail, and consulting.</p></div>
      <ul className="bento" aria-label="Selected client work">
        {featuredWork.map((work, index) => <li className={`tile tile-work${index === 0 ? " tile-feature" : ""}`} key={work.client} data-reveal>
          <div className="tile-media"><Image src={work.image} alt={work.alt} width={1200} height={900} sizes={index === 0 ? "(max-width: 700px) 100vw, 40vw" : "(max-width: 700px) 100vw, 30vw"} /></div>
          <div className="tile-body"><p className="tile-label">0{index + 1} · {work.context}</p><h3>{work.client}</h3><p>{work.summary}</p></div>
        </li>)}
        <li className="tile tile-stat" data-reveal><strong>{heroStats[0].value}</strong><p>{heroStats[0].label}</p><span className="tile-label">Experience</span></li>
        <li className="tile tile-stack" data-reveal><p className="tile-label">Stack</p><ul aria-label="Main technologies">{stackHighlights.map((item) => <li key={item}>{item}</li>)}</ul></li>
        <li className="tile tile-cta" data-reveal><p className="tile-label">{site.availability}</p><a href={site.links.upwork} target="_blank" rel="noreferrer">Hire me on Upwork <Arrow /><span className="sr-only"> (opens in a new tab)</span></a></li>
      </ul>
      <p className="body-large">{careerSummary}</p>
      <p className="work-subhead">Recent roles</p>
      <div className="experience-list">{careerExperience.slice(1, 4).map((role) => <article key={role.company}><div><p className="project-eyebrow">{role.period}</p><h3>{role.company}</h3><p>{role.role}</p></div><div><p>{role.summary}</p></div></article>)}</div>
      <section aria-labelledby="recognition-title">
        <p className="work-subhead" id="recognition-title">Recognition</p>
        <div className="experience-list">{awards.filter((award) => award.featured).map((award) => <article key={award.name}><div>{award.year ? <p className="project-eyebrow">{award.year}</p> : null}<h3>{award.name}</h3><p>{award.issuer}</p></div><div><p>{award.note}</p></div></article>)}</div>
      </section>
      <div className="actions"><Link className="text-link" href="/resume">View my full career & resume <Arrow /></Link></div>
    </section>

    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading" data-reveal><div><p className="eyebrow">02 / Recent independent work</p><h2 id="work-title">What I’m <em>building now.</em></h2></div><p>Independent projects in model routing, market data, and request controls. Each repository shows the implementation and its current scope.</p></div>
      <div className="project-grid">
        {projects.map((project, index) => <article className={`project-story project-${index + 1}`} key={project.name}>
          <div className="project-content"><div className="project-meta"><span className="mono">0{index + 1}</span><p className="project-eyebrow">{project.eyebrow}</p></div>
            <h3><a href={project.href} target="_blank" rel="noreferrer">{project.name} <Arrow /><span className="sr-only"> (opens in a new tab)</span></a></h3>
            <p className="project-blurb">{project.blurb}</p>
            <ul className="tags" aria-label={`${project.name} technologies`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            {project.docsHref ? <Link className="text-link project-docs-link" href={project.docsHref}>Architecture & evidence docs <span aria-hidden="true">→</span></Link> : null}
            {project.caseStudyHref ? <a className="text-link project-docs-link" href={project.caseStudyHref} target="_blank" rel="noreferrer">Proof case study <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a> : null}
          </div>
          {index < 2 ? <figure className="project-figure"><SystemDrawing market={index === 1} /><figcaption><span>Fig. 0{index + 1}</span>{index === 0 ? "Constraints before confidence." : "A consistent view of a moving market."}</figcaption></figure> : <div className="small-diagram" aria-hidden="true">{index === 2 ? <><span>capital</span><i /><span className="diagram-gate">risk gate</span><i /><span>position</span></> : <><span>request</span><i /><span className="diagram-gate">middleware</span><i /><span>provider</span></>}</div>}
          <p className="project-proof"><strong>{index === 3 ? "Development status" : "Scope & status"}</strong>{project.proof}</p>
        </article>)}
      </div>
    </section>

    <section className="section capabilities" id="services" aria-labelledby="services-title">
      <div className="section-heading" data-reveal><div><p className="eyebrow">03 / Work with me</p><h2 id="services-title">Small, tested fixes. <em>Then more.</em></h2></div><p>I take on contract work by the project or by the hour, starting with one clearly scoped fix. We agree on what “done” means first, and every change ships with a test.</p></div>
      <div className="skill-grid services-grid">{services.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
      <div className="actions"><a className="text-link" href={site.links.upwork} target="_blank" rel="noreferrer">Start a project on Upwork <Arrow /><span className="sr-only"> (opens in a new tab)</span></a><a className="text-link quiet-link" href={`mailto:${site.email}`}>Email me about a project <Arrow /></a></div>
    </section>

    <section className="section approach" id="approach" aria-labelledby="approach-title">
      <div className="approach-intro"><p className="eyebrow">04 / How I work</p><h2 id="approach-title">From requirements<br /><em>through release.</em></h2><p>The job is more than implementation. It includes the client conversation, the design review, the difficult integration, and helping the next developer understand the code.</p></div>
      <ol className="principle-list">{engineeringPrinciples.map((item, index) => <li key={item.title}><span className="mono">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></li>)}</ol>
    </section>

    <section className="section capabilities" aria-labelledby="skills-title"><div className="section-heading" data-reveal><div><p className="eyebrow">05 / Working toolkit</p><h2 id="skills-title">Across the stack.</h2></div><p>React and Angular interfaces. Node.js and C# services. Python data and AI workflows. Architecture, accessibility, and delivery across them.</p></div><div className="skill-grid">{skillGroups.map(group => <article key={group.name}><h3>{group.name}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}</div></section>

    <section className="contact-panel" aria-labelledby="contact-title"><div><p className="eyebrow">Hiring or planning a project?</p><h2 id="contact-title">Let’s talk about<br /><em>the work.</em></h2></div><div className="contact-details"><p>I’m available for contract work and open to senior/staff engineering roles. Tell me about your team, the product, and where you need someone to take ownership.</p><a className="contact-link" href={`mailto:${site.email}`}>Email Nicholas <Arrow /></a><div className="contact-social"><a href={site.links.upwork} target="_blank" rel="noreferrer">Upwork <Arrow /><span className="sr-only"> (opens in a new tab)</span></a><a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /><span className="sr-only"> (opens in a new tab)</span></a><a href={site.links.github} target="_blank" rel="noreferrer">GitHub <Arrow /><span className="sr-only"> (opens in a new tab)</span></a></div></div></section>
  </>;
}
