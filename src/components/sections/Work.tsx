import {useMemo, useState} from "react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {MomentReel} from "@/components/sections/MomentReel";
import {CAMPAIGN_VIDEOS, EVENTS, waLink} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_EVENTS, NE_UI, NE_WAYS} from "@/locales/ne";

const WAYS = [
  {
    title: "Train the room",
    body: "Short, practical sessions built around your reports, decisions and deadlines — not a generic demo.",
    href: "/field-notes/ai-training-in-nepal.html",
  },
  {
    title: "Build the tool",
    body: "When a workflow deserves software, we scope a small prototype first, then build with SAFAL AI.",
    href: "/services/software-and-app-development.html",
  },
  {
    title: "Stay for the handover",
    body: "Documentation, rollout checks and a short support window so the work keeps moving after we leave.",
    href: waLink("Hello NATDS! We'd like help with project support after training."),
  },
];

type VoiceFilter = "all" | "development" | "research" | "managers";

const VOICE_FILTERS: {id: VoiceFilter; label: string; neLabel: string}[] = [
  {id: "all", label: "All", neLabel: "सबै"},
  {id: "development", label: "NGOs & development", neLabel: "NGO र विकास"},
  {id: "research", label: "Research & academia", neLabel: "अनुसन्धान र शिक्षा"},
  {id: "managers", label: "Managers & leadership", neLabel: "व्यवस्थापक र नेतृत्व"},
];

interface VoiceClip {
  id: string;
  title: string;
  subtitle: string;
  summary?: string;
  src: string;
  poster: string;
  aspect: "portrait" | "landscape";
  duration?: string;
  sectorId: VoiceFilter;
}

