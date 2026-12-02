import { CorporateDocument } from '@/components/corporate/site';

import '../../components/corporate/site.css';

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CorporateDocument locale="en">{children}</CorporateDocument>;
}
