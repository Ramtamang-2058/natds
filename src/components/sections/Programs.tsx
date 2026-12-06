import {ArrowRight} from "lucide-react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {CAMPAIGN_VIDEOS, EVENTS, TRAINING_COPY, TRAINING_PAGES, TRAINING_PROGRAMS, waLink} from "@/data";

export function Programs() {
  const managersClip = CAMPAIGN_VIDEOS.find((v) => v.id === "camp-managers-intro");
  const nistEvent = EVENTS.find((e) => e.id === "nist-higher-education");
  const researcherClip =
    nistEvent?.feedback?.find((f) => f.src.includes("dr-deelip-raj-pandey")) ?? nistEvent?.feedback?.[0];

  return (
    <section id="programs" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="display-md text-[2.2rem] text-ink sm:text-[3rem] lg:col-span-7 lg:text-[3.6rem]">
            {TRAINING_COPY.heading}
          </h2>
          <p className="measure self-end text-[1.05rem] text-ink-2 lg:col-span-5">
            {TRAINING_COPY.introduction}
          </p>
        </div>

        <nav aria-label={TRAINING_COPY.directoryHeading} className="mt-10 border-y border-line py-6">
          <h3 className="display-sm text-lg">{TRAINING_COPY.directoryHeading}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {TRAINING_PAGES.map((page) => (
              <li key={page.slug}>
                <a className="link inline-flex min-h-[44px] items-center text-ink" href={`/training/${page.slug}/`}>
                  {page.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {TRAINING_PROGRAMS.map((p) => {
            const pairedClip =
              p.id === "prog-managers" && managersClip
                ? {
                    src: managersClip.src,
                    poster: managersClip.poster,
                    aspect: managersClip.aspect,
                    duration: managersClip.duration,
                    heading: "Program preview",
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
                className="flex flex-col rounded-[4px] border border-line bg-surface p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="label text-crimson">{p.duration}</p>
                  {p.format && <p className="label">{p.format}</p>}
                </div>

                <h3 className="display-md mt-3 text-[1.85rem] text-ink sm:text-[2.15rem]">{p.title}</h3>
                <p className="mt-3 text-[1.02rem] leading-[1.6] text-ink-2">{p.description}</p>
                <p className="mt-2 text-[0.92rem] text-ink-3">For {p.target.toLowerCase()}</p>

                <ol className="mt-7 flex-1 border-t border-line">
                  {p.syllabus.map((item, i) => (
                    <li key={item} className="flex gap-4 border-b border-line py-3 text-[0.95rem] text-ink">
                      <span className="num w-6 shrink-0 text-[0.85rem] text-crimson">{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>

                {pairedClip && (
                  <div className="mt-6 flex items-center gap-4 rounded-[4px] border border-line bg-mist p-4">
                    <div className="w-20 shrink-0 sm:w-24">
                      <MediaSlot
                        src={pairedClip.src}
                        poster={pairedClip.poster}
                        title={pairedClip.heading}
                        duration={pairedClip.duration}
                        aspect={pairedClip.aspect}
                        className={
                          pairedClip.aspect === "landscape"
                            ? "aspect-video w-full rounded-[3px]"
                            : "aspect-[9/16] w-full rounded-[3px]"
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="label text-ink-3">{pairedClip.heading}</p>
                      <p className="mt-1 text-[0.9rem] leading-[1.5] text-ink-2">{pairedClip.subtext}</p>
                    </div>
                  </div>
                )}

                {p.intakeNote && (
                  <p className="mt-5 text-[0.88rem] leading-[1.55] text-ink-3">{p.intakeNote}</p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={waLink(p.waText, p.waNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn min-h-[44px] ${p.featured ? "btn-ink" : "btn-outline"}`}
                  >
                    Ask about the next intake
                  </a>
                  {p.detailSlug && (
                    <a
                      href={p.detailSlug}
                      className="link inline-flex min-h-[44px] items-center gap-1.5 text-[0.95rem] font-semibold text-ink"
                    >
                      Full details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-12 border-t border-line pt-6 text-[0.98rem] text-ink-2">
          Already trained with us?{" "}
          <a className="link inline-flex min-h-[44px] items-center font-semibold text-ink" href="/verify/">
            Verify a certificate
          </a>
        </p>
      </div>
    </section>
  );
}
