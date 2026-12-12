import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'

const projects = [
  {
    name: 'Splice Desk', image: 'splice-garden', stack: 'Windows · C# · WebView2',
    description: 'A desktop editor for short vertical videos. Drop clips onto the timeline, adjust the crop, and add a soundtrack before exporting.',
    caption: 'A vertical crop of the server garden in Splice Desk.'
  },
  {
    name: 'Homeledger', image: 'homeledger', stack: 'Node.js · SQLite · Plaid',
    description: 'A read-only dashboard for bank accounts, cards, and investments. It filters out transfers and card payments so spending only counts once.',
    caption: 'Monthly spending and card statements using the built-in demo accounts.'
  },
  {
    name: 'Wardrobe', image: 'wardrobe', stack: 'React Native · Expo · FastAPI',
    description: 'A searchable closet made from photos of clothes. The app removes backgrounds, suggests tags, and helps put outfits together.',
    caption: 'The closet screen rendered on the web with illustrated sample garments.'
  },
  {
    name: 'Paperfolio', image: 'paperfolio', stack: 'React · TypeScript · FastAPI',
    description: 'A local portfolio tracker with a separate space for paper trades. Compare holdings over time and try out investing ideas with simulated orders.',
    caption: 'The one-month portfolio chart with simulated balances.'
  },
  {
    name: 'Cove', image: 'cove', stack: 'Svelte · TypeScript · Web Speech API',
    description: 'For couhper’s email client, I contributed morning and evening inbox digests and voice dictation for composing replies.',
    caption: 'The evening digest component with fictional messages grouped by sender and topic.'
  },
  {
    name: 'Spool', image: 'spool', stack: 'Python · JavaScript',
    description: 'A local workspace for saving public media and converting files. Queue several links, pick an output format, and trim or crop clips before export.',
    caption: 'The link queue and output controls in the browser workspace.'
  }
]

export default function Projects() {
  const dialog = useRef(null)
  const [current, setCurrent] = useState(null)
  return <section id="projects" className="wrap blockSection">
    <h2>Side projects</h2>
    <div className="gridCards gallery">
      {projects.map(project => <article key={project.name}>
        <button className="preview" aria-label={'Enlarge ' + project.name + ' screenshot'} aria-haspopup="dialog"
          onClick={() => { setCurrent(project); dialog.current.showModal() }}>
          <Image unoptimized width={1280} height={800} src={'/projects/' + project.image + '.webp'} alt={project.caption}/>
          <span><Maximize2 size={16}/></span>
        </button>
        <div className="projectText">
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <p className="tools">{project.stack}</p>
        </div>
      </article>)}
    </div>
    <div className="extras">
      <h3>Smaller builds</h3>
      <div className="links">
        <a href="https://github.com/Do-Tommy/matcha-tracker">Matcha restock alerts <ArrowUpRight size={16}/></a>
        <a href="https://do-tommy.github.io/tpumpme/">Tpump randomizer <ArrowUpRight size={16}/></a>
        <a href="https://github.com/Do-Tommy/py-image-converter">Python image converter <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <dialog ref={dialog} aria-labelledby="previewTitle" onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
      <div className="viewer">
        <div><h3 id="previewTitle">{current?.name}</h3><button aria-label="Close screenshot" onClick={() => dialog.current.close()}><X/></button></div>
        {current && <Image unoptimized width={1280} height={800} src={'/projects/' + current.image + '.webp'} alt={current.caption}/>}
        <p>{current?.caption}</p>
      </div>
    </dialog>
  </section>
}
