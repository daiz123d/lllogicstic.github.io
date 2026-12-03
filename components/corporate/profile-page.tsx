import { company } from '@/content/company';
import type { Locale } from '@/content/corporate';

import { CorporateShell } from './site';
import { ProfileViewer } from './profile-viewer';

export function CompanyProfile({ locale }: { locale: Locale }) {
  const details = company[locale];

  return <CorporateShell locale={locale} page="profile">
    <main id="main-content">
      <section className="corridor-hero">
        <div className="site-width profile-heading">
          <p className="section-kicker-corporate">{details.legalName}</p>
          <h1>{details.profile}</h1>
          <p className="hero-intro">{details.profileIntro}</p>
        </div>
      </section>
      <ProfileViewer locale={locale} />
    </main>
  </CorporateShell>;
}
