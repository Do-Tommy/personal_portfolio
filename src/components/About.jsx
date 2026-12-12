import Image from 'next/image'
import { FaSpotify } from 'react-icons/fa'

export default function About() {
  return <section className="wrap blockSection split" id="about">
    <Image className="portrait" src="/DSC00639.jpg" width={2400} height={1560} sizes="(max-width:760px) 90vw, 440px" alt="Tommy Do outdoors at sunset"/>
    <div><h2>About me</h2><p>I grew up in San Jose. My first experiments with code were tweaking MySpace layouts and writing scripts for Ragnarok Online. I still like taking something I use every day and figuring out how to make it work a little better.</p>
    <p>At OpenColo, that might mean tracing a link across a data center one day and writing a Python tool the next. Outside work, I tinker with local language models, track down matcha, and listen to music.</p>
    <a className="inlineLink" href="https://open.spotify.com/user/hjvo7uwfnnzw822obtp4db5il"><FaSpotify/> My Spotify</a></div>
  </section>
}
