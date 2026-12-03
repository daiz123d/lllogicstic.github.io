import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Box, Check, ClipboardList, Forklift, Globe2, MapPin, Route, Truck, Warehouse } from 'lucide-react';

import { corporate, corporatePath, languageTag, locales, packingPath } from '@/content/corporate';
import type { CorporatePage, Locale } from '@/content/corporate';
import { company, salesLinks } from '@/content/company';
import { homeOperations, operationsGallery } from '@/content/operations-gallery';

import { CompanyMark, CorporateFooter, SalesContact } from './company-details';
import { OperationsGallery } from './operations-gallery';

const serviceIcons = [Truck, Box, ClipboardList, Forklift, Warehouse, Route];
const languageNames = { en: 'EN', vi: 'VI', zh: '中文' };

export function corporateMetadata(locale: Locale, page: CorporatePage): Metadata {
  const copy = corporate[locale];
  const details = company[locale];
  const title = { home: copy.heroLabel, corridor: copy.routeTitle, profile: details.profile };
  const description = { home: copy.intro, corridor: copy.routeSummary, profile: details.profileIntro };
  return {
    title: `${title[page]} | KLD Vietnam`,
    description: description[page],
    icons: '/icon.svg',
    robots: { index: false, follow: false },
  };
}

export function CorporateDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <html lang={languageTag[locale]}><body>{children}</body></html>;
}

export function CorporateShell({ locale, page, children }: { locale: Locale; page: CorporatePage; children: ReactNode }) {
  const copy = corporate[locale];
  const home = corporatePath(locale);
  return <div className="corporate-site">
    <a className="skip-link" href="#main-content">{copy.skip}</a>
    <header className="corporate-header">
      <div className="site-width header-content">
        <CompanyMark locale={locale} />
        <nav className="primary-nav" aria-label={copy.navigation}>
          <a href={`${home}#services`}>{copy.services}</a>
          <a href={`${home}#network`}>{copy.network}</a>
          <a href={corporatePath(locale, 'profile')} aria-current={page === 'profile' ? 'page' : undefined}>{company[locale].profile}</a>
          <a href={packingPath}>{copy.packing}<ArrowUpRight size={13} aria-hidden="true" /></a>
        </nav>
        <nav className="locale-switch" aria-label={copy.language}>
          <Globe2 size={16} aria-hidden="true" />
          {locales.map((item) => <a key={item} href={corporatePath(item, page)} lang={languageTag[item]} hrefLang={languageTag[item]} aria-current={item === locale ? 'page' : undefined}>{languageNames[item]}</a>)}
        </nav>
        <a className="header-contact" href={`${home}#contact`}>{copy.contact}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
    {children}
    <CorporateFooter locale={locale} />
  </div>;
}

function CorridorDiagram({ locale }: { locale: Locale }) {
  const copy = corporate[locale];
  return <ol className="corridor-diagram" aria-label={copy.routeTitle}>
    <li><span className="corridor-point"><MapPin size={19} aria-hidden="true" /></span>{copy.origin}</li>
    <li><span className="corridor-point"><Truck size={19} aria-hidden="true" /></span>{copy.border}</li>
    <li><span className="corridor-point"><MapPin size={19} aria-hidden="true" /></span>{copy.destination}</li>
  </ol>;
}

