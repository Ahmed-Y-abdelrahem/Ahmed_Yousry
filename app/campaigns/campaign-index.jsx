'use client'

import { useState } from 'react'
import { Stats, ZoomImage } from '../portfolio-media'

export default function CampaignIndex({ campaigns, evidence }) {
  const [platform, setPlatform] = useState('')
  const platforms = [...new Set(campaigns.map(item => item.channel))]
  const visible = campaigns.filter(item => !platform || item.channel === platform)

  return <div className="campaign-index">
    <div className="index-head">
      <h3>More campaign results</h3>
      <div>
        <label htmlFor="platform">Platform</label>
        <select id="platform" value={platform} onChange={event => setPlatform(event.target.value)}>
          <option value="">All platforms</option>
          {platforms.map(name => <option key={name}>{name}</option>)}
        </select>
      </div>
    </div>
    <div className="campaign-results" aria-label="Filtered campaign results">
      {visible.map(item => {
        const screenshot = evidence[item.slug]
        const details = [
          ['Business challenge', item.challenge], ['Responsibilities', item.responsibilities],
          ['Budget', item.budget], ['Audience', item.audience], ['Strategy', item.strategy],
          ['Execution', item.execution], ['Optimization', item.optimization], ['Lessons', item.lessons],
        ].filter(([, value]) => value)
        return <details className="campaign-row" key={item.slug}>
          <summary>
            <span className="kicker">{item.channel}{screenshot && <span className="campaign-proof-marker">Screenshot</span>}</span><strong>{item.title}</strong>
            <span className="row-result">{item.metrics[0][0]} <small>{item.metrics[0][1]}</small></span>
          </summary>
          <div className="campaign-details">
            <p>{item.scope}</p>
            {item.industry && <p>{item.industry}</p>}
            {item.objective && <p>{item.objective}</p>}
            <Stats metrics={item.metrics} />
            {details.length > 0 && <dl className="campaign-context">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
            {screenshot && <ZoomImage src={`/media/campaigns/${screenshot.file}`} label={`${item.title} source report`} className={screenshot.excerpt ? "detail-proof evidence-excerpt" : "detail-proof"} position={screenshot.position} />}
          </div>
        </details>
      })}
    </div>
    <p className="fine">Reporting periods can overlap. Screenshot excerpts show the reporting data with account identifiers removed.</p>
  </div>
}

