import { routes } from './routes'

export default function sitemap() {
  const url = process.env.SITE_URL
  return url ? ['/', ...routes.map(route => route.path)].map(path => ({ url: new URL(path, url).href })) : []
}

