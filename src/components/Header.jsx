import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header onKeyDown={e => { if (e.key === 'Escape') { close(); e.currentTarget.querySelector('button').focus() } }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close() }}>
    <div className="wrap bar">
      <Link href="/#landing" onClick={close} className="brand">
        <svg viewBox="0 0 36 36" width="36" height="36" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="#194b3c" d="M2 12h32v21H2zM16 6h3v7h-3z"/>
          <path fill="#5d9c4e" d="M7 3h7v2h3v5h-7V8H7zM19 4h3V2h8v5h-3v2h-8z"/>
          <path stroke="#e3fbc3" strokeWidth="2.5" fill="none" d="m9 18 5 4-5 4m8 0h9"/>
        </svg>Tommy Do
      </Link>
      <button aria-label="Navigation" aria-controls="menu" className="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="menu" className={open ? 'expanded' : ''}>
        {['Work','Skills','Projects','About'].map(name => <Link key={name} onClick={close} href={'/#'+name.toLowerCase()}>{name}</Link>)}
      </nav>
      <Link className="button small" onClick={close} href="/#contact">Get in touch <ArrowUpRight size={17}/></Link>
    </div>
  </header>
}
