import {BRAND} from "@/data";

interface WordmarkProps {
  className?: string;
  /** "dark" for use on the night bands */
  tone?: "light" | "dark";
}

/** Circular NATDS emblem (from /logo.png) + NATDS wordmark. */
export function Wordmark({className = "text-[1.15rem]", tone = "light"}: WordmarkProps) {
  const toneClass = tone === "dark" ? "text-snow" : "text-ink";
  return (
    <span aria-hidden="true" className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/brand/emblem.webp" alt="" width={80} height={80} className="h-[2.5em] w-[2.5em]" />
      <span
        className={`font-extrabold leading-none tracking-[-0.02em] ${toneClass}`}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
