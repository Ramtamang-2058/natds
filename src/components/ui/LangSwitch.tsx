import {useLanguage} from "@/i18n";

/** Segmented नेपाली / EN switch for React pages. */
export function LangSwitch({tone = "light"}: {tone?: "light" | "dark"}) {
  const {lang, setLang} = useLanguage();

  const shellClass =
    tone === "dark"
      ? "border-line-dark bg-night-2 text-glacier"
      : "border-line bg-mist text-ink-2";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center rounded-full border p-0.5 text-[0.8rem] font-semibold ${shellClass}`}
    >
      {(
        [
          {id: "ne", label: "नेपाली"},
          {id: "en", label: "EN"},
        ] as const
      ).map((item) => {
        const active = lang === item.id;
        const activeClass =
          tone === "dark" ? "bg-snow text-ink" : "bg-ink text-snow";
        const idleClass =
          tone === "dark" ? "text-glacier hover:text-snow" : "text-ink-2 hover:text-ink";
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setLang(item.id)}
            aria-pressed={active}
            className={`min-h-[34px] rounded-full px-3 py-1 transition-[color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] ${
              active ? activeClass : idleClass
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
