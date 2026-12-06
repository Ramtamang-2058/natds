import {BRAND, NAV_LINKS} from "@/data";

interface FooterProps {
  handleNavClick: (id: string) => (e?: React.MouseEvent) => void;
}

export function Footer(props: FooterProps) {
  const {handleNavClick} = props;

  return (
    <footer className="bg-snow pb-10 pt-14 text-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <img
              src="/brand/logo-full.webp"
              alt={`${BRAND.name}, ${BRAND.fullName}`}
              width={640}
              height={598}
              loading="lazy"
              className="h-auto w-44 sm:w-52"
            />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-ink-2">
              {BRAND.fullName}. AI training, automation and custom tools for
              organisations across Nepal, from hydropower to research.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-1 md:col-span-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href ?? `#${link.id}`}
                onClick={link.href ? undefined : handleNavClick(link.id)}
                className="inline-flex min-h-[44px] items-center text-[0.95rem] text-ink-2 transition-colors hover:text-crimson"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-1 text-[0.95rem] text-ink-2 md:col-span-3">
            <p className="font-semibold text-ink">{BRAND.whatsappDisplay}</p>
            <p>{BRAND.email}</p>
            <p>{BRAND.location}</p>
          </div>
        </div>

        <nav aria-label="More from NATDS" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[0.9rem] text-ink-2">
          <a href="/field-notes/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-crimson">All field notes</a>
          <a href="/gallery/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-crimson">Training gallery</a>
          <a href="/verify/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-crimson">Verify a certificate</a>
          <a href="/locations/nepal.html" className="inline-flex min-h-[44px] items-center transition-colors hover:text-crimson">Where we work</a>
          <a href="/services/software-and-app-development.html" className="inline-flex min-h-[44px] items-center transition-colors hover:text-crimson">Software &amp; mobile apps</a>
        </nav>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[0.85rem] text-ink-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName}
          </p>
          <p>{BRAND.domain}</p>
        </div>
      </div>
    </footer>
  );
}
