import { CorporateCorridor, corporateMetadata } from '@/components/corporate/site';

import { getLocale } from '../../locale';
import type { LocalizedPageProps } from '../../locale';

export async function generateMetadata({ params }: LocalizedPageProps) {
  return corporateMetadata(await getLocale(params), 'corridor');
}

export default async function LocalizedChinaVietnam({ params }: LocalizedPageProps) {
  return <CorporateCorridor locale={await getLocale(params)} />;
}
