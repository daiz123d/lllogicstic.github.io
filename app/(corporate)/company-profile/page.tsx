import { CompanyProfile } from '@/components/corporate/profile-page';
import { corporateMetadata } from '@/components/corporate/site';

export const metadata = corporateMetadata('en', 'profile');

export default function ProfilePage() {
  return <CompanyProfile locale="en" />;
}
