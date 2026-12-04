import Image from 'next/image'
import { credentials, experience, expertise, profile, projects } from './content'
import { SectionTitle, ZoomImage } from './portfolio-media'

const tools = [
  ['Paid acquisition', [
    ['Google Ads', 'google-ads.jpg', 'Search campaign planning and optimization'],
    ['Meta Ads', 'meta.png', 'B2B prospecting and campaign optimization'],
    ['TikTok Ads', 'tiktok-ads.png', 'Lead generation and destination traffic campaigns'],
    ['Snapchat Ads', 'snapchat-ads.png', 'Paid delivery and engagement reporting'],
  ]],
  ['Measurement & SEO', [
    ['Google Analytics 4', 'google-analytics.png', 'Campaign and website measurement'],
    ['Google Tag Manager', 'google-tag-manager.png', 'Tagging and conversion tracking'],
    ['Ahrefs', 'ahrefs-logo.webp', 'SEO research tool featured in the previous portfolio'],
  ]],
  ['Web development', [
    ['React', 'react.svg', 'Component-based frontend work'],
    ['Next.js', 'nextjs.png', 'Web applications and landing pages'],
    ['JavaScript', 'javascript.png', 'Web interfaces and interactions'],
    ['MongoDB', 'mongodb.png', 'Database in the MERN stack'],
    ['Firebase', 'firebase.png', 'Development platform featured in the previous portfolio'],
  ]],
]

export function ToolsSection() {
  return <section className="tools section" id="tools"><div className="wrap tool-layout">
    <div><p className="kicker">Platforms &amp; workflow</p><h2>The tools behind the work.</h2><p>From planning and measuring campaigns to building the pages customers land on.</p></div>
    <div>{tools.map(([group, entries], index) => (
      <details className="tool-group" name="tool-groups" key={group} open={index === 0}>
        <summary>{group}</summary>
        <ul>{entries.map(([name, logo, description]) => <li key={name}>
          {logo && <Image src={`/concepts/${logo}`} alt="" width={36} height={36} />}
          <div><strong>{name}</strong><p>{description}</p></div>
        </li>)}</ul>
      </details>
    ))}</div>
  </div></section>
}

const featuredProjects = ['APTC', 'FreshCart', 'ECO LMTD']
const orderedProjects = [...featuredProjects.map(title => projects.find(project => project.title === title)), ...projects.filter(project => !featuredProjects.includes(project.title))]

export function ProjectsSection({ as }) {
  return <section className="wrap section" id="projects">
    <SectionTitle as={as} label="Web development" title="Selected builds." />
    <div className="project-grid">{orderedProjects.map(({ title, category, image, summary, url, repository }, index) => (
      <article className={`project project-${index}`} key={title}>
        <ZoomImage src={`/media/${image}.webp`} label={`${title} website screenshot`} className="project-visual" />
        <div className="project-copy">
          <p className="kicker">{category}</p><h3>{title}</h3><p>{summary}</p>
          <div className="links">
            {url && <a href={url}>Live project<span className="sr-only"> — {title}</span></a>}
            {repository && <a href={repository}>Source code<span className="sr-only"> — {title}</span></a>}
          </div>
        </div>
      </article>
    ))}</div>
  </section>
}

export function ExperienceSection({ as: Heading = 'h2' }) {
  return <section className="experience section" id="experience"><div className="wrap experience-layout">
    <div><p className="kicker">Professional experience</p><Heading>Marketing with commercial context.</Heading><p>Campaign strategy, B2B sales and growth across Saudi Arabia and Egypt.</p></div>
    <div className="timeline">{experience.map(({ company, role, period, location, summary, context }) => (
      <article key={company}>
        <div className="period">{period}<br />{location}</div>
        <div><h3>{company}</h3><p className="role">{role}</p><p>{summary}</p>{context && <p className="outcome">{context}</p>}</div>
      </article>
    ))}</div>
  </div></section>
}

const certificateDetails = {
  'google-foundations': ['Digital marketing', 'November 2023'],
  'udemy-analytics': ['Analytics', 'April 2023'],
  'udemy-marketing': ['Digital marketing', 'March 2023'],
}
const routeCertificates = {
  'Backend Development': '/concepts/route-backend.jpg',
  'Frontend Development': '/concepts/route-frontend.jpg',
}

export function CredentialsSection() {
  return <section className="wrap section" id="credentials">
    <SectionTitle label="Education & training" title="Certifications." />
    <div className="certificate-grid">
      {credentials.map(([title, issuer, year, asset]) => {
        const src = asset ? `/media/credentials/${asset}.png` : routeCertificates[title]
        if (!src) return null
        const [category, date] = certificateDetails[asset] || ['Web development', year]
        return <article key={title}>
          <ZoomImage src={src} label={`${title} certificate`} className="certificate-image" />
          <p className="kicker">{category}</p><h3>{title}</h3><p>{issuer} · {date}</p>
        </article>
      })}
    </div>
    <details className="education">
      <summary>Education and further training</summary>
      <ul>{credentials.filter(([title,,, asset]) => !asset && !routeCertificates[title]).map(([title, issuer, year]) => (
        <li key={title}><div><strong>{title}</strong><span>{issuer}</span></div><span>{year}</span></li>
      ))}</ul>
    </details>
  </section>
}

export function AboutSection({ as }) {
  return <section className="wrap section" id="about">
    <SectionTitle as={as} label="About Ahmed" title="Growth across marketing, sales and technology." />
    <div className="about-copy">
      <p>My work spans B2B lead generation, paid media and commercial development in Saudi Arabia and Egypt. I use market and project research to decide which opportunities to pursue, then connect campaigns to the teams that follow up.</p>
      <p>My computer science background helps me work on the systems behind acquisition, from landing pages and tracking to CRM workflows and email or WhatsApp follow-up.</p>
    </div>
    <div className="expertise-grid">{expertise.map(({ title, summary, skills }) => <article key={title}>
      <h3>{title}</h3><p>{summary}</p><ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
    </article>)}</div>
  </section>
}

export function ContactSection({ as: Heading = 'h2' }) {
  return <section className="closing" id="contact"><div className="wrap">
    <p className="kicker">{profile.location}</p><Heading>Let’s talk growth.</Heading>
    <div className="links">
      <a className="button" href={`mailto:${profile.email}`}>Email Ahmed</a>
      <a href={profile.linkedIn}>LinkedIn</a><a href={profile.github}>GitHub</a>
      <a href="/Ahmed-Yousry-CV.pdf" download>Download CV</a>
    </div>
  </div></section>
}

