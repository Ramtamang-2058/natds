import {MediaSlot} from "@/components/media/MediaSlot";
import {BRAND, EVENTS, waLink} from "@/data";
import type {EventItem} from "@/types";

function Album({event, index}: {event: EventItem; index: number}) {
  const [lead, ...rest] = event.imagePaths;
  const flip = index % 2 === 1;

  return (
    <section id={event.id} className="scroll-mt-24 border-t border-line pt-12 lg:pt-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-4 ${flip ? "lg:order-2 lg:col-start-9" : ""}`}>
          <p className="label text-crimson">
            {event.sector}
            {event.date ? ` · ${event.date}` : ""}
          </p>
          <h2 className="display-md mt-2 text-[2rem] text-ink sm:text-[2.5rem]">{event.title}</h2>
          <p className="mt-1 text-[0.95rem] text-ink-3">{event.location}</p>
          <p className="mt-5 text-[1.02rem] leading-[1.65] text-ink-2">{event.note}</p>

          {event.participants && event.participants.length > 0 && (
            <details className="mt-6 border-t border-line pt-4">
              <summary className="label cursor-pointer list-none text-ink-2 marker:content-none">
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
                className="col-span-3 aspect-[16/9] w-full rounded-[4px]"
              />
              {rest.map((src, i) => (
                <MediaSlot
                  key={src}
                  src={src}
                  alt={`${event.title}, training photograph ${i + 2}`}
                  placeholderLabel={`${event.id}/…`}
                  className="aspect-square w-full rounded-[4px]"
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
                  className="aspect-video w-full rounded-[4px] bg-night object-cover"
                  src={src}
                  controls
                  preload="metadata"
                  aria-label={`${event.title}, clip ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function GalleryPage() {
  return (
    <div className="min-h-screen bg-snow text-ink">
      <header className="border-b border-line">
        <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <a href="/" className="display-sm text-xl">{BRAND.name}</a>
          <a href="/#work" className="link">Recent work</a>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="label text-ink-3">Gallery</p>
        <h1 className="display-md mt-5 max-w-3xl text-[2.6rem] sm:text-[3.8rem]">Frames from the room.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Every engagement gets its own album: the sessions, the hands-on work and the people in the room.
          Organisations and training programmes are listed by name — participant emails are never published.
        </p>

        <nav aria-label="Albums" className="mt-10 flex flex-wrap gap-2">
          {EVENTS.map((event) => (
            <a
              key={event.id}
              href={`#${event.id}`}
              className="rounded-[3px] border border-line px-3 py-1.5 text-[0.85rem] text-ink-2 transition-colors hover:border-ink hover:text-ink"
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
          <a className="btn btn-primary mt-7" href={waLink("Hello NATDS! I'd like to discuss training for my organisation.")}>
            Discuss training on WhatsApp
          </a>
        </div>
      </main>

      <footer className="border-t border-line px-4 py-8 text-center text-ink-2">
        <a href="/">{BRAND.fullName}</a>
        <p className="mt-2">{BRAND.location}</p>
        <a className="link mt-2 inline-block" href={waLink("Hello NATDS! I'd like to discuss training for my organisation.")}>
          {BRAND.whatsappDisplay}
        </a>
      </footer>
    </div>
  );
}
