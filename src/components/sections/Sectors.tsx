import {ArrowRight} from "lucide-react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {useRef} from "react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {EVENTS, SECTORS, waLink} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_SECTORS, NE_UI, SECTOR_DELTAS} from "@/locales/ne";
import type {FeedbackItem} from "@/types";

interface SectorsProps {
  activeId: string;
  onChange: (id: string) => void;
}

function getSectorClip(sectorId: string): FeedbackItem | undefined {
  for (const ev of EVENTS) {
    const match = ev.feedback?.find((item) => item.sectorId === sectorId);
    if (match) return match;
  }
  return undefined;
}

export function Sectors({activeId, onChange}: SectorsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const {lang} = useLanguage();
  const index = Math.max(0, SECTORS.findIndex((s) => s.id === activeId));
  const sector = SECTORS[index];
  const ne = NE_SECTORS[sector.id];
  const delta = SECTOR_DELTAS[sector.id];
  const clip = getSectorClip(sector.id);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1};
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (index + keys[e.key] + SECTORS.length) % SECTORS.length;
    onChange(SECTORS[next].id);
    tabRefs.current[next]?.focus();
  };

  const headline = pick(lang, ne?.headline ?? sector.headline, sector.headline);
  const summary = pick(lang, ne?.summary ?? sector.summary, sector.summary);
  const useCases = pick(lang, ne?.useCases ?? sector.useCases, sector.useCases);
  const engagement = pick(lang, ne?.engagement ?? sector.engagement, sector.engagement);
  const proof = pick(lang, ne?.proof ?? sector.proof, sector.proof);
  const waText = pick(lang, ne?.waText ?? sector.waText, sector.waText);

  return (
    <section id="sectors" className="bg-night py-20 text-snow lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="display-md max-w-3xl text-[2.1rem] sm:text-[2.9rem] lg:text-[3.4rem]">
          {pick(lang, NE_UI.sectorsTitle, "Built around how your sector actually works.")}
        </h2>
        <p className="measure mt-5 text-[1.05rem] text-glacier">
          {pick(
            lang,
            NE_UI.sectorsSub,
            "We don’t sell one chatbot to everyone. Pick your sector to see the work we take on and how an engagement usually starts."
          )}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label={pick(lang, "क्षेत्रहरू", "Sectors")}
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {SECTORS.map((s, i) => {
              const active = s.id === sector.id;
              const name = pick(lang, NE_SECTORS[s.id]?.name ?? s.name, s.name);
              const numLabel = pick(lang, `०${i + 1}`, `0${i + 1}`);
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={active}
                  aria-controls="sector-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onChange(s.id)}
                  className={`relative flex min-h-[46px] shrink-0 items-center gap-3 rounded-[8px] border px-4 py-3 text-left transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-5 lg:pl-6 ${
                    active
                      ? "border-snow bg-snow text-ink lg:border-line-dark lg:bg-transparent lg:text-snow"
                      : "border-line-dark text-glacier hover:text-snow"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "sector-bar"}
                      transition={{type: "spring", duration: 0.35, bounce: 0.12}}
                      className="absolute inset-y-0 left-0 hidden w-[3px] rounded-full bg-crimson lg:block"
                    />
                  )}
                  <span className={`num text-[0.78rem] ${active ? "text-crimson lg:text-glacier" : "text-glacier-muted"}`}>
                    {numLabel}
                  </span>
                  <span className="display-sm whitespace-nowrap text-[1rem] lg:text-[1.3rem]">{name}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="sector-panel"
            aria-labelledby={`tab-${sector.id}`}
            className="min-h-[34rem] lg:col-span-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${sector.id}-${lang}`}
                initial={reduceMotion ? false : {opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={reduceMotion ? undefined : {opacity: 0, y: -4}}
                transition={{duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1]}}
              >
                <h3 className="display-md text-[1.75rem] text-snow sm:text-[2.25rem]">{headline}</h3>
                <p className="mt-4 max-w-[42rem] text-[1.05rem] leading-[1.7] text-glacier">{summary}</p>

                {delta && (
                  <div className="mt-7 grid grid-cols-1 gap-3 rounded-[10px] border border-line-dark bg-night-2 p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-5">
                    <div>
                      <span className="text-[0.76rem] font-semibold text-glacier-muted">
                        {pick(lang, NE_UI.previewBefore, "Before")}
                      </span>
                      <p className="mt-1 text-[0.92rem] text-glacier">{pick(lang, delta.before.ne, delta.before.en)}</p>
                    </div>
                    <ArrowRight className="hidden h-4 w-4 text-glacier sm:block" aria-hidden="true" />
                    <div>
                      <span className="text-[0.76rem] font-semibold text-glacier">
                        {pick(lang, NE_UI.previewAfter, "After AI workflow")}
                      </span>
                      <p className="mt-1 text-[0.95rem] font-semibold text-snow">{pick(lang, delta.after.ne, delta.after.en)}</p>
                    </div>
                  </div>
                )}

                <ul className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[10px] bg-line-dark sm:grid-cols-2">
                  {useCases.map((u) => (
                    <li key={u.title} className="bg-night-2 p-6">
                      <h4 className="display-sm text-[1.06rem] text-snow">{u.title}</h4>
                      <p className="mt-2 text-[0.94rem] leading-[1.65] text-glacier">{u.detail}</p>
                    </li>
                  ))}
                </ul>

                {clip && (
                  <div className="mt-7 grid grid-cols-1 gap-5 rounded-[10px] border border-line-dark bg-night-2 p-5 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-4">
                      <MediaSlot
                        src={clip.src}
                        poster={clip.poster}
                        title={`${clip.name}${clip.org ? `, ${clip.org}` : ""}`}
                        duration={clip.duration}
                        aspect={clip.aspect === "landscape" ? "landscape" : "portrait"}
                        className={
                          clip.aspect === "landscape"
                            ? "aspect-video w-full rounded-[8px]"
                            : "mx-auto aspect-[9/16] w-full max-w-[11rem] rounded-[8px]"
                        }
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <p className="text-[0.82rem] font-semibold text-glacier-muted">
                        {pick(lang, NE_UI.inTheRoom, "In the room")} · {clip.org ?? sector.name}
                      </p>
                      <p className="display-sm mt-1.5 text-[1.15rem] text-snow">{clip.name}</p>
                      {clip.role && <p className="mt-0.5 text-[0.88rem] text-glacier-muted">{clip.role}</p>}
                      {clip.summary && (
                        <p className="mt-3 text-[0.94rem] leading-[1.65] text-glacier">{clip.summary}</p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col gap-6 border-t border-line-dark pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-[0.8rem] font-semibold text-glacier-muted">
                        {pick(lang, NE_UI.typicalStart, "Typical start")}
                      </dt>
                      <dd className="mt-0.5 text-[1rem] text-snow">{engagement}</dd>
                    </div>
                    {proof && (
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-glacier-muted">
                          {pick(lang, NE_UI.trackRecord, "Track record")}
                        </dt>
                        <dd className="mt-0.5 text-[1rem] text-snow">{proof}</dd>
                      </div>
                    )}
                  </dl>
                  <a
                    href={waLink(waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary min-h-[46px] shrink-0"
                  >
                    {pick(lang, NE_UI.sectorCta, "Talk to us about your project")}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
