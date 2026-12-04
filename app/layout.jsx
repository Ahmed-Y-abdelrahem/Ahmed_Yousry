import Link from 'next/link'
import { routes } from './routes'
import { profile } from './content'
import { PortfolioInteractions } from './portfolio-interactions'
import './globals.css'

const siteUrl = process.env.SITE_URL

export const metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: './' } } : {}),
  title: 'Ahmed Yousry | Performance Marketing & Growth',
  description: profile.description,
  openGraph: {
    title: 'Ahmed Yousry | Performance Marketing & Growth',
    description: profile.description,
    type: 'website',
    locale: 'en_US',
    ...(siteUrl ? { url: siteUrl, images: ['/media/social.webp'] } : {}),
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.png' },
}

export default function RootLayout({ children }) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: 'Senior Performance Marketing & Growth Specialist',
    address: { '@type': 'PostalAddress', addressLocality: 'Dammam', addressCountry: 'SA' },
    sameAs: [profile.linkedIn, profile.github],
    url: siteUrl,
  }

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
        <a className="skip" href="#main">Skip to content</a>
        <header className="mast">
          <div className="wrap bar">
            <Link href="/" className="brand">Ahmed Yousry<span>.</span></Link>
            <nav aria-label="Portfolio navigation">
              {routes.filter(({ path }) => path !== '/contact').map(({ path, label }) => <Link key={path} href={path}>{label}</Link>)}
              <Link href="/about#credentials">Certifications</Link>
            </nav>
            <Link className="contact-link" href="/contact">Contact</Link>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="wrap footer">
          <span>Ahmed Yousry Baakhet</span>
          <Link href="/concepts/index.html">Concept previews</Link>
          <a href="#main">Back to top</a>
        </footer>
        <PortfolioInteractions />
      </body>
    </html>
  )
}



