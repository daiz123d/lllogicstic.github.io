import type { Locale } from '@/content/corporate';
import { operationPhoto, operationsGallery } from '@/content/operations-gallery';
import type { Operation } from '@/content/operations-gallery';

export function OperationsGallery({ locale, items, fullImages = false }: { locale: Locale; items: readonly Operation[]; fullImages?: boolean }) {
  const { descriptions } = operationsGallery[locale];

  return <div className={`operations-grid${fullImages ? ' operations-grid-full' : ''}`}>
    {items.map((item) => {
      const { file, width, height } = operationPhoto[item];
      const { title, description, alt } = descriptions[item];
      const path = `/images/operations/${file}`;
      const image = (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`${path}.webp`}
          srcSet={width > 640 ? `${path}-640.webp 640w, ${path}.webp ${width}w` : undefined}
          sizes={width > 640 ? '(max-width: 560px) calc(100vw - 36px), (max-width: 900px) 46vw, 400px' : undefined}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          alt={alt}
        />
      );
      return <figure className={`operation-card operation-card-${item}`} key={item}>
        {fullImages ? <a className="operation-image-link" href={`${path}.webp`}>{image}</a> : image}
        <figcaption>
          <h3>{title}</h3>
          <p>{description}</p>
        </figcaption>
      </figure>;
    })}
  </div>;
}
