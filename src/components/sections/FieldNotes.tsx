import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FIELD_NOTES } from "@/data";

export function FieldNotes() {
  const latestNotes = FIELD_NOTES.slice(0, 4);

  return (
    <section id="notes" className="border-t border-line bg-snow py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-md text-[2.2rem] text-ink sm:text-[3rem] lg:col-span-6 lg:text-[3.6rem]">
            Field notes.
          </h2>
          <p className="measure self-end text-[1.05rem] text-ink-2 lg:col-span-5 lg:col-start-8">
            Short, practical writing on AI in Nepali organisations: what works,
            what doesn&apos;t, and where to start.
          </p>
        </div>

        <ul className="mt-10 border-t-2 border-ink">
          {latestNotes.map((note) => (
            <li key={note.id} id={note.id} className="border-b border-line">
              <a
                href={`/field-notes/${note.slug}.html`}
                className="group grid min-h-[44px] grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <span className="label sm:col-span-2 sm:pt-1.5">{note.date}</span>
                <span className="sm:col-span-9">
                  <span className="display-sm block text-[1.2rem] leading-[1.3] text-ink transition-colors group-hover:text-crimson sm:text-[1.4rem]">
                    {note.title}
                  </span>
                  <span className="mt-2 block max-w-[44rem] text-[0.92rem] leading-[1.55] text-ink-2">
                    {note.excerpt}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden h-6 w-6 justify-self-end text-ink-3 transition-colors group-hover:text-crimson sm:col-span-1 sm:block"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-4">
          <a
            href="/field-notes/"
            className="btn btn-outline min-h-[44px]"
          >
            All field notes ({FIELD_NOTES.length})
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
