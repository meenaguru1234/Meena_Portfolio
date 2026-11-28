import { projects } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import './Projects.css'

export default function Projects() {
  const [ref, visible] = useReveal(0.08)
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionTitle title="Projects" subtitle="Practical applications I have built while learning the MERN stack." />
        <div ref={ref} className={`projects reveal ${visible ? 'is-visible' : ''}`}>
          {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  )
}
