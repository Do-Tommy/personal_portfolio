import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/lexend/wght.css'
import '@/styles/globals.css'
import Header from '@/components/Header'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { absoluteUrl, siteMeta } from '@/lib/siteMeta'

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter()
  const canonical = absoluteUrl(pathname)
  const ogImage = absoluteUrl(siteMeta.ogImagePath)
  const squareImage = absoluteUrl(siteMeta.squareImagePath)
  return <>
    <Head>
      <title>{siteMeta.title}</title>
      <meta name="description" content={siteMeta.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteMeta.siteName} />
      <meta property="og:locale" content={siteMeta.locale} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content={siteMeta.title} />
      <meta property="og:description" content={siteMeta.description} />
      <meta property="og:image" key="og:image-wide" content={ogImage} />
      <meta property="og:image:secure_url" key="og:image:secure_url-wide" content={ogImage} />
      <meta property="og:image:type" key="og:image:type-wide" content="image/jpeg" />
      <meta property="og:image:width" key="og:image:width-wide" content="1200" />
      <meta property="og:image:height" key="og:image:height-wide" content="630" />
      <meta property="og:image:alt" key="og:image:alt-wide" content={siteMeta.ogImageAlt} />
      <meta property="og:image" key="og:image-small" content={squareImage} />
      <meta property="og:image:secure_url" key="og:image:secure_url-small" content={squareImage} />
      <meta property="og:image:type" key="og:image:type-small" content="image/jpeg" />
      <meta property="og:image:width" key="og:image:width-small" content="800" />
      <meta property="og:image:height" key="og:image:height-small" content="800" />
      <meta property="og:image:alt" key="og:image:alt-small" content={siteMeta.ogImageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={siteMeta.title} />
      <meta name="twitter:description" content={siteMeta.description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={siteMeta.ogImageAlt} />
    </Head>
    <a href="#main" className="skip">Skip to content</a>
    <Header />
    <Component {...pageProps} />
  </>
}
