import {ChevronLeft, ChevronRight, Maximize2, X} from "lucide-react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {useEffect, useRef, useState} from "react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {Filmstrip} from "@/components/sections/Filmstrip";
import {Bi, StaticFooter, StaticHeader} from "@/components/ui/StaticBilingual";
import {BRAND, EVENTS, waLink} from "@/data";
import {NE_EVENTS} from "@/locales/ne";
import type {EventItem} from "@/types";

interface GalleryPhoto {
  id: string;
  eventId: string;
  src: string;
  alt: string;
  eventTitle: string;
  sector: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = EVENTS.flatMap((event) => [
  ...event.imagePaths.map((src, index) => ({
    id: `${event.id}-image-${index}`,
    eventId: event.id,
    src,
    alt: `${event.title}, training photograph ${index + 1}`,
    eventTitle: event.title,
    sector: event.sector,
  })),
  ...(event.certificatePaths ?? []).map((src, index) => ({
    id: `${event.id}-certificate-${index}`,
    eventId: event.id,
    src,
    alt: `${event.title}, certificate handover ${index + 1}`,
    eventTitle: event.title,
    sector: event.sector,
  })),
]);

const EVENT_TONES: Record<string, {band: string}> = {
  "ime-group": {band: "bg-surface"},
  "prakriti-resource-center": {band: "bg-mist"},
  "nist-higher-education": {band: "bg-surface"},
};

function PhotoButton({
  eventId,
  src,
  alt,
  className,
  onPreview,
}: {
  eventId: string;
  src: string;
  alt: string;
  className: string;
  onPreview: (eventId: string, src: string) => void;
}) {
  return (
    <button
      type="button"
      data-gallery-preview=""
      data-src={src}
      data-alt={alt}
      data-event={eventId}
      onClick={() => onPreview(eventId, src)}
      aria-label={`Open larger photo: ${alt}`}
      className={`gallery-photo group relative block overflow-hidden rounded-[10px] text-left transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] focus-visible:outline-offset-4 ${className}`}
    >
      <MediaSlot
        src={src}
        alt={alt}
        placeholderLabel={`${eventId}/…`}
        className="h-full w-full object-cover transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none"
      />
      <span aria-hidden="true" className="gallery-photo-cue absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-[8px] bg-night/85 text-snow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}

function PhotoViewer({
  index,
  onChange,
  onClose,
}: {
  index: number;
  onChange: (next: number) => void;
  onClose: () => void;
}) {
  const photo = GALLERY_PHOTOS[index];
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const indexRef = useRef(index);
  const changeRef = useRef(onChange);
  const closeHandlerRef = useRef(onClose);
  const reduceMotion = useReducedMotion();
  indexRef.current = index;
  changeRef.current = onChange;
  closeHandlerRef.current = onClose;

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeHandlerRef.current();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        changeRef.current((indexRef.current + 1) % GALLERY_PHOTOS.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeRef.current((indexRef.current - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
      } else if (event.key === "Tab" && dialogRef.current) {
        const buttons = [...dialogRef.current.querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
        const first = buttons[0];
        const last = buttons.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-night/95 p-3 text-snow backdrop-blur-sm sm:p-6"
      initial={reduceMotion ? false : {opacity: 0}}
      animate={{opacity: 1}}
      exit={reduceMotion ? undefined : {opacity: 0}}
      transition={{duration: 0.18, ease: [0.23, 1, 0.32, 1]}}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${photo.eventTitle} photo viewer`}
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[12px] bg-night-2 shadow-2xl lg:flex-row"
        initial={reduceMotion ? false : {y: 10, scale: 0.97}}
        animate={{y: 0, scale: 1}}
        exit={reduceMotion ? undefined : {y: 6, scale: 0.985}}
        transition={{duration: 0.2, ease: [0.23, 1, 0.32, 1]}}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex min-h-[36vh] flex-1 items-center justify-center bg-[#061216] p-3 sm:p-6">
          <img src={photo.src} alt={photo.alt} className="max-h-[55vh] max-w-full object-contain sm:max-h-[72vh]" />
          <button
            type="button"
            onClick={() => onChange((index - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night/85 text-snow transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-crimson active:scale-[0.94]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onChange((index + 1) % GALLERY_PHOTOS.length)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night/85 text-snow transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-crimson active:scale-[0.94]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <aside className="flex shrink-0 flex-col justify-between gap-6 p-5 sm:p-7 lg:w-64">
          <div>
            <div className="flex items-start justify-between gap-5">
              <p className="text-[0.82rem] font-semibold text-glacier">{photo.sector}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] text-snow transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-night hover:text-glacier active:scale-[0.94]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <h2 className="display-sm mt-3 text-[1.4rem]">{photo.eventTitle}</h2>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-glacier">{photo.alt}</p>
          </div>
          <p className="num text-[0.85rem] text-glacier" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(GALLERY_PHOTOS.length).padStart(2, "0")}
          </p>
        </aside>
      </motion.div>
    </motion.div>
  );
}

function Certificates({event, onPreview}: {event: EventItem; onPreview: (eventId: string, src: string) => void}) {
  const certs = event.certificatePaths;
  if (!certs || certs.length === 0) return null;
  const previewCount = Math.min(4, certs.length);
  const preview = certs.slice(0, previewCount);
  const rest = certs.slice(previewCount);

  const tile = (src: string, i: number) => (
    <PhotoButton
      key={src}
      eventId={event.id}
      src={src}
      alt={`${event.title}, certificate handover ${i + 1}`}
      onPreview={onPreview}
      className="aspect-[3/4] w-full"
    />
  );

  return (
    <div className="mt-12">
      <p className="text-[0.84rem] font-semibold text-ink-3">
        <Bi ne={`प्रमाणपत्र वितरण · ${certs.length}`} en={`Certificate handover · ${certs.length}`} />
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {preview.map((src, i) => tile(src, i))}
      </div>

      {rest.length > 0 && (
        <details className="group mt-4">
          <summary className="label inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-ink-2 marker:content-none">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line bg-surface text-ink-2 transition-[color,border-color,transform] duration-200 group-open:rotate-45 group-open:border-ink group-open:text-ink">
              +
            </span>
            <Bi ne={`सबै ${certs.length} प्रमाणपत्र तस्बिर हेर्नुहोस्`} en={`Show all ${certs.length} certificate photos`} />
          </summary>
          <div className="cert-extra mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {rest.map((src, i) => tile(src, previewCount + i))}
          </div>
        </details>
      )}
    </div>
  );
}

function Feedback({event}: {event: EventItem}) {
  if (!event.feedback || event.feedback.length === 0) return null;

  return (
    <div className="mt-12">
      <p className="text-[0.84rem] font-semibold text-ink-3">
        <Bi ne="सहभागीका विचार" en="In their words" />
      </p>
      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {event.feedback.map((item) => {
          const isLandscape = item.aspect === "landscape";
          return (
            <figure key={item.src} className="flex flex-col rounded-[12px] border border-line bg-surface p-4">
              <div className="flex items-center justify-center rounded-[8px] bg-night">
                <video
                  className={
                    isLandscape
                      ? "photo-filter aspect-video w-full rounded-[8px] bg-night object-cover"
                      : "photo-filter aspect-[9/16] w-full max-w-[15rem] rounded-[8px] bg-night object-cover object-top"
                  }
                  src={item.src}
                  poster={item.poster}
                  controls
                  preload="none"
                  playsInline
                  aria-label={`Feedback from ${item.name}`}
                />
              </div>
              <figcaption className="mt-3">
                <p className="text-[0.82rem] font-semibold text-teal">
                  {[item.role, item.duration].filter(Boolean).join(" · ") || event.sector}
                </p>
                <p className="display-sm mt-1 text-[1.05rem] text-ink">{item.name}</p>
                {item.summary && (
                  <p className="mt-1.5 text-[0.9rem] leading-[1.6] text-ink-2">{item.summary}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function Album({event, index, onPreview}: {
  event: EventItem;
  index: number;
  onPreview: (eventId: string, src: string) => void;
}) {
  const [lead, ...rest] = event.imagePaths;
  const sidePhotos = rest.slice(0, 2);
  const extraPhotos = rest.slice(2);
  const flip = index % 2 === 1;
  const tone = EVENT_TONES[event.id] ?? {band: "bg-mist"};
  const neEv = NE_EVENTS[event.id];

  return (
    <section id={event.id} className={`scroll-mt-24 border-y border-line px-4 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16 ${tone.band}`}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-4 ${flip ? "lg:order-2 lg:col-start-9" : ""}`}>
          <div className="flex items-center gap-3">
            {event.logo && (
              <img
                src={event.logo}
                alt={`${event.title} logo`}
                loading="lazy"
                decoding="async"
                className={
                  event.logoDark
                    ? "h-10 w-auto rounded-[6px] bg-night p-1"
                    : "h-10 w-auto"
                }
              />
            )}
            <p className="text-[0.82rem] font-semibold text-teal">
              <Bi ne={neEv?.sector ?? event.sector} en={event.sector} />
              {event.date ? ` · ${event.date}` : ""}
            </p>
          </div>
          <h2 className="display-md mt-2.5 text-[1.95rem] text-ink sm:text-[2.4rem]">
            <Bi ne={neEv?.title ?? event.title} en={event.title} />
          </h2>
          <p className="mt-1 text-[0.95rem] text-ink-3">
            <Bi ne={neEv?.location ?? event.location} en={event.location} />
          </p>
          <p className="mt-5 text-[1rem] leading-[1.7] text-ink-2">
            <Bi ne={neEv?.note ?? event.note} en={event.note} />
          </p>

          {event.participants && event.participants.length > 0 && (
            <details className="mt-6 border-t border-line pt-4">
              <summary className="label inline-flex min-h-[44px] cursor-pointer list-none items-center text-ink-2 marker:content-none">
                <Bi ne={`सहभागीहरू · ${event.participants.length}`} en={`Participants · ${event.participants.length}`} />
              </summary>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[0.92rem] leading-snug text-ink-2 sm:grid-cols-2">
                {event.participants.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </details>
          )}
        </div>

        <div className={`lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
          {lead ? (
            <>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
                <PhotoButton
                  eventId={event.id}
                  src={lead}
                  alt={`${event.title}, training photograph 1`}
                  onPreview={onPreview}
                  className="aspect-[4/3] w-full"
                />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                  {sidePhotos.map((src, i) => (
                    <PhotoButton
                      key={src}
                      eventId={event.id}
                      src={src}
                      alt={`${event.title}, training photograph ${i + 2}`}
                      onPreview={onPreview}
                      className="aspect-[4/3] w-full md:aspect-[16/9]"
                    />
                  ))}
                </div>
              </div>
              {extraPhotos.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {extraPhotos.map((src, i) => (
                    <PhotoButton
                      key={src}
                      eventId={event.id}
                      src={src}
                      alt={`${event.title}, training photograph ${i + 4}`}
                      onPreview={onPreview}
                      className="aspect-[4/3] w-full"
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <figure className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-[10px] border border-line bg-mist p-6 text-center">
              <span className="label text-ink-3">Photos are being added</span>
            </figure>
          )}

          {event.videoPaths && event.videoPaths.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {event.videoPaths.map((src, i) => (
                <video
                  key={src}
                  className="photo-filter aspect-video w-full rounded-[10px] bg-night object-cover"
                  src={src}
                  controls
                  preload="none"
                  playsInline
                  aria-label={`${event.title}, clip ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Certificates event={event} onPreview={onPreview} />
      <Feedback event={event} />
    </section>
  );
}

export function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const openPhoto = (eventId: string, src: string) => {
    const index = GALLERY_PHOTOS.findIndex((photo) => photo.eventId === eventId && photo.src === src);
    if (index >= 0) setSelectedIndex(index);
  };
  const closePhoto = () => setSelectedIndex(null);
  const waHref = waLink("Hello NATDS! I'd like to discuss training for my organisation.");

  return (
    <div className="min-h-screen bg-snow text-ink">
      <a href="#album-list" className="skip-link">
        <Bi ne="तालिम एल्बममा जानुहोस्" en="Skip to training albums" />
      </a>
      <StaticHeader
        links={[
          {href: "/#work", ne: "हालका कार्य", en: "Recent work"},
          {href: "/field-notes/", ne: "फिल्ड नोट्स", en: "Field notes"},
          {href: "/verify/", ne: "जाँच", en: "Verify"},
        ]}
      />

      <section className="bg-night text-snow">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-line-dark bg-night-2 px-3 py-1 text-[0.8rem] font-semibold text-glacier">
                <Bi ne="तालिम ग्यालेरी" en="Gallery" />
              </span>
              <h1 className="display-md mt-4 max-w-3xl text-[2.45rem] text-snow sm:text-[3.6rem]">
                <Bi ne="तालिम कोठाभित्रका वास्तविक झलक।" en="Training, seen from inside." />
              </h1>
            </div>
            <p className="max-w-xl text-[1rem] leading-[1.7] text-glacier lg:col-span-5">
              <Bi
                ne="वास्तविक सत्र, प्रयोगात्मक अभ्यास र कोठाभित्रका सहभागीहरू। सहभागीको इमेल कहिल्यै सार्वजनिक गरिँदैन।"
                en="Real sessions, hands-on work and the people in the room. Browse the photo roll, then step into each engagement. Participant emails are never published."
              />
            </p>
          </div>

          <Filmstrip onPreview={openPhoto} forcePaused={selectedIndex !== null} />

          <nav aria-label="Training albums" className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t border-line-dark pt-4">
            {EVENTS.map((event) => (
              <a
                key={event.id}
                href={`#${event.id}`}
                className="inline-flex min-h-[44px] items-center border-b border-transparent text-[0.9rem] font-semibold text-snow transition-colors hover:border-crimson hover:text-glacier focus-visible:text-glacier"
              >
                {event.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <main id="album-list" tabIndex={-1} className="mx-auto max-w-7xl space-y-10 px-4 py-10 outline-none sm:px-6 lg:space-y-14 lg:px-8 lg:py-16">
        {EVENTS.map((event, index) => (
          <Album key={event.id} event={event} index={index} onPreview={openPhoto} />
        ))}

        <div className="rounded-[16px] border border-line bg-mist px-6 py-10 sm:px-9 lg:py-14">
          <h2 className="display-md max-w-xl text-[1.95rem] text-ink sm:text-[2.5rem]">
            <Bi ne="आफ्नो टिमलाई पनि तालिम कोठामा ल्याउनुहोस्।" en="Bring your team into the room." />
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-[1.7] text-ink-2">
            <Bi
              ne="तपाईंको workflow, टिम र समयसीमा बताउनुहोस्—हामी तपाईंकै कामअनुसार सत्र तयार गर्छौँ।"
              en="Tell us the workflow, the team and the deadline. We shape the sessions around your own work."
            />
          </p>
          <a
            className="btn btn-primary mt-7 min-h-[46px]"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Bi ne="WhatsApp मा तालिमबारे कुरा गर्नुहोस्" en="Discuss training on WhatsApp" />
          </a>
        </div>
      </main>

      <StaticFooter waHref={waHref} waDisplay={BRAND.whatsappDisplay} />
      <AnimatePresence>
        {selectedIndex !== null && (
          <PhotoViewer
            key="gallery-photo-viewer"
            index={selectedIndex}
            onChange={setSelectedIndex}
            onClose={closePhoto}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
