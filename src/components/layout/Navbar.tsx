import {Menu, X} from "lucide-react";
import {AnimatePresence, motion, useReducedMotion} from "motion/react";
import {useState} from "react";
import {LangSwitch} from "@/components/ui/LangSwitch";
import {Wordmark} from "@/components/Wordmark";
import {BRAND, NAV_LINKS, WHATSAPP_LINKS} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_NAV_LABELS, NE_UI} from "@/locales/ne";

interface NavbarProps {
  scrolled: boolean;
  activeSection: string;
  handleNavClick: (id: string) => (e?: React.MouseEvent) => void;
}

export function Navbar(props: NavbarProps) {
  const {scrolled, activeSection, handleNavClick} = props;
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const {lang} = useLanguage();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[border-color,background-color] duration-200 ${
        scrolled || open ? "nav-solid border-b border-line" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            window.scrollTo({top: 0, behavior: "smooth"});
          }}
          aria-label={`${BRAND.name} home`}
          className="shrink-0"
        >
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {NAV_LINKS.filter((l) => l.id !== "contact").map((link) => {
            const isPage = Boolean(link.href);
            const active = !isPage && activeSection === link.id;
            const label = pick(lang, NE_NAV_LABELS[link.id] ?? link.label, link.label);
            return (
              <a
                key={link.id}
                href={link.href ?? `#${link.id}`}
                onClick={isPage ? undefined : handleNavClick(link.id)}
                aria-current={active ? "true" : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-3 py-2 text-[0.92rem] font-medium transition-colors ${
                  active ? "text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {label}
                {active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "nav-underline"}
                    transition={{type: "spring", duration: 0.35, bounce: 0.12}}
                    className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-teal"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <LangSwitch />
          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink hidden !py-2.5 text-[0.88rem] lg:inline-flex"
          >
            {pick(lang, NE_UI.talkShort, "Talk to us")}
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="-mr-1 flex h-11 w-11 items-center justify-center rounded-[8px] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95] lg:hidden"
            aria-label={open ? NE_UI.menuClose : NE_UI.menuOpen}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={reduceMotion ? {opacity: 0} : {height: 0, opacity: 0}}
            animate={{height: "auto", opacity: 1}}
            exit={reduceMotion ? {opacity: 0} : {height: 0, opacity: 0}}
            transition={{duration: reduceMotion ? 0.15 : 0.24, ease: [0.23, 1, 0.32, 1]}}
            className="overflow-hidden border-t border-line bg-snow/95 backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <div className="px-4 pb-6 pt-2 sm:px-6">
              {NAV_LINKS.map((link) => {
                const label = pick(lang, NE_NAV_LABELS[link.id] ?? link.label, link.label);
                return (
                  <a
                    key={link.id}
                    href={link.href ?? `#${link.id}`}
                    onClick={(e) => {
                      if (link.href) {
                        setOpen(false);
                        return;
                      }
                      setOpen(false);
                      handleNavClick(link.id)(e);
                    }}
                    className="display-sm block border-b border-line py-3.5 text-[1.25rem] text-ink"
                  >
                    {label}
                  </a>
                );
              })}
              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-5 w-full justify-center"
              >
                {pick(lang, NE_UI.talkToUs, "Message us on WhatsApp")}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
