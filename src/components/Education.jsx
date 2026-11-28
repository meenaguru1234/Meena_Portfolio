import { FiBookOpen, FiAward } from 'react-icons/fi'
import { education } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionTitle from './SectionTitle'
import './Education.css'

export default function Education() {
  const [ref, visible] = useReveal()
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle title="Education" subtitle="My academic background and training." />
        <ol ref={ref} className={`timeline reveal ${visible ? 'is-visible' : ''}`}>
          {education.map((item, i) => (
            <li key={item.degree} className="timeline__item">
              <span className="timeline__icon" aria-hidden="true">{i === 0 ? <FiAward /> : <FiBookOpen />}</span>
              <article className="timeline__card">
                <span className="timeline__year">{item.year}</span>
                <h3>{item.degree}</h3>
                <p className="timeline__school">{item.institution}</p>
                <p className="timeline__note">{item.note}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
