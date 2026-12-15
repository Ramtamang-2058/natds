import { ArrowDownRight, Play, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { CLIENTS, HERO_MEDIA, SECTORS, WHATSAPP_LINKS } from "@/data";

interface HeroProps {
  onPickSector: (id: string) => void;
}

const HEADLINE = ["Practical AI", "for the teams", "that keep Nepal", "running."];

/** River-contour lines: gently offset curves, drawn once. */
function Contours() {
  const paths = Array.from({ length: 14 }, (_, i) => {
    const y = 40 + i * 34;
    const a = 18 + i * 2.2;
    return `M -20 ${y} C 180 ${y - a}, 320 ${y + a * 1.6}, 520 ${y + a * 0.2} S 860 ${y - a * 1.4}, 1020 ${y + a * 0.6}`;
  });
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 520"
      preserveAspectRatio="none"
      className="contours pointer-events-none absolute inset-x-0 top-0 h-[34rem] w-full"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function Hero({ onPickSector }: HeroProps) {
  const [videoOpen, setVideoOpen] = useState(false);
  const watchBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openVideo = () => {
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoOpen(false);
    requestAnimationFrame(() => {
      watchBtnRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!videoOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVideoOpen(false);
        requestAnimationFrame(() => {
          watchBtnRef.current?.focus();
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [videoOpen]);

  return (
    <section id="top" className="relative overflow-hidden bg-snow pt-[4.25rem]">
      <Contours />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="label mb-5 text-river">AI training and workflow automation in Nepal</p>
          <h1 className="display max-w-[13ch] text-[2.65rem] text-ink sm:text-[4rem] lg:text-[4.25rem] xl:text-[4.5rem]">
            {HEADLINE.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className="rise block" style={{ "--d": `${0.08 * i}s` } as React.CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="fade-in" style={{ "--d": "0.45s" } as React.CSSProperties}>
            <p className="measure mt-8 text-[1.1rem] leading-[1.6] text-ink-2 sm:text-[1.2rem]">
              From hydropower suppliers to banks, NGOs and research labs, NATDS
              trains your people and builds the automations that take hours off
              their week. Based in Kathmandu, working across Nepal.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary min-h-[44px]"
              >
                Message us on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onPickSector(SECTORS[0].id)}
                className="btn btn-outline min-h-[44px]"
              >
                See what we do for your sector
              </button>
              <button
                ref={watchBtnRef}
                type="button"
                onClick={openVideo}
                aria-expanded={videoOpen}
                aria-controls="hero-overview-player"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[3px] px-3 py-2 text-[0.95rem] font-semibold text-ink transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-crimson active:scale-[0.97]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/30">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                Watch 12s overview
              </button>
            </div>
          </div>
        </div>

        <figure
          className="wipe relative lg:col-span-5"
          style={{ "--d": "0.2s" } as React.CSSProperties}
        >
          {videoOpen ? (
            <div
              id="hero-overview-player"
              role="region"
              aria-label="Executive AI brief video"
              className="rounded-[4px] border border-line-dark bg-night p-3 text-snow"
            >
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <span className="label !text-glacier">12-second overview</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeVideo}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[3px] border border-line-dark px-3 py-1.5 text-[0.85rem] font-semibold text-snow transition-[color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-glacier hover:text-glacier active:scale-[0.97]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Close video
                </button>
              </div>
              <video
                src={HERO_MEDIA.video}
                poster={HERO_MEDIA.videoPoster}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full rounded-[3px] bg-night object-cover"
                aria-label="NATDS executive AI brief overview"
              />
            </div>
          ) : (
            <MediaSlot
              src={HERO_MEDIA.poster}
              alt="A team member using NATDS AI prompts on a phone"
              priority
              aspect="portrait"
              width={1080}
              height={1350}
              className="aspect-[4/5] w-full rounded-[4px] lg:aspect-auto lg:h-full lg:max-h-[40rem]"
            />
          )}
          <figcaption className="label mt-3">
            AI that fits into your Tuesday, not your TED Talk
          </figcaption>
        </figure>
      </div>

      {/* Sector index — every entry opens the sector switcher below */}
      <div className="relative border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {SECTORS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onPickSector(s.id)}
                className={`group flex min-h-[48px] items-center justify-between gap-3 border-line py-4 text-left transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.99] lg:px-5 lg:py-6 ${
                  i > 0 ? "border-t lg:border-l lg:border-t-0" : "lg:pl-0"
                }`}
              >
                <span className="display-sm text-[1.05rem] leading-[1.3] text-ink transition-colors group-hover:text-crimson">{s.name}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-crimson" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Worked with — verified engagements & certificate lookup */}
      <div className="bg-ink text-snow">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-8">
            <p className="label shrink-0 !text-glacier">Teams we&apos;ve trained and built for</p>
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {CLIENTS.map((c) => (
                <li key={c} className="display-sm text-[1rem] leading-[1.3] text-snow sm:text-[1.08rem]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/verify/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start text-[0.9rem] font-semibold text-glacier underline underline-offset-4 transition-colors hover:text-snow lg:self-auto"
          >
            <ShieldCheck className="h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            Certificates verifiable online
          </a>
        </div>
      </div>
    </section>
  );
}
