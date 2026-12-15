import {ArrowUpRight} from "lucide-react";
import {BRAND, FIELD_NOTES, waLink} from "@/data";

export function FieldNotesIndexPage() {
  return (
    <div className="min-h-screen bg-snow text-ink">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header className="border-b border-line">
        <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <a href="/" className="inline-flex min-h-[44px] items-center gap-2.5" aria-label={`${BRAND.name} home`}>
            <img src="/brand/emblem.webp" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="display-sm text-xl">{BRAND.name}</span>
          </a>
          <div className="flex flex-wrap items-center gap-6">
            <a href="/#programs" className="link inline-flex min-h-[44px] items-center">Programs</a>
            <a href="/gallery/" className="link inline-flex min-h-[44px] items-center">Gallery</a>
            <a href="/verify/" className="link inline-flex min-h-[44px] items-center">Verify</a>
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-16 outline-none sm:px-6 lg:py-24">
        <p className="label text-ink-3">Field notes · {FIELD_NOTES.length} articles</p>
        <h1 className="display-md mt-5 max-w-3xl text-[2.5rem] sm:text-[3.6rem]">
          Practical notes on AI in Nepali organisations.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Short, honest writing on what actually changes team output: prompts, rollout habits, research workflows, and where automation earns its keep.
        </p>

        <ul className="mt-12 border-t-2 border-ink">
          {FIELD_NOTES.map((note) => (
            <li key={note.id} id={note.id} className="border-b border-line">
              <a
                href={`/field-notes/${note.slug}.html`}
                className="group grid min-h-[44px] grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <span className="label sm:col-span-2 sm:pt-1.5">{note.date}</span>
                <span className="sm:col-span-9">
                  <span className="display-sm block text-[1.3rem] leading-[1.3] text-ink transition-colors group-hover:text-crimson sm:text-[1.5rem]">
                    {note.title}
                  </span>
                  <span className="mt-2 block text-[0.98rem] leading-[1.6] text-ink-2">
                    {note.excerpt}
                  </span>
                  {note.keywords.length > 0 && (
                    <span className="mt-3 flex flex-wrap gap-2">
                      {note.keywords.slice(0, 3).map((kw) => (
                        <span
                          key={kw}
                          className="rounded-[3px] border border-line bg-mist px-2.5 py-0.5 text-[0.78rem] text-ink-2"
                        >
                          {kw}
                        </span>
                      ))}
                    </span>
                  )}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-6 w-6 justify-self-end text-ink-3 transition-colors group-hover:text-crimson sm:col-span-1 sm:block"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-[4px] border border-line bg-mist p-7 sm:p-10">
          <h2 className="display-md text-[1.8rem] text-ink sm:text-[2.2rem]">
            Planning AI training or a workflow pilot for your team?
          </h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-[1.65] text-ink-2">
            Share your team size, sector and one recurring task on WhatsApp, or explore our training programs.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              className="btn btn-primary min-h-[44px]"
              href={waLink("Hello NATDS! I'd like to discuss AI training or a workflow pilot for my team.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>
            <a className="btn btn-outline min-h-[44px]" href="/#programs">
              Explore training programs
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-line px-4 py-8 text-center text-ink-2">
        <a href="/" className="link inline-flex min-h-[44px] items-center text-ink">{BRAND.fullName}</a>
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

