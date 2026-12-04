import Image from 'next/image'
import CampaignSection from './campaigns/campaign-section'
import { AboutSection, ContactSection, CredentialsSection, ExperienceSection, ProjectsSection, ToolsSection } from './portfolio-sections'
import { Stats } from './portfolio-media'
import { impact } from './content'

export default function Portfolio() {
  return <>
    <div className="home-intro">
      <section className="hero wrap" id="top">
        <div className="hero-text">
          <p className="kicker"><span /> Performance marketing · Dammam, Saudi Arabia</p>
          <h1>From the first click<br /> to the <em>sales conversation.</em></h1>
          <p className="intro">I connect paid media, B2B growth and web technology to build a sales pipeline teams can measure.</p>
          <div className="hero-actions"><a className="button" href="#campaigns">Explore campaign results</a><a href="/Ahmed-Yousry-CV.pdf" download>Download CV</a></div>
        </div>
        <figure className="portrait">
          <Image src="/media/portrait.webp" width={900} height={1100} alt="Ahmed Yousry seated in his office" preload />
          <figcaption><strong>Ahmed Yousry</strong><span>Performance Marketing &amp; Growth</span></figcaption>
        </figure>
      </section>
      <section className="credentials-strip" aria-label="Professional impact"><div className="wrap">
        <Stats metrics={impact.map(([value, label, context]) => [value, label === 'Combined media spend' ? `${label} · ${context}` : label])} />
      </div></section>
    </div>
    <CampaignSection />
    <ToolsSection />
    <ProjectsSection />
    <ExperienceSection />
    <CredentialsSection />
    <AboutSection />
    <ContactSection />
  </>
}

