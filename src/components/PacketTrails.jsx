// Paths run along the margins so the packets stay clear of the intro text.
const tracks = [
  'M-10 84 H64 L116 32 H368 L396 60 H495',
  'M-10 110 H76 L128 58 H235',
  'M244 560 H472 L525 507 H645 L717 435 H795',
  'M515 585 H668 L718 535 H870 L914 491 H1010',
  'M1450 136 H1330 L1262 68 H1162',
  'M1450 385 H1328 L1296 417 H1220',
  'M694 0 V61 L759 126 H852'
]

export default function PacketTrails() {
  return <svg className="trails" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
    {tracks.map((d, i) => <g key={d}>
      <path d={d} className="trace" />
      <path d={d} className="packet" pathLength="100"
        style={{animationDuration: (3.8 + i % 3 * 1.25) + 's', animationDelay: '-' + (i + 1) * .83 + 's'}}/>
    </g>)}
  </svg>
}
