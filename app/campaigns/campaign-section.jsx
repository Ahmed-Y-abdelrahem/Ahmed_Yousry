import { campaigns } from '../content'
import { SectionTitle, Stats, ZoomImage } from '../portfolio-media'
import CampaignIndex from './campaign-index'
import { campaignEvidence } from './evidence'

export default function CampaignSection({ as }) {
  const published = campaigns.filter(item => item.status === 'published')
  const salon = published.find(item => item.slug === 'saudi-salon-meta')
  const featured = published.find(item => item.slug === 'google-search-usd')

  return <section className="wrap section evidence" id="campaigns">
    <SectionTitle as={as} label="Campaign evidence" title="Paid media in practice." />
    <div className="campaign-showcase">
      <article className="salon-feature">
        <p className="kicker">{salon.channel} · Saudi Arabia</p>
        <h3>{salon.title}</h3>
        <Stats metrics={salon.metrics} />
        <p className="campaign-source">{salon.sourceNote}</p>
        <div className="salon-account">
          <p className="kicker">Meta Ads snapshot</p>
          <Stats metrics={salon.accountMetrics} />
          <figure className="salon-proof">
            <ZoomImage src={`/media/campaigns/${campaignEvidence[salon.slug].file}`} fullSrc="/media/campaigns/saudi-salon-account-full.png" label="Full Meta Ads salon account screenshot" className="salon-proof-image" />
            <figcaption>Account spend from the Meta Ads screenshot</figcaption>
          </figure>
        </div>
      </article>
      <article className="feature search-feature">
      <figure>
        <ZoomImage src="/media/campaigns/google-branded-search.jpg" label="Original Google Ads branded-search report" className="feature-proof" />
        <figcaption>Google Ads reporting snapshot · {featured.scope}</figcaption>
      </figure>
      <div className="feature-copy">
        <p className="kicker">{featured.channel} · {featured.title}</p>
        <h3>Measuring branded demand.</h3>
        <Stats metrics={featured.metrics} />
        <p>{featured.objective}</p>
      </div>
      </article>
    </div>
    <CampaignIndex campaigns={published.filter(item => item !== featured && item !== salon)} evidence={campaignEvidence} />
  </section>
}

