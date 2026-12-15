import {APPROACH} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_APPROACH, NE_UI} from "@/locales/ne";

export function Approach() {
  const {lang} = useLanguage();

  return (
    <section className="border-t border-line bg-snow py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="display-md max-w-3xl text-[2rem] text-ink sm:text-[2.6rem]">
          {pick(lang, NE_UI.approachTitle, "How a project runs.")}
        </h2>

        <ol className="relative mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[1.35rem] hidden h-[2px] bg-line lg:block" />
          {APPROACH.map((step, i) => {
            const ne = NE_APPROACH[step.id];
            const duration = pick(lang, ne?.duration ?? step.duration, step.duration);
            const title = pick(lang, ne?.title ?? step.title, step.title);
            const description = pick(lang, ne?.description ?? step.description, step.description);
            return (
              <li key={step.id} className="relative">
                <span className="num relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-[0.95rem] text-snow ring-8 ring-snow">
                  {lang === "ne" ? `०${i + 1}` : `0${i + 1}`}
                </span>
                <p className="mt-5 text-[0.82rem] font-semibold text-teal">{duration}</p>
                <h3 className="display-sm mt-1 text-[1.28rem] text-ink">{title}</h3>
                <p className="mt-2 text-[0.96rem] leading-[1.68] text-ink-2">{description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
