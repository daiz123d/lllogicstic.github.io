import { company } from '@/content/company';
import type { Locale } from '@/content/corporate';
import { operationsGallery, profileOperations } from '@/content/operations-gallery';

import { SalesContact } from './company-details';
import { OperationsGallery } from './operations-gallery';
import { CorporateShell } from './site';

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
      <section className="site-width section-space" aria-labelledby="profile-operations">
        <div className="section-heading">
          <h2 id="profile-operations">{operationsGallery[locale].title}</h2>
        </div>
        <OperationsGallery locale={locale} items={profileOperations} fullImages />
      </section>
      <section className="contact-section" id="contact">
        <div className="site-width section-space contact-content section-heading">
          <div>
            <p className="section-kicker-corporate">{details.routeHeading}</p>
            <h2>{details.legalName}</h2>
            <p>{details.routes}</p>
          </div>
          <SalesContact locale={locale} />
        </div>
      </section>
    </main>
  </CorporateShell>;
}
