import {BRAND, CAMPAIGN_VIDEOS, EVENTS, TRAINING_COPY, TRAINING_PAGES, TRAINING_PROGRAMS, waLink} from "@/data";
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
  const clips = getPageClips(page.slug);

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
            <a href="/#programs" className="link inline-flex min-h-[44px] items-center">{TRAINING_COPY.directoryHeading}</a>
            <a href="/gallery/" className="link inline-flex min-h-[44px] items-center">Gallery</a>
            <a href="/verify/" className="link inline-flex min-h-[44px] items-center">Verify</a>
          </div>
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-16 outline-none sm:px-6 lg:py-24">
        <p className="label">{page.audience}</p>
        <h1 className="display-md mt-5 text-[2.5rem] sm:text-[3.5rem]">{page.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{page.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            className="btn btn-primary min-h-[44px]"
            href={waLink(`Hi NATDS! I'm interested in ${page.title}. Please share the details.`, program?.waNumber)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {TRAINING_COPY.enquiry} ({program?.waDisplay ?? BRAND.whatsappDisplay})
          </a>
        </div>
        <div className="mt-12 space-y-10">
          {page.sections.map((section) => (
            <section key={section.title}>
              <h2 className="display-sm text-2xl">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{section.text}</p>
            </section>
          ))}
          {program && (
            <section className="rounded-[4px] bg-mist p-6 sm:p-8">
              <h2 className="display-sm text-2xl">{TRAINING_COPY.syllabusHeading}</h2>
              <p className="mt-3 font-semibold">{program.title} · {program.duration}</p>
              {program.format && <p className="mt-1 text-[0.95rem] text-ink-3">{program.format}</p>}
              <ol className="mt-4 list-decimal space-y-3 pl-6 text-ink-2">
                {program.syllabus.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </section>
          )}
          {clips.length > 0 && (
            <section>
              <h2 className="display-sm text-2xl">In the room &amp; program previews</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {clips.map((clip) => (
                  <figure key={clip.src} className="flex flex-col rounded-[4px] border border-line bg-surface p-4">
                    <div className="flex items-center justify-center rounded-[3px] bg-night">
                      <video
                        className={
                          clip.aspect === "portrait"
                            ? "aspect-[9/16] w-full max-w-[16rem] rounded-[3px] bg-night object-cover object-top"
                            : "aspect-video w-full rounded-[3px] bg-night object-cover"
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
                      <p className="label text-crimson">
                        {clip.subtitle}
                        {clip.duration ? ` · ${clip.duration}` : ""}
                      </p>
                      <p className="display-sm mt-1 text-[1.1rem] text-ink">{clip.title}</p>
                      {clip.caption && (
                        <p className="mt-2 text-[0.92rem] leading-[1.55] text-ink-2">{clip.caption}</p>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2 className="display-sm text-2xl">{TRAINING_COPY.preparationHeading}</h2>
            <p className="mt-3 leading-relaxed text-ink-2">{page.preparation}</p>
          </section>
          <section>
            <h2 className="display-sm text-2xl">{TRAINING_COPY.deliveryHeading}</h2>
            <p className="mt-3 leading-relaxed text-ink-2">{TRAINING_COPY.delivery}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{TRAINING_COPY.fees}</p>
          </section>
          <section>
            <h2 className="display-sm text-2xl"><a className="link" href="/#work">{TRAINING_COPY.proofHeading}</a></h2>
            <p className="mt-3 leading-relaxed text-ink-2">{TRAINING_COPY.proof}</p>
            <div className="mt-4 flex flex-wrap gap-6">
              {page.articleSlug && (
                <a className="link inline-flex min-h-[44px] items-center" href={`/field-notes/${page.articleSlug}.html`}>
                  {TRAINING_COPY.articleLabel}
                </a>
              )}
              <a className="link inline-flex min-h-[44px] items-center" href="/gallery/">
                View training gallery
              </a>
              <a className="link inline-flex min-h-[44px] items-center" href="/verify/">
                Verify a certificate
              </a>
            </div>
          </section>
        </div>
        <nav aria-label={TRAINING_COPY.relatedHeading} className="mt-12 border-t border-line pt-8">
          <h2 className="display-sm text-2xl">{TRAINING_COPY.relatedHeading}</h2>
          <ul className="mt-5 space-y-2">
            {TRAINING_PAGES.filter((item) => item.slug !== page.slug).map((item) => (
              <li key={item.slug}>
                <a className="link inline-flex min-h-[44px] items-center" href={`/training/${item.slug}/`}>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <footer className="border-t border-line px-4 py-8 text-center text-ink-2">
        <a href="/" className="link inline-flex min-h-[44px] items-center text-ink">{BRAND.fullName}</a>
        <p className="mt-2">{BRAND.location}</p>
        <a
          className="link mt-2 inline-flex min-h-[44px] items-center"
          href={waLink(`Hi NATDS! I'm interested in ${page.title}.`, program?.waNumber)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {program?.waDisplay ?? BRAND.whatsappDisplay}
        </a>
      </footer>
    </div>
  );
}
