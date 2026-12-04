import Image from 'next/image'

export function ZoomImage({ src, fullSrc = src, label, className = '', position, sizes = '(max-width: 650px) 100vw, 50vw' }) {
  return (
    <a className={`zoom ${className}`} href={fullSrc} data-lightbox="" data-alt={label} aria-label={`Enlarge ${label}`}>
      <Image src={src} alt={label} fill sizes={sizes} style={position ? { objectPosition: position } : undefined} />
      <span>Enlarge image</span>
    </a>
  )
}

export function Stats({ metrics }) {
  return <dl className="stats">{metrics.map(([value, label]) => (
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
  ))}</dl>
}

export function SectionTitle({ label, title, as: Heading = 'h2' }) {
  return <div className="section-intro"><p className="kicker">{label}</p><Heading>{title}</Heading></div>
}

