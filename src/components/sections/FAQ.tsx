import {Plus} from "lucide-react";
import {FAQ_ITEMS} from "@/data";

export function FAQ() {
  return (
    <section id="faq" className="border-t border-line bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="label text-ink-3">Questions teams ask</p>
            <h2 className="display-md mt-3 text-[2.2rem] text-ink sm:text-[3rem]">
              Practical details before you book.
            </h2>
            <p className="measure mt-5 text-[1.02rem] leading-[1.65] text-ink-2">
              Facilitation language, data boundaries, nationwide delivery, certificate verification and how scoping works.
            </p>
          </div>

          <div className="border-t-2 border-ink lg:col-span-7">
            {FAQ_ITEMS.map((item) => (
              <details key={item.id} id={item.id} className="group border-b border-line">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-5 text-left marker:content-none">
                  <span className="display-sm text-[1.12rem] text-ink transition-colors group-hover:text-crimson sm:text-[1.24rem]">
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink transition-transform duration-200 group-open:rotate-45 group-open:border-ink motion-reduce:transition-none"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <div className="pb-6 pr-10 text-[0.98rem] leading-[1.68] text-ink-2">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

