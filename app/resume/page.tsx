import type { Metadata } from "next";
import Link from "next/link";
import { awards, careerExperience, careerSummary, education, projects, resumeVariants, site, skillGroups } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Technical profile and role-focused resume options for ${site.name}.`,
  alternates: { canonical: "/resume" },
  openGraph: { title: `Resume · ${site.name}`, description: `Technical profile and role-focused resume options for ${site.name}.`, url: "/resume", images: ["/opengraph-image"] },
};

export default function ResumePage() {
  return (
    <>
      <section className="resume-hero">
        <p className="eyebrow">Professional experience</p>
        <h1>{site.name}</h1>
        <p className="resume-title">{site.title}</p>
        <p className="lede">{site.resumeSummary}</p>
        <div className="resume-meta"><span>{site.location}</span><span>{site.availability}</span></div>
        <div className="actions no-print"><a className="button button-primary" href={`mailto:${site.email}`}>Email</a><a className="button button-secondary" href={site.links.upwork} target="_blank" rel="noreferrer">Upwork <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a><a className="button button-secondary" href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a><a className="button button-secondary" href={site.links.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a></div>
      </section>

      <section className="section" aria-labelledby="resume-options">
        <div className="section-heading"><div><p className="eyebrow">Role-specific views</p><h2 id="resume-options">A closer look at the work.</h2></div><p>Start with the general profile, or choose the projects and skills most relevant to your team. Read online or take a PDF.</p></div>
        <div className="resume-grid">{resumeVariants.map((variant) => <article key={variant.slug}><h3>{variant.label}</h3><p>{variant.focus}</p><div className="resume-links"><Link href={`/resume/${variant.slug}`}>Open web view <span aria-hidden="true">→</span></Link><a href={`/resumes/nicholas-carter-${variant.slug}-resume.pdf`} download>Download PDF <span aria-hidden="true">↓</span></a></div></article>)}</div>
      </section>

      <section className="section resume-section" aria-labelledby="profile-title">
        <p className="eyebrow">Professional summary</p><h2 id="profile-title">Enterprise experience. Modern engineering.</h2>
        <p className="body-large">{careerSummary}</p>
      </section>

      <section className="section resume-section" aria-labelledby="career-experience">
        <p className="eyebrow">Professional experience</p><h2 id="career-experience">A career in software delivery.</h2>
        <div className="experience-list">{careerExperience.map((experience) => <article key={`${experience.company}-${experience.period}`}><div><p className="project-eyebrow">{experience.period}</p><h3>{experience.company}</h3><p>{experience.role}</p><p className="muted">{experience.location}</p></div><div><p>{experience.summary}</p>{experience.highlights.length > 0 ? <ul>{experience.highlights.map((highlight) => <li key={highlight}><p>{highlight}</p></li>)}</ul> : null}</div></article>)}</div>
      </section>

      <section className="section resume-section" aria-labelledby="resume-awards">
        <p className="eyebrow">Recognition</p><h2 id="resume-awards">Honors and awards.</h2>
        <div className="experience-list">{awards.map((award) => <article key={award.name}><div>{award.year ? <p className="project-eyebrow">{award.year}</p> : null}<h3>{award.name}</h3></div><div><p>{award.issuer}</p><p className="muted">{award.note}</p></div></article>)}</div>
      </section>

      <section className="section resume-section" aria-labelledby="project-experience">
        <p className="eyebrow">Selected project experience</p><h2 id="project-experience">Projects, in detail.</h2>
        <div className="experience-list">{projects.map((project) => <article key={project.name}><div><p className="project-eyebrow">{project.eyebrow}</p><h3><a href={project.href}>{project.name}</a></h3></div><div><p>{project.blurb}</p><p className="muted">{project.proof}</p>{project.docsHref ? <p className="muted no-print"><Link href={project.docsHref}>Architecture & evidence docs <span aria-hidden="true">→</span></Link></p> : null}{project.caseStudyHref ? <p className="muted no-print"><a href={project.caseStudyHref} target="_blank" rel="noreferrer">Proof case study <span aria-hidden="true">→</span><span className="sr-only"> (opens in a new tab)</span></a></p> : null}</div></article>)}</div>
      </section>

      <section className="section resume-section" aria-labelledby="resume-skills">
        <p className="eyebrow">Technical capabilities</p><h2 id="resume-skills">Tools I work with.</h2>
        <div className="skill-grid">{skillGroups.map((group) => <article key={group.name}><h3>{group.name}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}</div>
      </section>
      <section className="section resume-section" aria-labelledby="resume-education">
        <p className="eyebrow">Education</p><h2 id="resume-education">Education.</h2>
        <div className="experience-list"><article><div><p className="project-eyebrow">{education.year}</p><h3>{education.school}</h3></div><div><p>{education.qualification}</p></div></article></div>
      </section>
    </>
  );
}
