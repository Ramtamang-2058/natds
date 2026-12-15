import { ArrowUp, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { WHATSAPP_LINKS } from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_UI} from "@/locales/ne";

interface WhatsAppDockProps {
  showTopButton: boolean;
  scrollTop: () => void;
}

export function WhatsAppDock(props: WhatsAppDockProps) {
  const {showTopButton, scrollTop} = props;
  const reduceMotion = useReducedMotion();
  const {lang} = useLanguage();

  return (
    <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showTopButton && (
          <motion.button
            type="button"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={scrollTop}
            className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-line bg-surface text-ink shadow-[0_8px_20px_-8px_rgba(10,25,30,0.2)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-mist active:scale-[0.95]"
            aria-label={pick(lang, NE_UI.backToTop, "Back to top")}
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP_LINKS.general}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center gap-2 rounded-full bg-crimson px-4 text-[0.92rem] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(200,50,40,0.65)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-crimson-deep active:scale-[0.97]"
        aria-label={pick(lang, "WhatsApp मा NATDS सँग कुरा गर्नुहोस्", "Chat with NATDS on WhatsApp")}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
