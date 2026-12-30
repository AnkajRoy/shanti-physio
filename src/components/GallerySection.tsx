import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { CLINIC, type GalleryCategory, type GalleryItem } from '../data/clinic';
import { useScrollLock } from '../hooks/useScrollLock';
import { useLanguage } from '../i18n/useLanguage';

type GalleryTab = 'all' | GalleryCategory;

interface GallerySectionProps {
  onSelectTreatment: (treatment: string) => void;
}

function withBasePath(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${path.replace(/^\/+/, '')}`;
}

interface GalleryPictureProps {
  item: GalleryItem;
  alt: string;
  className: string;
  loading?: 'lazy' | 'eager';
  webpFailed: boolean;
  onWebpError: () => void;
}

function GalleryPicture({
  item,
  alt,
  className,
  loading = 'lazy',
  webpFailed,
  onWebpError,
}: GalleryPictureProps) {
  const webpSrc = withBasePath(item.webpPath);
  const jpgSrc = withBasePath(item.jpgPath);

  return (
    <picture className="block h-full w-full">
      {!webpFailed && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={jpgSrc}
        alt={alt}
        width={item.width}
        height={item.height}
        loading={loading}
        decoding="async"
        onError={() => {
          if (!webpFailed) onWebpError();
        }}
        className={className}
      />
    </picture>
  );
}

export function GallerySection({ onSelectTreatment }: GallerySectionProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GalleryTab>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [webpFailedMap, setWebpFailedMap] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedIdRef = useRef<string | null>(null);

  const items = CLINIC.gallery;

  const filterTabs: { id: GalleryTab; label: string; count: number }[] = [
    { id: 'all', label: t.gallery.tabs.all, count: items.length },
    {
      id: 'clinic',
      label: t.gallery.tabs.clinic,
      count: items.filter((item) => item.category === 'clinic').length,
    },
    {
      id: 'rehab',
      label: t.gallery.tabs.rehab,
      count: items.filter((item) => item.category === 'rehab').length,
    },
    {
      id: 'electrotherapy',
      label: t.gallery.tabs.electrotherapy,
      count: items.filter((item) => item.category === 'electrotherapy').length,
    },
  ];

  const filteredItems =
    activeTab === 'all' ? items : items.filter((item) => item.category === activeTab);
  const portraitItems = filteredItems.filter((item) => item.orientation === 'portrait');
  const wideItems = filteredItems.filter((item) => item.orientation === 'wide');

  const isLightboxOpen = lightboxIndex !== null && filteredItems[lightboxIndex] !== undefined;
  const activeItem = isLightboxOpen ? filteredItems[lightboxIndex] : null;
  const activeCopy = activeItem ? t.gallery.items[activeItem.id] : null;

  useScrollLock(isLightboxOpen);

  function markWebpFailed(id: string) {
    setWebpFailedMap((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }

  function handleTabChange(tab: GalleryTab) {
    setActiveTab(tab);
    setLightboxIndex(null);
  }

  function openLightbox(item: GalleryItem) {
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    if (idx === -1) return;
    lastOpenedIdRef.current = item.id;
    setLightboxIndex(idx);
  }

  function closeLightbox() {
    setLightboxIndex(null);
    const restoreId = lastOpenedIdRef.current;
    requestAnimationFrame(() => {
      if (restoreId) {
        triggerRefs.current[restoreId]?.focus({ preventScroll: true });
      }
    });
  }

  function showPrevious() {
    if (filteredItems.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
    );
  }

  function showNext() {
    if (filteredItems.length <= 1) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
  }

  const filteredLengthRef = useRef(filteredItems.length);
  const lastOpenedIdCopyRef = useRef<string | null>(null);

  useEffect(() => {
    filteredLengthRef.current = filteredItems.length;
    lastOpenedIdCopyRef.current = lastOpenedIdRef.current;
  });

  useEffect(() => {
    if (!isLightboxOpen) return;
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
        const restoreId = lastOpenedIdCopyRef.current;
        requestAnimationFrame(() => {
          if (restoreId) {
            triggerRefs.current[restoreId]?.focus({ preventScroll: true });
          }
        });
      } else if (event.key === 'ArrowLeft') {
        const len = filteredLengthRef.current;
        if (len <= 1) return;
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + len) % len));
      } else if (event.key === 'ArrowRight') {
        const len = filteredLengthRef.current;
        if (len <= 1) return;
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % len));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  function renderCard(item: GalleryItem, isWide: boolean) {
    const copy = t.gallery.items[item.id];
    const webpFailed = Boolean(webpFailedMap[item.id]);

    return (
      <article
        key={item.id}
        className="editorial-surface group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/55"
      >
        <button
          ref={(el) => {
            triggerRefs.current[item.id] = el;
          }}
          type="button"
          onClick={() => openLightbox(item)}
          aria-label={`${t.gallery.viewLarger}: ${copy.title}`}
          className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          <div
            className={`relative w-full overflow-hidden bg-tint ${
              isWide ? 'aspect-[1024/410]' : 'aspect-[4/5]'
            }`}
          >
            <GalleryPicture
              item={item}
              alt={copy.alt}
              webpFailed={webpFailed}
              onWebpError={() => markWebpFailed(item.id)}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-ink/65 text-white transition-transform duration-200 group-hover:scale-105"
            >
              <Expand className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <span className="inline-flex w-fit rounded-full border border-hairline bg-tint px-2.5 py-0.5 font-mono-data text-[10px] font-medium uppercase tracking-[0.08em] text-accent">
              {copy.tag}
            </span>
            <h3 className="mt-2.5 font-display text-lg font-medium leading-snug tracking-[-0.01em] text-ink">
              {copy.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{copy.caption}</p>
          </div>
        </button>
      </article>
    );
  }

  const lightboxModal =
    isLightboxOpen && activeItem && activeCopy && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-3 sm:p-6"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-2xl sm:rounded-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="shrink-0 rounded-full bg-tint px-2.5 py-0.5 font-mono-data text-[11px] font-medium text-accent">
                    {lightboxIndex! + 1} / {filteredItems.length}
                  </span>
                  <span className="truncate font-mono-data text-[11px] uppercase tracking-[0.1em] text-muted">
                    {activeCopy.tag}
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.gallery.closeLightbox}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas text-ink transition-colors hover:bg-tint"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#091A1D] p-3 sm:p-5">
                <div className="flex max-h-[58dvh] w-full items-center justify-center sm:max-h-[62dvh]">
                  <GalleryPicture
                    item={activeItem}
                    alt={activeCopy.alt}
                    loading="eager"
                    webpFailed={Boolean(webpFailedMap[activeItem.id])}
                    onWebpError={() => markWebpFailed(activeItem.id)}
                    className="mx-auto max-h-[58dvh] w-auto max-w-full rounded-lg object-contain sm:max-h-[62dvh]"
                  />
                </div>

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label={t.gallery.previousPhoto}
                      className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/70 text-white transition-colors hover:bg-ink"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={t.gallery.nextPhoto}
                      className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/70 text-white transition-colors hover:bg-ink"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col gap-3 border-t border-hairline bg-surface px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div className="min-w-0">
                  <h3
                    id="gallery-lightbox-title"
                    className="font-display text-lg font-medium text-ink sm:text-xl"
                  >
                    {activeCopy.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{activeCopy.caption}</p>
                </div>

                {activeItem.relatedTreatment && (
                  <button
                    type="button"
                    onClick={() => {
                      const treatment = activeItem.relatedTreatment!;
                      setLightboxIndex(null);
                      requestAnimationFrame(() => {
                        onSelectTreatment(treatment);
                      });
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                  >
                    {t.gallery.enquireCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-y border-hairline/75 bg-surface/55 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-accent">
              {t.gallery.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
              {t.gallery.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{t.gallery.subtitle}</p>
          </div>
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono-data text-[11px] text-muted sm:px-3.5 sm:text-xs">
            <Camera className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{t.gallery.realPhotosNote}</span>
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.gallery.eyebrow}
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-ink bg-ink text-white'
                    : 'border-hairline bg-surface text-body hover:border-accent hover:text-accent'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-data text-xs ${
                    isActive ? 'text-white/75' : 'text-muted'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Portrait Gallery Row (4:5) */}
        {portraitItems.length > 0 && (
          <div
            className={`mt-8 grid gap-5 ${
              portraitItems.length >= 4
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : portraitItems.length === 2
                  ? 'max-w-3xl grid-cols-1 sm:grid-cols-2'
                  : 'max-w-sm grid-cols-1'
            }`}
          >
            {portraitItems.map((item) => renderCard(item, false))}
          </div>
        )}

        {/* Wide Session Gallery Row (1024x410) */}
        {wideItems.length > 0 && (
          <div
            className={`grid gap-5 ${portraitItems.length > 0 ? 'mt-5' : 'mt-8'} ${
              wideItems.length >= 2 ? 'grid-cols-1 md:grid-cols-2' : 'max-w-4xl grid-cols-1'
            }`}
          >
            {wideItems.map((item) => renderCard(item, true))}
          </div>
        )}
      </div>

      {lightboxModal}
    </section>
  );
}
