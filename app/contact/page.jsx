import { ContactSection } from '../portfolio-sections'
import { pageMetadata } from '../page-metadata'

export const metadata = pageMetadata('/contact')

export default function Page() {
  return <ContactSection as="h1" />
}

