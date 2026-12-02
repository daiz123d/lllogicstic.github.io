import { CorporateDocument } from '@/components/corporate/site';

import { getLocale } from './locale';
import type { LocalizedPageProps } from './locale';
import '../../components/corporate/site.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'vi' }, { locale: 'zh' }];
}

export default async function LocalizedLayout({ children, params }: LocalizedPageProps & { children: React.ReactNode }) {
  const locale = await getLocale(params);
  return <CorporateDocument locale={locale}>{children}</CorporateDocument>;
}
