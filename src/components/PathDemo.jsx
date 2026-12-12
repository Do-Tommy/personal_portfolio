import { useState } from 'react'

export default function PathDemo() {
  const [down, setDown] = useState(false)
  return <figure className="demo">
    <figcaption>Redundant uplinks · illustrative example</figcaption>
    <svg viewBox="0 0 300 174" role="img" aria-label="Each leaf connects to both spines. The highlighted route starts at a server on Leaf A.">
      <g stroke="#b6cbbf" strokeWidth="2" fill="none">
        <path d="M70 36L230 108M230 36V108M70 108V36M70 108L230 36M70 108V148"/>
        <path stroke="#287151" strokeWidth="4" d={down ? 'M70 148V108L230 36' : 'M70 148V36'}/>
        {down && <g stroke="#a94b22"><path strokeDasharray="4 4" d="M70 36V96"/><path d="M63 60l14 14m0-14L63 74" strokeWidth="3"/></g>}
      </g>
      {[['Spine A',70,22],['Spine B',230,22],['Leaf A',70,108],['Leaf B',230,108],['Server',70,158]].map(([name,x,y]) =>
        <g key={name}><rect x={x-43} y={y-14} width="86" height="28" rx="6" fill="#174938"/>
        <text x={x} y={y+4} fontSize="12" textAnchor="middle" fill="white">{name}</text></g>)}
    </svg>
    <div><p aria-live="polite">{down ? 'The link to Spine A is down. Leaf A can still forward traffic through Spine B.' : 'This example follows one flow from Leaf A to Spine A. Both uplinks are available.'}</p>
    <button type="button" className="button small" onClick={() => setDown(!down)}>{down ? 'Restore link' : 'Simulate link loss'}</button></div>
  </figure>
}
