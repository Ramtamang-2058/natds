import {BRAND} from "@/data";

interface WordmarkProps {
  className?: string;
  tone?: "light" | "dark";
  showSubtitle?: boolean;
}

/** Circular NATDS emblem + crisp studio wordmark. */
export function Wordmark({className = "text-[1.15rem]", tone = "light", showSubtitle = false}: WordmarkProps) {
  const toneClass = tone === "dark" ? "text-snow" : "text-ink";
  const subClass = tone === "dark" ? "text-glacier-muted" : "text-ink-3";
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/brand/emblem.webp" alt="" width={80} height={80} className="h-[2.35em] w-[2.35em]" />
      <span className="flex flex-col">
        <span className={`font-extrabold leading-none tracking-[-0.02em] ${toneClass}`}>
          {BRAND.name}
        </span>
        {showSubtitle && (
          <span className={`mt-0.5 text-[0.66rem] font-semibold tracking-normal ${subClass}`}>
            {BRAND.fullName}
          </span>
        )}
      </span>
    </span>
  );
}
