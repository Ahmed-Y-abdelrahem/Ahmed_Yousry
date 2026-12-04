import { ExperienceSection } from '../portfolio-sections'
import { pageMetadata } from '../page-metadata'

export const metadata = pageMetadata('/experience')

export default function Page() {
  return <ExperienceSection as="h1" />
}

