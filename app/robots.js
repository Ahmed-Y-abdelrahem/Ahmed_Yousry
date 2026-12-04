export default function robots() {
  const url = process.env.SITE_URL
  return url
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', url).href }
    : { rules: { userAgent: '*', disallow: '/' } }
}

