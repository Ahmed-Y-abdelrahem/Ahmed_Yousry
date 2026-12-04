export default function SectionHeading({ label, title, description, as: Heading = "h2" }) {
  return <div className="section-heading">
    <p className="eyebrow">{label}</p>
    <Heading>{title}</Heading>
    {description && <p className="muted">{description}</p>}
  </div>
}
