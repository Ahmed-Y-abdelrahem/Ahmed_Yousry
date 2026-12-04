import CampaignSection from './campaign-section'
import { pageMetadata } from '../page-metadata'

export const metadata = pageMetadata('/campaigns')

export default function Page() {
  return <CampaignSection as="h1" />
}

