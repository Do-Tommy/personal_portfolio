const siteUrl = 'https://www.tommydo.dev'

export const siteMeta = {
  siteUrl,
  title: 'Tommy Do | Network Engineer',
  description:
    'Tommy Do is a network engineer at OpenColo in San Jose. Explore his data center deployments, network automation, and monitoring projects.',
  ogImagePath: '/metaImage.jpg?v=10',
  ogImageAlt: 'Tommy Do — Network Engineer portfolio',
  locale: 'en_US',
  siteName: 'Tommy Do',
}

export function absoluteUrl(path) {
  return new URL(path, siteUrl).toString()
}
export const resume = '/RESUME_TOMMYDO.pdf?v=20261212'
