import {MotionConfig} from "motion/react";
import {Footer} from "@/components/layout/Footer";
import {Navbar} from "@/components/layout/Navbar";
import {WhatsAppDock} from "@/components/layout/WhatsAppDock";
import {useNavigation} from "@/hooks/useNavigation";
import {LanguageProvider, pick, useLanguage} from "@/i18n";
import {NE_UI} from "@/locales/ne";
import {HomePage} from "@/pages/HomePage";

function AppShell() {
  const nav = useNavigation();
  const {lang} = useLanguage();

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen flex flex-col overflow-x-clip bg-snow font-sans text-ink"
        id="natds-main"
      >
        <a href="#main-content" className="skip-link">
          {pick(lang, NE_UI.skipToMain, "Skip to main content")}
        </a>

        <Navbar
          scrolled={nav.scrolled}
          activeSection={nav.activeSection}
          handleNavClick={nav.handleNavClick}
        />

        <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          <HomePage handleNavClick={nav.handleNavClick} />
        </main>

        <Footer handleNavClick={nav.handleNavClick} />

        <WhatsAppDock
          showTopButton={nav.showTopButton}
          scrollTop={nav.scrollTop}
        />
      </div>
    </MotionConfig>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
