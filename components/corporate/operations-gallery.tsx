import type { Locale } from '@/content/corporate';
import { operationPhoto, operationsGallery } from '@/content/operations-gallery';
import type { Operation } from '@/content/operations-gallery';

export function OperationsGallery({ locale, items }: { locale: Locale; items: readonly Operation[] }) {
  const { descriptions } = operationsGallery[locale];

  return <div className="operations-grid">
    {items.map((item) => {
      const { file, width, height } = operationPhoto[item];
      const { title, description, alt } = descriptions[item];
      const path = `/images/operations/${file}`;
      return <figure className={`operation-card operation-card-${item}`} key={item}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${path}.webp`}
          srcSet={`${path}-640.webp 640w, ${path}.webp ${width}w`}
          sizes="(max-width: 560px) calc(100vw - 36px), (max-width: 900px) 46vw, 400px"
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          alt={alt}
        />
        <figcaption>
          <h3>{title}</h3>
          <p>{description}</p>
        </figcaption>
      </figure>;
    })}
  </div>;
}
