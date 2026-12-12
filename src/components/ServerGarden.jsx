import Image from 'next/image'
import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

// Coordinates correspond to the original 250 × 206 pixel drawing.
const lights = [[100,40],[104,50],[96,62],[104,74],[100,88],[96,102],[152,48],[148,62],[152,80],[148,94]]

export default function ServerGarden() {
  const [paused, setPaused] = useState(false)
  return <div className={paused ? 'art paused' : 'art'}>
    <div className="scene" role="img" aria-label="Pixel art of a tabby napping on a server rack in a floating garden">
      <Image priority unoptimized width={250} height={206} src="/racks.png" alt=""/>
      <Image priority unoptimized className="tabby" width={38} height={20} src="/tabby.png" alt=""/>
      <Image unoptimized className="cloud west" width={37} height={13} src="/cloud.png" alt=""/>
      <Image unoptimized className="cloud east" width={37} height={13} src="/cloud.png" alt=""/>
      <svg aria-hidden="true" viewBox="0 0 250 206" shapeRendering="crispEdges">
        {lights.map(([x,y],i) => <rect key={i} className="led" x={x} y={y} width="2" height="2"
          style={{animationDelay: '-' + i * 0.43 + 's', animationDuration: (2 + i % 4 * 0.51) + 's'}}/>)}
        <path className="cursor" fill="#b7ffa7" d="M165 128l2 1v3l-2-1z"/>
        <path className="sleep" fill="#35634c" d="M71 11h5v2h-1v1h-1v1h2v1h-5v-1h1v-1h1v-1h1v-1h-3z"/>
      </svg>
    </div>
    <button type="button" className="motionToggle" onClick={() => setPaused(!paused)}
      aria-label={paused ? 'Play garden animation' : 'Pause garden animation'}>
      {paused ? <Play size={16}/> : <Pause size={16}/>}
    </button>
  </div>
}
