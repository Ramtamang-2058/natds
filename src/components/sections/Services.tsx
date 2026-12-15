import {SERVICES} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_SERVICES, NE_UI} from "@/locales/ne";

export function Services() {
  const {lang} = useLanguage();

  return (
    <section id="services" className="bg-snow py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-md text-[2.1rem] text-ink sm:text-[2.9rem] lg:col-span-6 lg:text-[3.4rem]">
            {pick(lang, NE_UI.servicesTitle, "Four ways we work with you.")}
          </h2>
          <p className="measure self-end text-[1.05rem] leading-[1.7] text-ink-2 lg:col-span-5 lg:col-start-8">
            {pick(
              lang,
              NE_UI.servicesSub,
              "Most clients start with training or a single automation pilot, then add the rest once the first results are in."
            )}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 border-t-2 border-ink md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const ne = NE_SERVICES[s.id];
            const title = pick(lang, ne?.title ?? s.title, s.title);
            const description = pick(lang, ne?.description ?? s.description, s.description);
            const deliverables = pick(lang, ne?.deliverables ?? s.deliverables, s.deliverables);
            return (
              <article
                key={s.id}
                className={`flex flex-col border-line py-7 md:px-6 ${
                  i > 0 ? "border-t md:border-t-0" : ""
                } ${i % 2 === 1 ? "md:border-l" : ""} ${i >= 2 ? "md:border-t lg:border-t-0" : ""} ${
                  i === 0 ? "md:pl-0" : ""
                } ${i === 2 ? "md:pl-0 lg:border-l lg:pl-6" : ""}`}
              >
                <span className="num text-[0.78rem] text-teal">{pick(lang, `०${i + 1}`, `0${i + 1}`)}</span>
                <h3 className="display-sm mt-2 text-[1.35rem] text-ink">{title}</h3>
                <p className="mt-3 flex-1 text-[0.96rem] leading-[1.68] text-ink-2">{description}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-4">
                  {deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-[0.9rem] text-ink">
                      <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.95rem]">
          <a href="/services/software-and-app-development.html" className="link inline-flex min-h-[44px] items-center text-ink">
            {pick(lang, NE_UI.servicesLink1, "Software & mobile app development")}
          </a>
          <a href="#contact" className="link inline-flex min-h-[44px] items-center text-ink-2">
            {pick(lang, NE_UI.servicesLink2, "Scope a pilot or workshop")}
          </a>
        </div>
      </div>
    </section>
  );
}
