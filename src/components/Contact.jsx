import { useState } from 'react'
import { FiMail, FiSend } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data/portfolio'
import useReveal from '../hooks/useReveal'
import SectionTitle from './SectionTitle'
import './Contact.css'

const empty = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [ref, visible] = useReveal()
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)

  const onChange = (e) => {
    setSent(false)
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Opens the visitor's email app with the message filled in.
  // Swap this for EmailJS, Formspree or your own Express API when ready.
  const onSubmit = (e) => {
    e.preventDefault()
    const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(empty)
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionTitle title="Contact Me" subtitle="Have an opportunity or a question? Send me a message." />
        <div ref={ref} className={`contact reveal ${visible ? 'is-visible' : ''}`}>
          <div className="contact__info">
            <h3>Let&apos;s work together</h3>
            <p>I am open to Junior MERN Stack Developer opportunities. Write to me and I will reply as soon as I can.</p>
            <a href={`mailto:${profile.email}`} className="contact__item"><span><FiMail /></span>{profile.email}</a>
            {/* <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__item"><span><FaLinkedinIn /></span>www.linkedin.com/in/meena-a-9095b786</a> */}
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact__item"><span><FaGithub /></span>https://github.com/meenaguru1234/</a>
          </div>

          <form className="contact__form" onSubmit={onSubmit}>
            <div className="contact__row">
              <label>Name
                <input type="text" name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
              </label>
              <label>Email
                <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
              </label>
            </div>
            <label>Subject
              <input type="text" name="subject" value={form.subject} onChange={onChange} placeholder="What is this about?" required />
            </label>
            <label>Message
              <textarea name="message" rows="6" value={form.message} onChange={onChange} placeholder="Write your message here" required />
            </label>
            <button type="submit" className="btn btn--primary"><FiSend /> Send Message</button>
            <p className="contact__status" role="status">{sent ? 'Your email app has opened with the message ready to send.' : ''}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