export function Work() {
  const {lang} = useLanguage();
  const [voiceFilter, setVoiceFilter] = useState<VoiceFilter>("all");

  const clips = useMemo<VoiceClip[]>(() => {
    const eventClips: VoiceClip[] = EVENTS.flatMap((event) =>
      (event.feedback ?? []).map((item) => ({
        id: item.src,
        title: item.name,
        subtitle: [item.role, item.org ?? event.title].filter(Boolean).join(" · "),
        summary: item.summary,
        src: item.src,
        poster: item.poster ?? "",
        aspect: item.aspect ?? "portrait",
        duration: item.duration,
        sectorId: (item.sectorId === "development" || item.sectorId === "research"
          ? item.sectorId
          : "managers") as VoiceFilter,
      }))
    );

    const campaignClips: VoiceClip[] = CAMPAIGN_VIDEOS.map((item) => ({
      id: item.id,
      title: item.title,
      subtitle: "NATDS overview",
      summary: item.caption,
      src: item.src,
      poster: item.poster,
      aspect: item.aspect,
      duration: item.duration,
      sectorId: "managers",
    }));

    return [...eventClips, ...campaignClips];
  }, []);

  const visibleClips = useMemo(
    () => (voiceFilter === "all" ? clips : clips.filter((clip) => clip.sectorId === voiceFilter)),
    [clips, voiceFilter]
  );

  return (
    <section id="work" className="bg-snow py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="display-md max-w-3xl text-[2.1rem] text-ink sm:text-[2.9rem] lg:text-[3.4rem]">
          {pick(lang, NE_UI.workTitle, "Recent work, in the room.")}
        </h2>

        <MomentReel />

        <div className="mt-16 space-y-20 lg:space-y-24">
          {EVENTS.map((event, e) => {
            const [lead, ...rest] = event.imagePaths;
            const flip = e % 2 === 1;
            const neEv = NE_EVENTS[event.id];
            const sector = pick(lang, neEv?.sector ?? event.sector, event.sector);
            const title = pick(lang, neEv?.title ?? event.title, event.title);
            const location = pick(lang, neEv?.location ?? event.location, event.location);
            const note = pick(lang, neEv?.note ?? event.note, event.note);
            return (
              <article key={event.id} className="grid grid-cols-1 gap-8 border-t border-line pt-12 lg:grid-cols-12 lg:gap-12">
                <div className={`lg:col-span-4 ${flip ? "lg:order-2 lg:col-start-9" : ""}`}>
                  <p className="text-[0.82rem] font-semibold text-teal">{sector}</p>
                  <h3 className="display-md mt-2 text-[1.9rem] text-ink sm:text-[2.35rem]">{title}</h3>
                  <p className="mt-1.5 text-[0.95rem] text-ink-3">{location}</p>
                  <p className="mt-5 text-[1rem] leading-[1.7] text-ink-2">{note}</p>
                </div>

                <div className={`grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
                  <MediaSlot
                    src={lead}
                    alt={`${event.title}, training photograph 1`}
                    placeholderLabel={`${event.id}/…`}
                    className="col-span-3 aspect-[16/9] w-full rounded-[10px]"
                  />
                  {rest.map((src, i) => (
                    <MediaSlot
                      key={src}
                      src={src}
                      alt={`${event.title}, training photograph ${i + 2}`}
                      placeholderLabel={`${event.id}/…`}
                      className="aspect-square w-full rounded-[10px]"
                    />
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14">
          <a className="link inline-flex min-h-[44px] items-center text-ink" href="/gallery/">
            {pick(lang, NE_UI.workGalleryLink, "View the full training gallery")}
          </a>
        </div>

        {/* In their words — filterable participant feedback */}
        <div id="voices" className="mt-24 border-t border-line pt-14 lg:mt-28">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h3 className="display-md text-[1.95rem] text-ink sm:text-[2.7rem]">
                {pick(lang, NE_UI.voicesTitle, "Participants & program previews.")}
              </h3>
            </div>
            <p className="measure self-end text-[1rem] leading-[1.7] text-ink-2 lg:col-span-5 lg:col-start-8">
              {pick(
                lang,
                NE_UI.voicesIntro,
                "Real reflections recorded in the room after sessions with Prakriti Resource Center and NIST Higher Education faculty, alongside short program previews. Videos load only when you press play."
              )}
            </p>
          </div>

          <div
            role="group"
            aria-label={pick(lang, "क्षेत्रअनुसार भिडियो छान्नुहोस्", "Filter feedback clips by sector")}
            className="mt-8 flex flex-wrap gap-2"
          >
            {VOICE_FILTERS.map((filter) => {
              const active = voiceFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setVoiceFilter(filter.id)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.9rem] font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                    active
                      ? "border-ink bg-ink text-snow"
                      : "border-line bg-surface text-ink-2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {pick(lang, filter.neLabel, filter.label)}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleClips.map((clip) => (
              <article
                key={clip.id}
                className="flex flex-col rounded-[12px] border border-line bg-surface p-4"
              >
                <div className="flex items-center justify-center rounded-[8px] bg-night">
                  <MediaSlot
                    src={clip.src}
                    poster={clip.poster}
                    title={clip.title}
                    duration={clip.duration}
                    aspect={clip.aspect}
                    className={
                      clip.aspect === "portrait"
                        ? "aspect-[9/16] w-full max-w-[15rem] rounded-[8px]"
                        : "aspect-video w-full rounded-[8px]"
                    }
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="text-[0.82rem] font-semibold text-teal">{clip.subtitle}</p>
                  <h4 className="display-sm mt-1 text-[1.12rem] text-ink">{clip.title}</h4>
                  {clip.summary && (
                    <p className="mt-2 text-[0.92rem] leading-[1.6] text-ink-2">{clip.summary}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-28 border-t border-line pt-12 lg:mt-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h3 className="display-md max-w-xl text-[2.1rem] text-ink sm:text-[2.8rem]">
                {pick(lang, NE_UI.waysTitle, "Three ways in.")}
              </h3>
              <p className="measure mt-4 text-[1rem] leading-[1.7] text-ink-2">
                {pick(lang, NE_UI.waysSub, "Training is often the first conversation, rarely the last one.")}
              </p>

              <div className="mt-10 divide-y divide-line">
                {WAYS.map((way, i) => {
                  const title = pick(lang, NE_WAYS[i]?.title ?? way.title, way.title);
                  const body = pick(lang, NE_WAYS[i]?.body ?? way.body, way.body);
                  return (
                    <a
                      key={way.title}
                      href={way.href}
                      target={way.href.startsWith("http") ? "_blank" : undefined}
                      rel={way.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group grid grid-cols-[2.5rem_1fr_1.5rem] gap-4 py-7 sm:grid-cols-[3rem_1fr_2rem] sm:gap-8"
                    >
                      <span className="num pt-1 text-[0.9rem] text-teal">
                        {lang === "ne" ? `०${i + 1}` : `0${i + 1}`}
                      </span>
                      <div>
                        <h4 className="display-sm text-[1.45rem] text-ink sm:text-[1.7rem]">{title}</h4>
                        <p className="mt-2 max-w-lg text-[0.95rem] leading-[1.65] text-ink-2">{body}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="pt-2 text-ink-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 group-hover:text-crimson motion-reduce:transform-none motion-reduce:transition-none"
                      >
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <figure className="self-end lg:col-span-4 lg:col-start-9">
              <MediaSlot
                src="/images/events/prakriti-resource-center/teaching-trainer-and-trainee.jpeg"
                alt="Trainer working with a participant at Prakriti Resource Center"
                placeholderLabel="training/…"
                className="aspect-[3/4] w-full rounded-[12px]"
              />
              <figcaption className="mt-4 max-w-xs text-[0.85rem] leading-[1.6] text-ink-3">
                {pick(
                  lang,
                  NE_UI.waysCaption,
                  "A session at Prakriti Resource Center. The next step is often a tool, not another slide."
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
