import { CompanyProfile } from '@/components/corporate/profile-page';
import { corporateMetadata } from '@/components/corporate/site';

import { getLocale } from '../locale';
import type { LocalizedPageProps } from '../locale';

export async function generateMetadata({ params }: LocalizedPageProps) {
  return corporateMetadata(await getLocale(params), 'profile');
}

export default async function LocalizedProfile({ params }: LocalizedPageProps) {
  return <CompanyProfile locale={await getLocale(params)} />;
}
