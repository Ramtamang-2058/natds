import {ArrowUp, MessageCircle} from "lucide-react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {WHATSAPP_LINKS} from "@/data";

interface WhatsAppDockProps {
  showTopButton: boolean;
  scrollTop: () => void;
}

export function WhatsAppDock(props: WhatsAppDockProps) {
  const { showTopButton, scrollTop } = props;
  const reduceMotion = useReducedMotion();

  return (
    <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showTopButton && (
          <motion.button
            type="button"
            initial={reduceMotion ? {opacity: 0} : {opacity: 0, y: 6, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={reduceMotion ? {opacity: 0} : {opacity: 0, y: 6, scale: 0.96}}
            transition={{duration: 0.18, ease: [0.23, 1, 0.32, 1]}}
            onClick={scrollTop}
            className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-line bg-surface text-ink transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-mist active:scale-[0.95]"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP_LINKS.general}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center gap-2 rounded-[3px] bg-crimson px-4 text-[0.92rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(192,25,44,0.6)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-crimson-deep active:scale-[0.97]"
        aria-label="Chat with NATDS on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
