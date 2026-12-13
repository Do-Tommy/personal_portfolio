import { NextResponse } from 'next/server'

// Block declared bulk crawlers only. User agents cannot establish a visitor's identity.
const bulkCrawler = /\b(GPTBot|ClaudeBot|CCBot|Bytespider|Amazonbot|meta-externalagent|FacebookBot|Diffbot|PetalBot|AhrefsBot|SemrushBot|MJ12bot|DotBot|BLEXBot|DataForSeoBot|ImagesiftBot|omgili|YouBot|cohere-ai|anthropic-ai)\b/i

export function middleware(request) {
  const path = request.nextUrl.pathname
  if (path !== '/robots.txt' && bulkCrawler.test(request.headers.get('user-agent') || '')) {
    return new NextResponse('Forbidden', {
      status: 403,
      headers: { 'Cache-Control': 'private, no-store' },
    })
  }

  const response = NextResponse.next()
  if (path === '/RESUME_TOMMYDO.pdf' || path === '/DSC00639.jpg') {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return response
}
