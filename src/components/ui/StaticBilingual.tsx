import {BRAND} from "@/data";

/** Renders bilingual spans toggled via `html[data-lang]` CSS on static pages. */
export function Bi({ne, en}: {ne: string; en: string}) {
  return (
    <>
      <span className="t-ne">{ne}</span>
      <span className="t-en">{en}</span>
    </>
  );
}

/** Static-HTML language toggle button wired by inline script in prerender.mjs. */
export function StaticLangSwitch({tone = "light"}: {tone?: "light" | "dark"}) {
  const cls =
    tone === "dark"
      ? "border-line-dark bg-night-2 text-snow hover:border-glacier"
      : "border-line bg-surface text-ink hover:border-ink";

  return (
    <button
      type="button"
      data-natds-lang-toggle=""
      aria-label="Switch language between Nepali and English"
      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1 text-[0.8rem] font-semibold transition-[border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${cls}`}
    >
      <span className="t-ne">नेपाली · <span className="text-ink-3">EN</span></span>
      <span className="t-en"><span className="text-ink-3">नेपाली</span> · EN</span>
    </button>
  );
}

export function StaticHeader({
  links,
}: {
  links: {href: string; ne: string; en: string}[];
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-snow/95 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="inline-flex min-h-[44px] items-center gap-2.5" aria-label={`${BRAND.name} home`}>
          <img src="/brand/emblem.webp" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="display-sm text-xl text-ink">{BRAND.name}</span>
        </a>
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {links.map((item) => (
            <a key={item.href} href={item.href} className="link inline-flex min-h-[44px] items-center text-[0.92rem] text-ink">
              <Bi ne={item.ne} en={item.en} />
            </a>
          ))}
          <StaticLangSwitch />
        </div>
      </nav>
    </header>
  );
}

export function StaticFooter({waHref, waDisplay}: {waHref: string; waDisplay: string}) {
  return (
    <footer className="border-t border-line bg-snow px-4 py-10 text-center text-ink-2">
      <a href="/" className="link inline-flex min-h-[44px] items-center font-semibold text-ink">
        {BRAND.fullName}
      </a>
      <p className="mt-1.5 text-[0.92rem]">
        <Bi ne="काठमाडौँ, नेपाल" en={BRAND.location} />
      </p>
      <a
        className="link mt-2 inline-flex min-h-[44px] items-center text-ink"
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        {waDisplay}
      </a>
    </footer>
  );
}
