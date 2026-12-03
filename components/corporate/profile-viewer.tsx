'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

import { company } from '@/content/company';
import { profileSlides } from '@/content/company-profile';
import { corporate } from '@/content/corporate';
import type { Locale } from '@/content/corporate';

import { SalesContact } from './company-details';

export function ProfileViewer({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);
  const slide = profileSlides[index];
  const count = profileSlides.length;
  const details = company[locale];

  return <section className="site-width profile-section" aria-label={details.profile}>
    <div className="profile-viewer">
      <div className="profile-slide">
        {slide.number === count ? (
          <div className="profile-text-slide">
            <h2>{details.legalName}</h2>
            <p>{details.address}</p>
            <p>{details.routes}</p>
            <SalesContact locale={locale} />
          </div>
        ) : 'points' in slide ? (
          <div className="profile-text-slide" lang="en">
            <h2>{slide.title}</h2>
            <p>{slide.summary}</p>
            <ul>{slide.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <p>{slide.note}</p>
          </div>
        ) : (
          <a href={`/company-profile/slide-${String(slide.number).padStart(2, '0')}.webp`}
            target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/company-profile/slide-${String(slide.number).padStart(2, '0')}.webp`}
              width={1600} height={900} alt={slide.title} lang="en" />
          </a>
        )}
      </div>
      <div className="profile-controls">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          <ChevronLeft size={18} aria-hidden="true" />{details.previous}
        </button>
        <span aria-live="polite">{details.slide} {index + 1} / {count}</span>
        <button type="button" disabled={index === count - 1} onClick={() => setIndex(index + 1)}>
          {details.next}<ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="profile-description">
        <strong>{details.slideSummary}</strong>
        <p lang={slide.number === count ? undefined : 'en'}>
          {slide.number === count ? details.profileIntro : slide.summary}
        </p>
      </div>
    </div>
    <aside className="profile-index">
      <label htmlFor="profile-slide-select">{details.slideList}</label>
      <select id="profile-slide-select" value={index}
        onChange={(event) => setIndex(Number(event.currentTarget.value))}>
        {profileSlides.map((item, pos) => <option key={item.number} value={pos} lang={item.number === count ? undefined : 'en'}>
          {String(item.number).padStart(2, '0')} · {item.number === count ? corporate[locale].contact : item.title}
        </option>)}
      </select>
      {locale !== 'en' && <p>{details.englishDeck}</p>}
    </aside>
  </section>;
}
