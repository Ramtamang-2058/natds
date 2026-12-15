import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {useEffect, useState} from "react";
import {MediaSlot} from "@/components/media/MediaSlot";
import {pick, useLanguage} from "@/i18n";
import {NE_UI} from "@/locales/ne";

const SLIDES = [
  {
    src: "/images/events/prakriti-resource-center/training-front-right.jpeg",
    kicker: {ne: "कोठाभित्र", en: "In the room"},
    caption: {
      ne: "व्यवस्थापकहरू सामान्य उदाहरण होइन, आफ्नै रिपोर्टमा काम गर्छन्।",
      en: "Managers work on their own reports, not generic examples.",
    },
  },
  {
    src: "/images/events/ime-group/session.jpg",
    kicker: {ne: "प्रयोगात्मक", en: "Hands on"},
    caption: {
      ne: "छोटो सत्र, प्रत्यक्ष अभ्यास र कोठाभित्रै खुला प्रश्नोत्तर।",
      en: "Short sessions, live practice and questions asked out loud.",
    },
  },
  {
    src: "/images/events/prakriti-resource-center/trainees-reading-board.jpeg",
    kicker: {ne: "सँगै अभ्यास", en: "Together"},
    caption: {
      ne: "टिमहरूले AI प्रयोग गर्ने साझा र स्पष्ट भाषा लिएर फर्किन्छन्।",
      en: "Teams leave with a shared vocabulary for AI.",
    },
  },
  {
    src: "/images/events/prakriti-resource-center/trainee-asking-question.jpeg",
    kicker: {ne: "वास्तविक काम", en: "Real work"},
    caption: {
      ne: "हामी पहिले workflow नक्साङ्कन गर्छौँ, टुल दोस्रो कुरा हो।",
      en: "We map the workflow first. The tool comes second.",
    },
  },
  {
    src: "/images/events/ime-group/certification.jpg",
    kicker: {ne: "प्रमाणित", en: "Recognised"},
    caption: {
      ne: "हरेक सहभागी प्रमाणपत्र र ३०-दिने कार्यान्वयन योजनासहित फर्किन्छन्।",
      en: "Every participant leaves with a certificate and a 30-day plan.",
    },
  },
  {
    src: "/images/field-notes/ai-prompts-for-managers/natds-character-manager.jpg",
    kicker: {ne: "व्यवस्थापकका लागि", en: "For managers"},
    caption: {
      ne: "सेभ गर्नुपर्ने ६ prompts—र तपाईंलाई जिम्मेवार राख्ने जाँच बानी।",
      en: "Six prompts worth saving — and the review habit that keeps you accountable.",
    },
    href: "/field-notes/ai-prompts-for-managers-nepal.html",
    linkLabel: {ne: "६ prompts पढ्नुहोस्", en: "Read the six prompts"},
  },
  {
    src: "/images/events/ime-group/group-image.jpg",
    kicker: {ne: "कोठाभन्दा बाहिर", en: "Beyond the room"},
    caption: {
      ne: "हामी सफ्टवेयर र मोबाइल एप पनि बनाउँछौँ, र रोलआउटमा साथ रहन्छौँ।",
      en: "We also build software and mobile apps, and stay on for project support.",
    },
    href: "/services/software-and-app-development.html",
    linkLabel: {ne: "सफ्टवेयर र प्रोजेक्ट सहयोग हेर्नुहोस्", en: "See software & project support"},
  },
];

const DURATION = 5200;

export function MomentReel() {
  const {lang} = useLanguage();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();
  const slide = SLIDES[index];

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length);
    }, DURATION);
    return () => window.clearInterval(timer);
  }, [playing, reduceMotion]);

  return (
    <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative mx-auto w-full max-w-[24rem] overflow-hidden rounded-[12px] bg-night sm:mx-0">
          <div className="aspect-[4/5]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                initial={reduceMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                exit={reduceMotion ? undefined : {opacity: 0}}
                transition={{duration: 0.26, ease: [0.23, 1, 0.32, 1]}}
                className="h-full w-full"
              >
                <MediaSlot
                  src={slide.src}
                  alt={`${pick(lang, slide.kicker.ne, slide.kicker.en)}: ${pick(lang, slide.caption.ne, slide.caption.en)}`}
                  placeholderLabel="moments/…"
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {playing && !reduceMotion && (
            <div className="absolute inset-x-0 top-0 h-[3px] bg-line-dark">
              <div key={index} className="reel-progress h-full bg-crimson" />
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/75 to-transparent px-4 pb-4 pt-14 text-snow">
            <p className="text-[0.82rem] font-semibold text-glacier">
              {pick(lang, slide.kicker.ne, slide.kicker.en)}
            </p>
            <p className="mt-1.5 text-[0.98rem] leading-[1.55]">
              {pick(lang, slide.caption.ne, slide.caption.en)}
            </p>
            {slide.href && slide.linkLabel && (
              <a href={slide.href} className="mt-3 inline-block text-[0.9rem] text-snow underline underline-offset-4 hover:text-glacier">
                {pick(lang, slide.linkLabel.ne, slide.linkLabel.en)}
              </a>
            )}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIndex(0);
                  setPlaying((value) => !value);
                }}
                disabled={Boolean(reduceMotion)}
                aria-label={playing ? "Pause moments reel" : "Play moments reel"}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-glacier/50 text-snow transition-[color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-snow active:scale-[0.96] disabled:hidden"
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M7 5h4v14H7zm6 0h4v14h-4z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                )}
              </button>
              <div className="flex flex-1 gap-1.5" aria-label="Choose a moment">
                {SLIDES.map((item, dot) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setIndex(dot)}
                    aria-label={`Show moment ${dot + 1}: ${item.kicker.en}`}
                    aria-current={dot === index}
                    className={`h-[3px] flex-1 rounded-full transition-colors ${dot === index ? "bg-crimson" : "bg-glacier/40 hover:bg-glacier"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {!playing && !reduceMotion && (
            <button
              type="button"
              onClick={() => {
                setIndex(0);
                setPlaying(true);
              }}
              aria-label="Play moments reel"
              className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border border-snow bg-night/75 text-snow transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-night active:scale-[0.95]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M8 5v14l11-7z" fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="self-center lg:col-span-6 lg:col-start-7">
        <h3 className="display-md max-w-lg text-[2rem] text-ink sm:text-[2.9rem]">
          {pick(lang, NE_UI.reelTitle, "The room, before the slide deck.")}
        </h3>
        <div className="mt-7 max-w-xl space-y-5 text-[1.04rem] leading-[1.75] text-ink-2">
          <p>
            {pick(
              lang,
              NE_UI.reelP1,
              "Press play for seven quiet frames. No music, no stock footage — just people asking better questions about their own work."
            )}
          </p>
          <p>
            {pick(
              lang,
              NE_UI.reelP2,
              "When the conversation turns into a tool, we stay: software, mobile apps and project support, built with our SAFAL AI team."
            )}
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem]">
          <a href="/services/software-and-app-development.html" className="link text-ink">
            {pick(lang, NE_UI.reelLink1, "Software & project support")}
          </a>
          <a href="/field-notes/corporate-ai-training-nepal.html" className="link text-ink-2">
            {pick(lang, NE_UI.reelLink2, "How a rollout works")}
          </a>
        </div>
        <p className="mt-8 text-[0.82rem] text-ink-3">
          {pick(lang, NE_UI.reelHint, "Tap a marker to jump. Reduced-motion settings keep it still.")}
        </p>
      </div>
    </div>
  );
}
