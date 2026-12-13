import PacketTrails from './PacketTrails'
import ServerGarden from './ServerGarden'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { ArrowDown, FileText, MapPin } from 'lucide-react'
import { resume } from '@/lib/siteMeta'

export default function Landing() {
  return <section id="landing">
    <PacketTrails/>
    <div className="wrap hero">
      <div className="intro">
        <div className="location"><MapPin size={16}/>San Jose, CA</div>
        <h1>Tommy Do<span>.</span></h1>
        <p className="role">Network Engineer</p>
        <p className="lead">At <strong>OpenColo</strong>, I design and deploy server cabinets, run data center networks, and build the tools my team uses to manage them.</p>
        <div className="actions">
          <a href="#work" className="button">View work <ArrowDown size={18}/></a>
          <a href={resume} className="button secondary" target="_blank" rel="noreferrer"><FileText size={17}/> Resume</a>
          <a className="button secondary profileLink" href="https://github.com/do-tommy" target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FaGithub size={21}/></a>
          <a className="button secondary profileLink" href="https://www.linkedin.com/in/tommy-do-9aaa26169/" target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FaLinkedinIn size={20}/></a>
        </div>
      </div>
      <ServerGarden/>
      <a className="scrollCue" href="#work" aria-label="Scroll to work"><ArrowDown size={22}/></a>
    </div>
  </section>
}
