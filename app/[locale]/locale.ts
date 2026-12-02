import { notFound } from 'next/navigation';

import { isLocalizedLocale } from '@/content/corporate';

export type LocalizedPageProps = { params: Promise<{ locale: string }> };

export async function getLocale(params: LocalizedPageProps['params']) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  return locale;
}
