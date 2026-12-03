import { CorporateHome, corporateMetadata } from '@/components/corporate/site';

import { getLocale } from './locale';
import type { LocalizedPageProps } from './locale';

export async function generateMetadata({ params }: LocalizedPageProps) {
  return corporateMetadata(await getLocale(params), 'home');
}

export default async function LocalizedHome({ params }: LocalizedPageProps) {
  return <CorporateHome locale={await getLocale(params)} />;
}
