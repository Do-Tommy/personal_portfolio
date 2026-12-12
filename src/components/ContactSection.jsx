import { ArrowUpRight } from 'lucide-react'
import ContactForm from './ContactForm'

export default function ContactSection() {
  const formId = process.env.NEXT_PUBLIC_FORM
  return <section id="contact"><div className="wrap blockSection split">
    <div><h2>Get in touch</h2><p>Have a network engineering role or an automation project in mind?</p></div>
    <div><a className="inlineLink" href="mailto:hello@tommydo.dev">hello@tommydo.dev <ArrowUpRight/></a>
    {formId && <ContactForm formId={formId}/>}</div>
  </div></section>
}