export function CorporateHome({ locale }: { locale: Locale }) {
  const copy = corporate[locale];
  const corridor = corporatePath(locale, 'corridor');
  return <CorporateShell locale={locale} page="home">
    <main id="main-content">
      <section className="corporate-hero">
        <div className="site-width hero-grid">
          <div className="hero-copy">
            <p className="section-kicker-corporate">{copy.heroLabel}</p>
            <h1>{copy.headline}</h1>
            <p className="hero-intro">{copy.intro}</p>
            <div className="button-row">
              <a className="site-button button-primary" href={corridor}>{copy.explore}<ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className="site-button button-outline" href="#contact">{copy.discuss}<ArrowDownRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
        <figure className="hero-photo">
          <picture>
            <source media="(max-width: 860px)" srcSet="/images/kld-road-corridor-branded-small.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kld-road-corridor-branded.webp" alt={copy.photoAlt} width={1754} height={897} fetchPriority="high" />
          </picture>
          <figcaption>{copy.photo}</figcaption>
        </figure>
      </section>

      <section className="site-width section-space" id="services">
        <div className="section-heading">
          <p className="section-kicker-corporate">{copy.services}</p>
          <h2>{copy.serviceTitle}</h2>
          <p>{copy.serviceIntro}</p>
        </div>
        <div className="service-grid">
          {copy.serviceCards.map((service, index) => {
            const Icon = serviceIcons[index];
            return <article key={service.title} className="service-card">
              <span className="service-icon"><Icon size={27} strokeWidth={1.65} aria-hidden="true" /></span>
              <h3>{service.title}</h3><p>{service.text}</p>
            </article>;
          })}
        </div>
        <p className="fine-print">{copy.serviceNote}</p>
      </section>

      <section className="network-section" id="network">
        <div className="site-width section-space network-grid">
          <div className="section-heading">
            <p className="section-kicker-corporate">{copy.network}</p>
            <h2>{copy.routeTitle}</h2>
            <p>{copy.routeSummary}</p>
            <a className="text-action" href={corridor}>{copy.routeAction}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="network-panel">
            <p className="network-panel-label"><Route size={20} aria-hidden="true" />{copy.routeLabel}</p>
            <CorridorDiagram locale={locale} />
            <p className="route-regions">{company[locale].routes}</p>
          </div>
        </div>
      </section>

      <section className="operations-section" aria-labelledby="home-operations">
        <div className="site-width section-space">
          <div className="operations-heading section-heading">
            <h2 id="home-operations">{operationsGallery[locale].title}</h2>
            <a className="text-action" href={corporatePath(locale, 'profile')}>{company[locale].profile}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <OperationsGallery locale={locale} items={homeOperations} />
        </div>
      </section>

      <section className="site-width section-space about-grid" id="about">
        <div className="section-heading">
          <p className="section-kicker-corporate">{copy.about}</p>
          <h2>{copy.aboutTitle}</h2><p>{copy.aboutIntro}</p>
          <ol className="process-list">{copy.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <a className="text-action" href={corporatePath(locale, 'profile')}>{company[locale].profile}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <article className="tool-card">
          <span className="service-icon"><Box size={28} strokeWidth={1.5} aria-hidden="true" /></span>
          <h2>{copy.packing}</h2><p>{copy.packingIntro}</p>
          <a className="text-action" href={packingPath}>{copy.packingAction}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </article>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-width section-space contact-content section-heading">
          <div><p className="section-kicker-corporate">{copy.contact}</p><h2>{copy.contactTitle}</h2></div>
          <div>
            <ul className="shipment-list">{copy.contactItems.map((item) => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
            <SalesContact locale={locale} />
          </div>
        </div>
      </section>
    </main>
  </CorporateShell>;
}

export function CorporateCorridor({ locale }: { locale: Locale }) {
  const copy = corporate[locale];
  const home = corporatePath(locale);
  return <CorporateShell locale={locale} page="corridor">
    <main id="main-content">
      <section className="corridor-hero">
        <div className="site-width section-space">
          <nav className="breadcrumbs" aria-label={copy.breadcrumb}>
            <a href={home}>{copy.back}</a><span aria-hidden="true">/</span><a href={`${home}#network`}>{copy.network}</a>
          </nav>
          <p className="section-kicker-corporate">{copy.routeLabel}</p>
          <h1>{copy.routeTitle}</h1>
          <p className="hero-intro">{copy.routeSummary}</p>
          <a className="site-button button-primary" href="#shipment-checklist">{copy.discuss}<ArrowDownRight size={18} aria-hidden="true" /></a>
          <a className="site-button button-outline corridor-contact" href={salesLinks.email}>{company[locale].emailLabel}<ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="site-width section-space route-detail-grid" id="shipment-checklist">
        <div className="section-heading">
          <h2>{copy.routeChecklist}</h2>
          <ul className="route-checklist">{copy.checklist.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
          <a className="text-action" href={packingPath}>{copy.packingAction}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="network-panel route-detail-panel">
          <p className="network-panel-label"><Route size={20} aria-hidden="true" />{copy.network}</p>
          <CorridorDiagram locale={locale} />
          <p>{copy.routeNote}</p>
        </div>
      </section>
    </main>
  </CorporateShell>;
}
