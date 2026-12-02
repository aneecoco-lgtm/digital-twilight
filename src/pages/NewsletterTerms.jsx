import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Impressum.css'

const BLOCKS = [
  ['Who is responsible', 'Digital Twilight, Annalisa Cosentino, Josackerweg 2, 8135 Langnau am Albis, Switzerland.'],
  ['What is collected', 'Your email address, the date you signed up and the consent you gave.'],
  ['What it is used for', 'Only to give you the brochure you asked for and to send you the Digital Twilight newsletter, with news about services, offers and projects.'],
  ['Your consent', 'You give it by ticking the box and sending the form. You can withdraw it at any time, with the unsubscribe link or by writing to info@digital-twilight.com.'],
  ['Sharing', 'Your email address is not sold or shared for advertising. Service providers that host the website and deliver email process it only to provide that service.'],
  ['Mailchimp', 'The mailing list is managed with Mailchimp (Intuit Inc., USA). When you send the form, your email address goes to Mailchimp and is stored on servers in the United States.'],
  ['How long it is kept', 'Until you unsubscribe or ask for it to be deleted.'],
  ['Your rights', 'You can ask to see, correct or delete your data by writing to info@digital-twilight.com.'],
]

export default function NewsletterTerms() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <main className="imp">
      <nav className="imp-nav">
        <Link to="/mompreneur" className="imp-back">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 3L5 9L11 15" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          Back
        </Link>
        <span className="imp-nav-title">Digital Twilight</span>
      </nav>

      <div className="imp-inner">
        <span className="imp-label">Legal</span>
        <h1 className="imp-title">Newsletter terms &amp; privacy</h1>
        {BLOCKS.map(([label, text]) => (
          <section className="imp-block" key={label}>
            <span className="imp-block-label">{label}</span>
            <p className="imp-block-body">{text}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
