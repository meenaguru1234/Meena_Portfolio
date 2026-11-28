import './SectionTitle.css'

export default function SectionTitle({ title, subtitle }) {
  return (
    <header className="section-title">
      <h2>{title}</h2>
      <span className="section-title__bar" aria-hidden="true" />
      {subtitle && <p>{subtitle}</p>}
    </header>
  )
}
