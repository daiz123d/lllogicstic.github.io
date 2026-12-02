import { CorporateHome, corporateMetadata } from '@/components/corporate/site';

export const metadata = corporateMetadata('en', 'home');

export default function Home() {
  return <CorporateHome locale="en" />;
}
