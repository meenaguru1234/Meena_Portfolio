import { FiCheckCircle } from 'react-icons/fi'
import { aboutPoints, profile } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionTitle from './SectionTitle'
import './About.css'

export default function About() {
  const [ref, visible] = useReveal()
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionTitle title="About Me" subtitle="A little about who I am and what I am working towards." />
        <div ref={ref} className={`about reveal ${visible ? 'is-visible' : ''}`}>
          <div className="about__card">
            <div className="about__avatar" aria-hidden="true">AM</div>
            <h3>{profile.name}</h3>
            <p className="about__role">{profile.jobTitle}</p>
            <p className="about__qual">{profile.qualification}</p>
            <a href={`mailto:${profile.email}`} className="about__mail">{profile.email}</a>
          </div>

          <div className="about__body">
            <p className="about__summary">{profile.summary}</p>
            <ul className="about__list">
              {aboutPoints.map((point) => (
                <li key={point}>
                  <FiCheckCircle aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
