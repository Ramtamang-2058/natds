import {MediaSlot} from "@/components/media/MediaSlot";
import {Filmstrip} from "@/components/sections/Filmstrip";
import {BRAND, EVENTS, waLink} from "@/data";
import type {EventItem} from "@/types";

function Certificates({event}: {event: EventItem}) {
  const certs = event.certificatePaths;
  if (!certs || certs.length === 0) return null;
  const previewCount = Math.min(4, certs.length);
  const preview = certs.slice(0, previewCount);
  const rest = certs.slice(previewCount);

  const tile = (src: string, i: number) => (
    <MediaSlot
      key={src}
      src={src}
      alt={`${event.title}, certificate handover ${i + 1}`}
      placeholderLabel={`${event.id}/certificates/…`}
      className="photo-filter aspect-[3/4] w-full rounded-[4px]"
    />
  );

  return (
    <div className="mt-12">
      <p className="label text-ink-3">Certificate handover · {certs.length}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {preview.map((src, i) => tile(src, i))}
      </div>

      {rest.length > 0 && (
        <details className="group mt-3">
          <summary className="label inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-ink-2 marker:content-none">
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-line text-ink-2 transition-[color,border-color,transform] duration-300 group-open:rotate-90 group-open:border-ink group-open:text-ink">
              +
            </span>
            Show all {certs.length} certificate photos
          </summary>
          <div className="cert-extra mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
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
      <p className="label text-ink-3">In their words</p>
      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {event.feedback.map((item) => {
          const isLandscape = item.aspect === "landscape";
          return (
            <figure key={item.src} className="flex flex-col rounded-[4px] border border-line bg-surface p-4">
              <div className="flex items-center justify-center rounded-[3px] bg-night">
                <video
                  className={
                    isLandscape
                      ? "photo-filter aspect-video w-full rounded-[3px] bg-night object-cover"
                      : "photo-filter aspect-[9/16] w-full max-w-[15rem] rounded-[3px] bg-night object-cover object-top"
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
                <p className="label text-crimson">
                  {[item.role, item.duration].filter(Boolean).join(" · ") || event.sector}
                </p>
                <p className="display-sm mt-1 text-[1.05rem] text-ink">{item.name}</p>
                {item.summary && (
                  <p className="mt-1.5 text-[0.9rem] leading-[1.55] text-ink-2">{item.summary}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

function Album({event, index}: {event: EventItem; index: number}) {
  const [lead, ...rest] = event.imagePaths;
  const flip = index % 2 === 1;

  return (
    <section id={event.id} className="scroll-mt-24 border-t border-line pt-12 lg:pt-16">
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
                    ? "h-10 w-auto rounded-[3px] bg-night p-0.5"
                    : "h-10 w-auto"
                }
              />
            )}
            <p className="label text-crimson">
              {event.sector}
              {event.date ? ` · ${event.date}` : ""}
            </p>
          </div>
          <h2 className="display-md mt-2 text-[2rem] text-ink sm:text-[2.5rem]">{event.title}</h2>
          <p className="mt-1 text-[0.95rem] text-ink-3">{event.location}</p>
          <p className="mt-5 text-[1.02rem] leading-[1.65] text-ink-2">{event.note}</p>

          {event.participants && event.participants.length > 0 && (
            <details className="mt-6 border-t border-line pt-4">
              <summary className="label inline-flex min-h-[44px] cursor-pointer list-none items-center text-ink-2 marker:content-none">
                Participants · {event.participants.length}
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
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <MediaSlot
                src={lead}
                alt={`${event.title}, training photograph 1`}
                placeholderLabel={`${event.id}/…`}
                className="photo-filter col-span-3 aspect-[16/9] w-full rounded-[4px]"
              />
              {rest.map((src, i) => (
                <MediaSlot
                  key={src}
                  src={src}
                  alt={`${event.title}, training photograph ${i + 2}`}
                  placeholderLabel={`${event.id}/…`}
                  className="photo-filter aspect-square w-full rounded-[4px]"
                />
              ))}
            </div>
          ) : (
            <figure className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-[4px] border border-line bg-mist p-6 text-center">
              <span className="label text-ink-3">Photos are being added</span>
              <span className="mt-2 max-w-xs text-[0.9rem] leading-relaxed text-ink-3">
                Feedback photos and clips from this training will appear here soon.
              </span>
            </figure>
          )}

          {event.videoPaths && event.videoPaths.length > 0 && (
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {event.videoPaths.map((src, i) => (
                <video
                  key={src}
                  className="photo-filter aspect-video w-full rounded-[4px] bg-night object-cover"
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

      <Certificates event={event} />
      <Feedback event={event} />
    </section>
  );
}

export function GalleryPage() {
  return (
    <div className="min-h-screen bg-snow text-ink">
      <header className="border-b border-line">
        <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex min-h-[44px] items-center gap-2.5" aria-label={`${BRAND.name} home`}>
            <img src="/brand/emblem.webp" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="display-sm text-xl">{BRAND.name}</span>
          </a>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/#work" className="link inline-flex min-h-[44px] items-center">Recent work</a>
            <a href="/field-notes/" className="link inline-flex min-h-[44px] items-center">Field notes</a>
            <a href="/verify/" className="link inline-flex min-h-[44px] items-center">Verify</a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="label text-ink-3">Gallery</p>
        <h1 className="display-md mt-5 max-w-3xl text-[2.6rem] sm:text-[3.8rem]">Frames from the room.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Every engagement gets its own album: the sessions, the hands-on work and the people in the room.
          Organisations and training programmes are listed by name — participant emails are never published.
        </p>

        <Filmstrip />

        <nav aria-label="Albums" className="mt-10 flex flex-wrap gap-2">
          {EVENTS.map((event) => (
            <a
              key={event.id}
              href={`#${event.id}`}
              className="inline-flex min-h-[44px] items-center rounded-[3px] border border-line px-4 py-2 text-[0.88rem] text-ink-2 transition-colors hover:border-ink hover:text-ink"
            >
              {event.title}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {EVENTS.map((event, index) => <Album key={event.id} event={event} index={index} />)}
        </div>

        <div className="mt-20 border-t border-line pt-12 lg:mt-28">
          <h2 className="display-md max-w-xl text-[2rem] sm:text-[2.6rem]">Bring your team into the room.</h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-2">
            Tell us the workflow, the team and the deadline. We shape the sessions around your own work.
          </p>
          <a
            className="btn btn-primary mt-7 min-h-[44px]"
            href={waLink("Hello NATDS! I'd like to discuss training for my organisation.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss training on WhatsApp
          </a>
        </div>
      </main>

      <footer className="border-t border-line px-4 py-8 text-center text-ink-2">
        <a href="/">{BRAND.fullName}</a>
        <p className="mt-2">{BRAND.location}</p>
        <a
          className="link mt-2 inline-flex min-h-[44px] items-center"
          href={waLink("Hello NATDS! I'd like to discuss training for my organisation.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          {BRAND.whatsappDisplay}
        </a>
      </footer>
    </div>
  );
}
