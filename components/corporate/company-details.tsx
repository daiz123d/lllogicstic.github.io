import { ArrowUpRight, Mail, MapPin, Phone, Route } from 'lucide-react';

import { company, hotline, salesEmail, salesLinks } from '@/content/company';
import { corporate, corporatePath, packingPath } from '@/content/corporate';
import type { Locale } from '@/content/corporate';

export function CompanyMark({ locale }: { locale: Locale }) {
  return <a href={corporatePath(locale)} className="wordmark" aria-label={company[locale].legalName}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/kld-profile-logo.webp" width={152} height={56} alt="" />
  </a>;
}

export function SalesContact({ locale }: { locale: Locale }) {
  const details = company[locale];
  return <div className="sales-contact">
    <div className="sales-channels">
      <a href={salesLinks.email}>
        <Mail size={16} aria-hidden="true" />
        <span><small>{details.emailLabel}</small>{salesEmail}</span>
      </a>
      <a href={salesLinks.phone}>
        <Phone size={16} aria-hidden="true" />
        <span><small>{details.phoneLabel}</small>{hotline}</span>
      </a>
    </div>
    <p className="sales-messaging">
      <span>{details.channels}</span>
      <a href={salesLinks.zalo}>Zalo <ArrowUpRight size={13} aria-hidden="true" /></a>
      <a href={salesLinks.whatsapp}>WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
    </p>
  </div>;
}

export function CorporateFooter({ locale }: { locale: Locale }) {
  const copy = corporate[locale];
  const details = company[locale];
  const home = corporatePath(locale);
  return <footer className="corporate-footer">
    <div className="site-width footer-main">
      <div className="footer-company">
        <CompanyMark locale={locale} />
        <h2>{details.legalName}</h2>
        <address aria-label={details.addressHeading}><MapPin size={18} aria-hidden="true" /><span>{details.address}</span></address>
        <p className="footer-routes"><Route size={18} aria-hidden="true" /><span><strong>{details.routeHeading}</strong>{details.routes}</span></p>
      </div>
      <nav className="footer-links" aria-label={details.quickLinks}>
        <h2>{details.quickLinks}</h2>
        <a href={`${home}#services`}>{copy.services}</a>
        <a href={corporatePath(locale, 'corridor')}>{copy.network}</a>
        <a href={corporatePath(locale, 'profile')}>{details.profile}</a>
        <a href={packingPath}>{copy.packing}</a>
      </nav>
      <div className="footer-contact">
        <h2>{copy.contact}</h2>
        <SalesContact locale={locale} />
      </div>
    </div>
    <div className="site-width footer-bottom">
      <small>© {details.legalName}</small>
      <small>kldvn.com</small>
    </div>
  </footer>;
}
