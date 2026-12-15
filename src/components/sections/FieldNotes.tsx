import {ArrowRight, ArrowUpRight} from "lucide-react";
import {FIELD_NOTES} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_FIELD_NOTES, NE_UI} from "@/locales/ne";

export function FieldNotes() {
  const {lang} = useLanguage();
  const latestNotes = FIELD_NOTES.slice(0, 4);

  return (
    <section id="notes" className="border-t border-line bg-snow py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-md text-[2.1rem] text-ink sm:text-[2.9rem] lg:col-span-6 lg:text-[3.4rem]">
            {pick(lang, NE_UI.notesTitle, "Field notes.")}
          </h2>
          <p className="measure self-end text-[1.05rem] leading-[1.7] text-ink-2 lg:col-span-5 lg:col-start-8">
            {pick(
              lang,
              NE_UI.notesSub,
              "Short, practical writing on AI in Nepali organisations: what works, what doesn’t, and where to start."
            )}
          </p>
        </div>

        <ul className="mt-10 border-t-2 border-ink">
          {latestNotes.map((note) => {
            const ne = NE_FIELD_NOTES[note.id];
            const date = pick(lang, ne?.date ?? note.date, note.date);
            const title = pick(lang, ne?.title ?? note.title, note.title);
            const excerpt = pick(lang, ne?.excerpt ?? note.excerpt, note.excerpt);
            return (
              <li key={note.id} id={note.id} className="border-b border-line">
                <a
                  href={`/field-notes/${note.slug}.html`}
                  className="group grid min-h-[48px] grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="label sm:col-span-2 sm:pt-1.5">{date}</span>
                  <span className="sm:col-span-9">
                    <span className="display-sm block text-[1.2rem] leading-[1.32] text-ink transition-colors group-hover:text-crimson sm:text-[1.38rem]">
                      {title}
                    </span>
                    <span className="mt-2 block max-w-[44rem] text-[0.94rem] leading-[1.6] text-ink-2">
                      {excerpt}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden h-6 w-6 justify-self-end text-ink-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson sm:col-span-1 sm:block"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-4">
          <a href="/field-notes/" className="btn btn-outline min-h-[46px]">
            {pick(lang, `${NE_UI.notesAll} (${FIELD_NOTES.length})`, `All field notes (${FIELD_NOTES.length})`)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
