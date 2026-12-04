import { AboutSection, CredentialsSection, ToolsSection } from '../portfolio-sections'
import { pageMetadata } from '../page-metadata'

export const metadata = pageMetadata('/about')

export default function AboutPage() {
  return <><AboutSection as="h1" /><ToolsSection /><CredentialsSection /></>
}

