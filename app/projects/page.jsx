import { ProjectsSection } from '../portfolio-sections'
import { pageMetadata } from '../page-metadata'

export const metadata = pageMetadata('/projects')

export default function Page() {
  return <ProjectsSection as="h1" />
}

