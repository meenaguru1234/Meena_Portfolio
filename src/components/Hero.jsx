import { FiArrowDown, FiMail } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data/portfolio'
import DeveloperIllustration from './DeveloperIllustration'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__badge">
            <span className="hero__dot" /> Open to Junior MERN Stack roles
          </p>
          <h1>
            Hi, I&apos;m <span className="gradient-text">{profile.firstName}</span>
          </h1>
          <h2 className="hero__role">{profile.role}</h2>
          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">View My Projects</a>
            <a href="#contact" className="btn btn--ghost"><FiMail /> Contact Me</a>
          </div>

          <div className="hero__social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
          </div>
        </div>

        <div className="hero__visual">
          <DeveloperIllustration />
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section"><FiArrowDown /></a>
    </section>
  )
}
