import {ArrowRight} from "lucide-react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {CAMPAIGN_VIDEOS, EVENTS, TRAINING_COPY, TRAINING_PAGES, TRAINING_PROGRAMS, waLink} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_PROGRAMS, NE_TRAINING_COPY, NE_TRAINING_PAGES, NE_UI} from "@/locales/ne";

export function Programs() {
  const {lang} = useLanguage();
  const managersClip = CAMPAIGN_VIDEOS.find((v) => v.id === "camp-managers-intro");
  const nistEvent = EVENTS.find((e) => e.id === "nist-higher-education");
  const researcherClip =
    nistEvent?.feedback?.find((f) => f.src.includes("dr-deelip-raj-pandey")) ?? nistEvent?.feedback?.[0];

  return (
    <section id="programs" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-md text-[2.1rem] text-ink sm:text-[2.9rem] lg:col-span-7 lg:text-[3.4rem]">
            {pick(lang, NE_TRAINING_COPY.heading, TRAINING_COPY.heading)}
          </h2>
          <p className="measure self-end text-[1.05rem] leading-[1.7] text-ink-2 lg:col-span-5">
            {pick(lang, NE_UI.programsIntro, TRAINING_COPY.introduction)}
          </p>
        </div>

        <nav aria-label={pick(lang, NE_TRAINING_COPY.directoryHeading, TRAINING_COPY.directoryHeading)} className="mt-10 border-y border-line py-6">
          <h3 className="display-sm text-[1.05rem] text-ink">
            {pick(lang, NE_TRAINING_COPY.directoryHeading, TRAINING_COPY.directoryHeading)}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {TRAINING_PAGES.map((page) => {
              const title = pick(lang, NE_TRAINING_PAGES[page.slug]?.title ?? page.title, page.title);
              return (
                <li key={page.slug}>
                  <a
                    className="inline-flex min-h-[42px] items-center rounded-full border border-line bg-surface px-4 py-1.5 text-[0.9rem] font-semibold text-ink transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-ink hover:text-crimson active:scale-[0.97]"
                    href={`/training/${page.slug}/`}
                  >
                    {title}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TRAINING_PROGRAMS.map((p) => {
            const ne = NE_PROGRAMS[p.id];
            const title = pick(lang, ne?.title ?? p.title, p.title);
            const description = pick(lang, ne?.description ?? p.description, p.description);
            const target = pick(lang, ne?.target ?? p.target, p.target);
            const duration = pick(lang, ne?.duration ?? p.duration, p.duration);
            const format = pick(lang, ne?.format ?? p.format, p.format);
            const intakeNote = pick(lang, ne?.intakeNote ?? p.intakeNote, p.intakeNote);
            const syllabus = pick(lang, ne?.syllabus ?? p.syllabus, p.syllabus);
            const waText = pick(lang, ne?.waText ?? p.waText, p.waText);

            const pairedClip =
              p.id === "prog-managers" && managersClip
                ? {
                    src: managersClip.src,
                    poster: managersClip.poster,
                    aspect: managersClip.aspect,
                    duration: managersClip.duration,
                    heading: pick(lang, NE_UI.programPreview, "Program preview"),
                    subtext: managersClip.title,
                  }
                : p.id === "prog-researchers" && researcherClip
                  ? {
                      src: researcherClip.src,
                      poster: researcherClip.poster,
                      aspect: researcherClip.aspect ?? ("portrait" as const),
                      duration: researcherClip.duration,
                      heading: `${researcherClip.name} · ${researcherClip.org ?? "NIST Higher Education"}`,
                      subtext: researcherClip.summary ?? researcherClip.role ?? "Faculty feedback",
                    }
                  : null;

            return (
              <article
                key={p.id}
                id={p.id}
                className="flex scroll-mt-24 flex-col rounded-[14px] border border-line bg-surface p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-teal-soft px-3 py-1 text-[0.78rem] font-semibold text-teal">
                      {duration}
                    </span>
                    {p.status && (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.78rem] font-semibold ${
                          p.status.kind === "live"
                            ? "bg-[#FBEAEC] text-crimson-deep"
                            : "border border-line bg-snow text-ink"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            p.status.kind === "live" ? "bg-crimson" : "bg-teal"
                          }`}
                          aria-hidden="true"
                        />
                        {pick(lang, p.status.ne, p.status.en)}
                      </span>
                    )}
                  </div>
                  {format && <p className="text-[0.84rem] font-medium text-ink-3">{format}</p>}
                </div>

                <h3 className="display-md mt-4 text-[1.7rem] text-ink sm:text-[2rem]">{title}</h3>
                <p className="mt-3 text-[1rem] leading-[1.68] text-ink-2">{description}</p>
                <p className="mt-2 text-[0.9rem] text-ink-3">
                  {lang === "ne" ? `${NE_UI.programTargetPrefix} ${target}` : `For ${target.toLowerCase()}`}
                </p>

                <ol className="mt-7 flex-1 border-t border-line">
                  {syllabus.map((item, i) => (
                    <li key={item} className="flex gap-4 border-b border-line py-3 text-[0.94rem] text-ink">
                      <span className="num w-6 shrink-0 text-[0.85rem] text-teal">
                        {lang === "ne" ? `०${i + 1}` : `0${i + 1}`}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>

                {pairedClip && (
                  <div className="mt-6 flex items-center gap-4 border-t border-line pt-5">
                    <div className="w-20 shrink-0 sm:w-24">
                      <MediaSlot
                        src={pairedClip.src}
                        poster={pairedClip.poster}
                        title={pairedClip.heading}
                        duration={pairedClip.duration}
                        aspect={pairedClip.aspect}
                        className={
                          pairedClip.aspect === "landscape"
                            ? "aspect-video w-full rounded-[8px]"
                            : "aspect-[9/16] w-full rounded-[8px]"
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[0.82rem] font-semibold text-ink-3">{pairedClip.heading}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.55] text-ink-2">{pairedClip.subtext}</p>
                    </div>
                  </div>
                )}

                {intakeNote && (
                  <p className="mt-5 text-[0.88rem] leading-[1.6] text-ink-3">{intakeNote}</p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={waLink(waText, p.waNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn min-h-[46px] ${p.featured ? "btn-primary" : "btn-outline"}`}
                  >
                    {p.status
                      ? pick(lang, `${p.status.joinNe} (WhatsApp)`, `${p.status.joinEn} on WhatsApp`)
                      : pick(lang, NE_UI.programAsk, "Ask about the next intake")}
                  </a>
                  {p.detailSlug && (
                    <a
                      href={p.detailSlug}
                      className="link inline-flex min-h-[44px] items-center gap-1.5 text-[0.95rem] font-semibold text-ink"
                    >
                      {pick(lang, NE_UI.programFullDetails, "Full details")}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 border-t border-line pt-6 text-[0.98rem] text-ink-2">
          {pick(lang, NE_UI.programVerifyPrompt, "Already trained with us?")}{" "}
          <a className="link inline-flex min-h-[44px] items-center font-semibold text-ink" href="/verify/">
            {pick(lang, NE_UI.programVerifyLink, "Verify a certificate")}
          </a>
        </p>
      </div>
    </section>
  );
}
