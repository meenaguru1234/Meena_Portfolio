import { skillGroups } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionTitle from './SectionTitle'
import './Skills.css'

export default function Skills() {
  const [ref, visible] = useReveal(0.1)
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle title="Technical Skills" subtitle="The technology stack I work with." />
        <div ref={ref} className={`skills reveal ${visible ? 'is-visible' : ''}`}>
          {skillGroups.map((group) => (
            <div key={group.title} className="skills__group">
              <h3>{group.title}</h3>
              <div className="skills__grid">
                {group.items.map(({ name, icon: Icon, level, color }) => (
                  <div key={name} className="skill-card" style={{ '--brand': color }}>
                    <span className="skill-card__icon"><Icon /></span>
                    <div className="skill-card__info">
                      <div className="skill-card__row">
                        <span>{name}</span>
                        <span className="skill-card__pct">{level}%</span>
                      </div>
                      <div className="skill-card__track" role="progressbar" aria-label={`${name} proficiency`} aria-valuenow={level} aria-valuemin="0" aria-valuemax="100">
                        <div className="skill-card__fill" style={{ width: visible ? `${level}%` : '0%' }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
