import {Bi, StaticFooter, StaticHeader} from "@/components/ui/StaticBilingual";
import {BRAND, CAMPAIGN_VIDEOS, EVENTS, TRAINING_COPY, TRAINING_PAGES, TRAINING_PROGRAMS, waLink} from "@/data";
import {NE_PROGRAMS, NE_TRAINING_COPY, NE_TRAINING_PAGES} from "@/locales/ne";
import type {TrainingPage as TrainingPageData} from "@/types";

interface StaticClip {
  title: string;
  subtitle: string;
  caption?: string;
  src: string;
  poster?: string;
  aspect: "portrait" | "landscape";
  duration?: string;
}

function getPageClips(slug: string): StaticClip[] {
  if (slug === "ai-for-managers-nepal") {
    return CAMPAIGN_VIDEOS.filter(
      (v) => v.id === "camp-managers-intro" || v.id === "camp-executive-brief"
    ).map((v) => ({
      title: v.title,
      subtitle: v.aspect === "portrait" ? "Program overview" : "12-second executive brief",
      caption: v.caption,
      src: v.src,
      poster: v.poster,
      aspect: v.aspect,
      duration: v.duration,
    }));
  }

  if (slug === "ai-for-researchers-nepal") {
    const nist = EVENTS.find((e) => e.id === "nist-higher-education");
    const clips = (nist?.feedback ?? []).filter(
      (f) => f.src.includes("dr-nava-raj-heka") || f.src.includes("dr-deelip-raj-pandey")
    );
    return clips.map((f) => ({
      title: f.name,
      subtitle: [f.role, f.org].filter(Boolean).join(" · "),
      caption: f.summary,
      src: f.src,
      poster: f.poster,
      aspect: f.aspect ?? "portrait",
      duration: f.duration,
    }));
  }

  if (slug === "ai-training-ngo-ingo-nepal") {
    const prc = EVENTS.find((e) => e.id === "prakriti-resource-center");
    const clips = (prc?.feedback ?? []).filter(
      (f) => f.src.includes("prc-feedback") || f.src.includes("prc-participant-1")
    );
    return clips.map((f) => ({
      title: f.name,
      subtitle: [f.role, f.org].filter(Boolean).join(" · "),
      caption: f.summary,
      src: f.src,
      poster: f.poster,
      aspect: f.aspect ?? "portrait",
      duration: f.duration,
    }));
  }

  return [];
}

