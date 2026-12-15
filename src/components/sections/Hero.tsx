import {ArrowRight, ArrowUpRight, Play, ShieldCheck, X} from "lucide-react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {useEffect, useRef, useState} from "react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {CLIENTS, HERO_MEDIA, SECTORS, TRAINING_PROGRAMS, waLink} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_PROGRAMS, NE_SECTORS, NE_UI, SECTOR_DELTAS} from "@/locales/ne";

interface HeroProps {
  onPickSector: (id: string) => void;
}

export function Hero({ onPickSector }: HeroProps) {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [previewId, setPreviewId] = useState(SECTORS[0].id);
  const [videoOpen, setVideoOpen] = useState(false);
  const watchBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeSector = SECTORS.find((s) => s.id === previewId) ?? SECTORS[0];
  const neSector = NE_SECTORS[activeSector.id];
  const delta = SECTOR_DELTAS[activeSector.id];

  const closeVideo = () => {
    setVideoOpen(false);
    requestAnimationFrame(() => watchBtnRef.current?.focus());
  };

  useEffect(() => {
    if (!videoOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVideoOpen(false);
        requestAnimationFrame(() => watchBtnRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  const clients = lang === "ne" ? NE_UI.clients : CLIENTS;
  const activeNotices = TRAINING_PROGRAMS.filter((p) => p.status);

  return (
    <section id="top" className="hero-precision-grid relative overflow-hidden bg-snow pt-[4.5rem]">
      {activeNotices.length > 0 && (
        <div className="border-b border-line bg-mist/90">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 text-[0.84rem] sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {activeNotices.map((p) => {
                const status = p.status!;
                const ne = NE_PROGRAMS[p.id];
                const title = pick(lang, ne?.title ?? p.title, p.title);
                const waText = pick(lang, ne?.waText ?? p.waText, p.waText);
                const isLive = status.kind === "live";
                return (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center gap-2 rounded-[10px] border border-line bg-surface px-3 py-1.5"
                  >
                    <a
                      href={`#${p.id}`}
                      className="inline-flex min-h-[36px] items-center gap-2 text-ink transition-colors hover:text-crimson"
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.75rem] font-semibold ${
                          isLive ? "bg-[#FBEAEC] text-crimson-deep" : "bg-teal-soft text-teal"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-crimson" : "bg-teal"}`}
                          aria-hidden="true"
                        />
                        {pick(lang, status.ne, status.en)}
                      </span>
                      <span className="font-semibold">{title}</span>
                    </a>
                    <a
                      href={waLink(waText, p.waNumber)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[36px] items-center gap-1 rounded-full px-3.5 py-1 text-[0.78rem] font-bold transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${
                        isLive
                          ? "bg-crimson text-white hover:bg-crimson-deep"
                          : "bg-ink text-snow hover:bg-night-2"
                      }`}
                    >
                      {pick(lang, status.joinNe, status.joinEn)}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                );
              })}
            </div>
            <a
              href="#programs"
              className="hidden items-center gap-1 text-[0.82rem] font-semibold text-teal transition-colors hover:text-ink lg:inline-flex"
            >
              {pick(lang, "सबै तालिम", "All programs")}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-12 pt-9 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Lead + Support */}
        <div className="lg:col-span-7">
          <div className="hero-beat" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.82rem] font-semibold text-teal">
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
              {pick(lang, NE_UI.heroBadge, "Kathmandu · On-site & live online across Nepal")}
            </span>

            <h1 className="display mt-6 max-w-[15ch] text-[2.45rem] text-ink sm:text-[3.5rem] lg:text-[4rem]">
              {pick(lang, NE_UI.heroTitle, "Practical AI built around your team’s real work.")}
            </h1>
          </div>

          <div className="hero-beat" style={{ "--d": "90ms" } as React.CSSProperties}>
            <p className="measure mt-6 text-[1.08rem] leading-[1.7] text-ink-2 sm:text-[1.16rem]">
              {pick(
                lang,
                NE_UI.heroLead,
                "NATDS trains teams and builds practical AI automations for organisations across Nepal—starting with your real reports, decisions and repeat tasks."
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={waLink(
                  pick(
                    lang,
                    "नमस्ते NATDS! म मेरो संस्थाका लागि AI तालिम वा automation बारे कुरा गर्न चाहन्छु।",
                    "Hello NATDS! I'd like to talk about AI training or automation for my organisation."
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-h-[46px]"
              >
                {pick(lang, NE_UI.heroPrimaryCta, "Message us on WhatsApp")}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onPickSector(previewId)}
                className="btn btn-outline min-h-[46px]"
              >
                {pick(lang, NE_UI.heroSecondaryCta, "Explore your sector")}
              </button>

              <button
                ref={watchBtnRef}
                type="button"
                onClick={() => setVideoOpen((v) => !v)}
                aria-expanded={videoOpen}
                aria-controls="hero-overview-player"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-[8px] px-3 py-2 text-[0.92rem] font-semibold text-ink transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-crimson active:scale-[0.97]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/30 bg-surface">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                {pick(lang, NE_UI.heroWatchClip, "Watch 12s overview")}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Sector Workflow Instrument + Documentary Room Frame */}
        <div
          className="hero-beat space-y-4 lg:col-span-5"
          style={{ "--d": "150ms" } as React.CSSProperties}
        >
          <div className="rounded-[14px] border border-line bg-surface p-5 shadow-[0_24px_60px_-34px_rgba(10,25,30,0.18)] sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
              <span className="text-[0.82rem] font-semibold text-ink-3">
                {pick(lang, NE_UI.previewTitle, "Sector workflow preview")}
              </span>
              <span className="rounded-full bg-teal-soft px-2.5 py-0.5 text-[0.76rem] font-semibold text-teal">
                {pick(lang, delta.metric.ne, delta.metric.en)}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={pick(lang, "क्षेत्र छान्नुहोस्", "Choose a sector")}>
              {SECTORS.map((s) => {
                const active = s.id === previewId;
                const label = pick(lang, NE_SECTORS[s.id]?.name ?? s.name, s.name);
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPreviewId(s.id)}
                    className={`min-h-[38px] rounded-[7px] px-3 py-1.5 text-[0.82rem] font-semibold transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${active
                      ? "bg-ink text-snow"
                      : "bg-mist text-ink-2 hover:text-ink"
                      }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${activeSector.id}-${lang}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="mt-4 space-y-3"
              >
                <div className="grid grid-cols-1 gap-2 rounded-[10px] bg-snow p-3.5 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3">
                  <div>
                    <span className="block text-[0.74rem] font-semibold text-ink-3">
                      {pick(lang, NE_UI.previewBefore, "Before")}
                    </span>
                    <p className="mt-0.5 text-[0.86rem] font-medium leading-[1.45] text-ink-2">
                      {pick(lang, delta.before.ne, delta.before.en)}
                    </p>
                  </div>
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-teal sm:block" aria-hidden="true" />
                  <div>
                    <span className="block text-[0.74rem] font-semibold text-teal">
                      {pick(lang, NE_UI.previewAfter, "After AI workflow")}
                    </span>
                    <p className="mt-0.5 text-[0.88rem] font-semibold leading-[1.45] text-ink">
                      {pick(lang, delta.after.ne, delta.after.en)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[0.84rem]">
                  <button
                    type="button"
                    onClick={() => onPickSector(activeSector.id)}
                    className="link inline-flex min-h-[38px] items-center gap-1 font-semibold text-ink"
                  >
                    {pick(lang, NE_UI.previewSeeFull, "Full sector workflow")}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={waLink(pick(lang, neSector?.waText ?? activeSector.waText, activeSector.waText))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1 font-semibold text-crimson transition-colors hover:text-crimson-deep"
                  >
                    WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <figure>
            {videoOpen ? (
              <div
                id="hero-overview-player"
                role="region"
                aria-label="Executive AI brief video"
                className="rounded-[12px] border border-line-dark bg-night p-3 text-snow"
              >
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="text-[0.82rem] font-semibold text-glacier">
                    {pick(lang, "१२ सेकेन्डको संक्षिप्त झलक", "12-second overview")}
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={closeVideo}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[7px] border border-line-dark px-3 py-1 text-[0.82rem] font-semibold text-snow transition-[color,border-color,transform] duration-150 hover:border-glacier hover:text-glacier active:scale-[0.97]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    {pick(lang, NE_UI.heroCloseClip, "Close video")}
                  </button>
                </div>
                <video
                  src={HERO_MEDIA.video}
                  poster={HERO_MEDIA.videoPoster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full rounded-[8px] bg-night object-cover"
                  aria-label="NATDS executive AI brief overview"
                />
              </div>
            ) : (
              <MediaSlot
                src={HERO_MEDIA.poster}
                alt={pick(
                  lang,
                  "फोनमा NATDS AI prompt प्रयोग गरिरहेका सहभागी",
                  "A team member using NATDS AI prompts on a phone"
                )}
                priority
                aspect="landscape"
                width={1080}
                height={1350}
                className="aspect-[16/10] w-full rounded-[12px] border border-line object-cover object-top"
              />
            )}
            <figcaption className="mt-2.5 text-[0.82rem] text-ink-3">
              {pick(lang, NE_UI.heroCaption, "Practical AI, built around the work your team already does")}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Anchored real engagements + certificate verification strip */}
      <div className="bg-night text-snow">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-7">
            <p className="text-[0.84rem] font-semibold text-glacier-muted shrink-0">
              {pick(lang, NE_UI.workedWith, "Teams we’ve trained and built for")}
            </p>
            <ul className="flex flex-wrap gap-x-7 gap-y-1.5">
              {clients.map((c) => (
                <li key={c} className="display-sm text-[0.98rem] text-snow">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/verify/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start text-[0.88rem] font-semibold text-glacier underline underline-offset-4 transition-colors hover:text-snow lg:self-auto"
          >
            <ShieldCheck className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            {pick(lang, NE_UI.verifyOnline, "Certificates verifiable online")}
          </a>
        </div>
      </div>
    </section>
  );
}
