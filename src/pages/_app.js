import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/lexend/wght.css'
import '@/styles/globals.css'
import Header from '@/components/Header'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { absoluteUrl, siteMeta } from '@/lib/siteMeta'

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter()
  return <>
    <Head>
      <title>{siteMeta.title}</title>
      <meta name="description" content={siteMeta.description} />
      <link rel="canonical" href={absoluteUrl(pathname)} />
    </Head>
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <Component {...pageProps} />
  </>
}