export function TrainingPage({page}: {page: TrainingPageData}) {
  const program = TRAINING_PROGRAMS.find((item) => item.id === page.programId);
  const nePage = NE_TRAINING_PAGES[page.slug];
  const neProgram = program ? NE_PROGRAMS[program.id] : undefined;
  const clips = getPageClips(page.slug);

  const waHref = waLink(
    program?.waText ?? `Hi NATDS! I'm interested in ${page.title}. Please share the details.`,
    program?.waNumber
  );

  return (
    <div className="min-h-screen bg-snow text-ink">
      <a href="#main-content" className="skip-link">
        <Bi ne="मुख्य सामग्रीमा जानुहोस्" en="Skip to main content" />
      </a>
      <StaticHeader
        links={[
          {href: "/#programs", ne: "तालिम कार्यक्रम", en: TRAINING_COPY.directoryHeading},
          {href: "/gallery/", ne: "ग्यालेरी", en: "Gallery"},
          {href: "/verify/", ne: "प्रमाणपत्र जाँच", en: "Verify"},
        ]}
      />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-14 outline-none sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-[0.82rem] font-semibold text-teal">
            <Bi ne={nePage?.audience ?? page.audience} en={page.audience} />
          </span>
          {program?.status && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.82rem] font-semibold ${
                program.status.kind === "live"
                  ? "bg-[#FBEAEC] text-crimson-deep"
                  : "border border-line bg-surface text-ink"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  program.status.kind === "live" ? "bg-crimson" : "bg-teal"
                }`}
                aria-hidden="true"
              />
              <Bi ne={program.status.ne} en={program.status.en} />
            </span>
          )}
        </div>

        <h1 className="display-md mt-5 text-[2.3rem] text-ink sm:text-[3.3rem]">
          <Bi ne={nePage?.title ?? page.title} en={page.title} />
        </h1>
        <p className="mt-6 text-[1.08rem] leading-[1.75] text-ink-2">
          <Bi ne={nePage?.intro ?? page.intro} en={page.intro} />
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            className="btn btn-primary min-h-[46px]"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Bi ne={NE_TRAINING_COPY.enquiry} en={TRAINING_COPY.enquiry} /> ({program?.waDisplay ?? BRAND.whatsappDisplay})
          </a>
        </div>

        <div className="mt-12 space-y-10">
          {page.sections.map((section, idx) => {
            const neSec = nePage?.sections[idx];
            return (
              <section key={section.title} className="border-t border-line pt-8">
                <h2 className="display-sm text-[1.45rem] text-ink">
                  <Bi ne={neSec?.title ?? section.title} en={section.title} />
                </h2>
                <p className="mt-3 leading-[1.75] text-ink-2">
                  <Bi ne={neSec?.text ?? section.text} en={section.text} />
                </p>
              </section>
            );
          })}

          {program && (
            <section className="rounded-[14px] border border-line bg-surface p-6 sm:p-8">
              <h2 className="display-sm text-[1.45rem] text-ink">
                <Bi ne={NE_TRAINING_COPY.syllabusHeading} en={TRAINING_COPY.syllabusHeading} />
              </h2>
              <p className="mt-3 font-semibold text-ink">
                <Bi
                  ne={`${neProgram?.title ?? program.title} · ${neProgram?.duration ?? program.duration}`}
                  en={`${program.title} · ${program.duration}`}
                />
              </p>
              {program.format && (
                <p className="mt-1 text-[0.94rem] text-ink-3">
                  <Bi ne={neProgram?.format ?? program.format} en={program.format} />
                </p>
              )}
              <ol className="mt-5 divide-y divide-line border-t border-line">
                {program.syllabus.map((item, i) => (
                  <li key={item} className="flex gap-4 py-3 text-[0.96rem] text-ink-2">
                    <span className="num w-6 shrink-0 text-[0.86rem] text-teal">
                      <Bi ne={`०${i + 1}`} en={`0${i + 1}`} />
                    </span>
                    <span>
                      <Bi ne={neProgram?.syllabus[i] ?? item} en={item} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {clips.length > 0 && (
            <section className="border-t border-line pt-8">
              <h2 className="display-sm text-[1.45rem] text-ink">
                <Bi ne="तालिम कोठा र कार्यक्रम झलक" en="In the room & program previews" />
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {clips.map((clip) => (
                  <figure key={clip.src} className="flex flex-col rounded-[12px] border border-line bg-surface p-4">
                    <div className="flex items-center justify-center rounded-[8px] bg-night">
                      <video
                        className={
                          clip.aspect === "portrait"
                            ? "aspect-[9/16] w-full max-w-[16rem] rounded-[8px] bg-night object-cover object-top"
                            : "aspect-video w-full rounded-[8px] bg-night object-cover"
                        }
                        src={clip.src}
                        poster={clip.poster}
                        controls
                        preload="none"
                        playsInline
                        aria-label={clip.title}
                      />
                    </div>
                    <figcaption className="mt-4">
                      <p className="text-[0.8rem] font-semibold text-teal">
                        {clip.subtitle}
                        {clip.duration ? ` · ${clip.duration}` : ""}
                      </p>
                      <p className="display-sm mt-1 text-[1.1rem] text-ink">{clip.title}</p>
                      {clip.caption && (
                        <p className="mt-2 text-[0.92rem] leading-[1.6] text-ink-2">{clip.caption}</p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="border-t border-line pt-8">
            <h2 className="display-sm text-[1.45rem] text-ink">
              <Bi ne={NE_TRAINING_COPY.preparationHeading} en={TRAINING_COPY.preparationHeading} />
            </h2>
            <p className="mt-3 leading-[1.75] text-ink-2">
              <Bi ne={nePage?.preparation ?? page.preparation} en={page.preparation} />
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <h2 className="display-sm text-[1.45rem] text-ink">
              <Bi ne={NE_TRAINING_COPY.deliveryHeading} en={TRAINING_COPY.deliveryHeading} />
            </h2>
            <p className="mt-3 leading-[1.75] text-ink-2">
              <Bi ne={NE_TRAINING_COPY.delivery} en={TRAINING_COPY.delivery} />
            </p>
            <p className="mt-3 leading-[1.75] text-ink-2">
              <Bi ne={NE_TRAINING_COPY.fees} en={TRAINING_COPY.fees} />
            </p>
          </section>

          <section className="border-t border-line pt-8">
            <h2 className="display-sm text-[1.45rem] text-ink">
              <a className="link" href="/#work">
                <Bi ne={NE_TRAINING_COPY.proofHeading} en={TRAINING_COPY.proofHeading} />
              </a>
            </h2>
            <p className="mt-3 leading-[1.75] text-ink-2">
              <Bi ne={NE_TRAINING_COPY.proof} en={TRAINING_COPY.proof} />
            </p>
            <div className="mt-4 flex flex-wrap gap-6">
              {page.articleSlug && (
                <a className="link inline-flex min-h-[44px] items-center" href={`/field-notes/${page.articleSlug}.html`}>
                  <Bi ne={NE_TRAINING_COPY.articleLabel} en={TRAINING_COPY.articleLabel} />
                </a>
              )}
              <a className="link inline-flex min-h-[44px] items-center" href="/gallery/">
                <Bi ne="तालिम ग्यालेरी हेर्नुहोस्" en="View training gallery" />
              </a>
              <a className="link inline-flex min-h-[44px] items-center" href="/verify/">
                <Bi ne="प्रमाणपत्र जाँच गर्नुहोस्" en="Verify a certificate" />
              </a>
            </div>
          </section>
        </div>

        <nav aria-label={TRAINING_COPY.relatedHeading} className="mt-14 border-t border-line pt-8">
          <h2 className="display-sm text-[1.45rem] text-ink">
            <Bi ne={NE_TRAINING_COPY.relatedHeading} en={TRAINING_COPY.relatedHeading} />
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {TRAINING_PAGES.filter((item) => item.slug !== page.slug).map((item) => (
              <li key={item.slug}>
                <a
                  className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-surface px-4 py-1.5 text-[0.92rem] font-semibold text-ink transition-colors hover:border-ink hover:text-crimson"
                  href={`/training/${item.slug}/`}
                >
                  <Bi ne={NE_TRAINING_PAGES[item.slug]?.title ?? item.title} en={item.title} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <StaticFooter waHref={waHref} waDisplay={program?.waDisplay ?? BRAND.whatsappDisplay} />
    </div>
  );
}
