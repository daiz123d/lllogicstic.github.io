import { company } from '@/content/company';
import { corporate } from '@/content/corporate';
import type { Locale } from '@/content/corporate';
import { profileEn } from '@/content/profile-en';
import { profileChapters, profileNavigation } from '@/content/profile-structure';
import { profileVi } from '@/content/profile-vi';
import { profileZh } from '@/content/profile-zh';

import type { ProfileContent } from '@/content/profile-structure';

import { SalesContact } from './company-details';
import { OperationsGallery } from './operations-gallery';
import { CorporateShell } from './site';

const profile = { en: profileEn, vi: profileVi, zh: profileZh } satisfies Record<Locale, ProfileContent>;

export function CompanyProfile({ locale }: { locale: Locale }) {
  const details = company[locale];
  const page = profile[locale];

  return <CorporateShell locale={locale} page="profile">
    <main id="main-content">
      <section className="corridor-hero">
        <div className="site-width profile-heading">
          <p className="section-kicker-corporate">{details.legalName}</p>
          <h1>{details.profile}</h1>
          <p className="hero-intro">{details.profileIntro}</p>
        </div>
      </section>
      <nav className="profile-navigation" aria-label={page.navigation}>
        <div className="site-width">
          {profileNavigation.map((id) => <a key={id} href={`#${id}`}>{page.navigationLabels[id]}</a>)}
          <a href="#contact">{corporate[locale].contact}</a>
        </div>
      </nav>
      <div className="site-width profile-body">
        {profileChapters.map(({ id, images }) => {
          const chapter = page.chapters[id];
          const layout = images.length === 2 ? ' profile-chapter-pair' : images.length === 1 ? ' profile-chapter-with-media' : '';
          return <section className={`profile-chapter${layout}`} id={id} aria-labelledby={`${id}-heading`} key={id}>
            <div className="profile-chapter-copy">
              <h2 id={`${id}-heading`}>{chapter.title}</h2>
              <p>{chapter.intro}</p>
              {chapter.facts && <dl className="profile-facts">
                {chapter.facts.map(([label, detail]) => <div key={label}>
                  <dt>{label}</dt><dd>{detail}</dd>
                </div>)}
              </dl>}
              {chapter.steps && <ol className="profile-steps">
                {chapter.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>}
              {chapter.note && <p className="profile-note">{chapter.note}</p>}
            </div>
            {images.length > 0 && <OperationsGallery locale={locale} items={images} fullImages />}
          </section>;
        })}
      </div>
      <section className="contact-section" id="contact">
        <div className="site-width section-space contact-content section-heading">
          <div>
            <p className="section-kicker-corporate">{details.routeHeading}</p>
            <h2>{page.contactTitle}</h2>
            <p>{details.routes}</p>
          </div>
          <SalesContact locale={locale} />
        </div>
      </section>
    </main>
  </CorporateShell>;
}
