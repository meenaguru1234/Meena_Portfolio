import { FiExternalLink } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import ProjectVisual from './ProjectVisual'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  const { title, description, tags, demo, source, visual } = project
  return (
    <article className="project-card">
      <div className="project-card__media"><ProjectVisual type={visual} /></div>
      <div className="project-card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="project-card__tags" aria-label="Technologies used">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="project-card__actions">
          <a href={demo} className="btn btn--primary btn--sm" target="_blank" rel="noreferrer"><FiExternalLink /> Live Demo</a>
          <a href={source} className="btn btn--ghost btn--sm" target="_blank" rel="noreferrer"><FaGithub /> Source Code</a>
        </div>
      </div>
    </article>
  )
}
