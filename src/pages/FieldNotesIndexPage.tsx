import {ArrowUpRight} from "lucide-react";
import {Bi, StaticFooter, StaticHeader} from "@/components/ui/StaticBilingual";
import {BRAND, FIELD_NOTES, waLink} from "@/data";
import {NE_FIELD_NOTES} from "@/locales/ne";

export function FieldNotesIndexPage() {
  const waHref = waLink("Hello NATDS! I'd like to discuss AI training or a workflow pilot for my team.");

  return (
    <div className="min-h-screen bg-snow text-ink">
      <a href="#main-content" className="skip-link">
        <Bi ne="मुख्य सामग्रीमा जानुहोस्" en="Skip to main content" />
      </a>
      <StaticHeader
        links={[
          {href: "/#programs", ne: "तालिम", en: "Programs"},
          {href: "/gallery/", ne: "ग्यालेरी", en: "Gallery"},
          {href: "/verify/", ne: "जाँच", en: "Verify"},
        ]}
      />

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-14 outline-none sm:px-6 lg:py-20">
        <span className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-[0.82rem] font-semibold text-teal">
          <Bi ne={`फिल्ड नोट्स · ${FIELD_NOTES.length} लेखहरू`} en={`Field notes · ${FIELD_NOTES.length} articles`} />
        </span>

        <h1 className="display-md mt-5 max-w-3xl text-[2.35rem] text-ink sm:text-[3.4rem]">
          <Bi ne="नेपाली संस्थाहरूमा AI प्रयोगबारे व्यावहारिक लेखहरू।" en="Practical notes on AI in Nepali organisations." />
        </h1>
        <p className="mt-6 max-w-2xl text-[1.08rem] leading-[1.75] text-ink-2">
          <Bi
            ne="टिमको काममा वास्तवमा फरक ल्याउने कुराहरूबारे छोटो र स्पष्ट लेखन: prompts, रोलआउट बानी, अनुसन्धान विधि र automation को सही प्रयोग।"
            en="Short, honest writing on what actually changes team output: prompts, rollout habits, research workflows, and where automation earns its keep."
          />
        </p>

        <ul className="mt-12 border-t-2 border-ink">
          {FIELD_NOTES.map((note) => {
            const ne = NE_FIELD_NOTES[note.id];
            return (
              <li key={note.id} id={note.id} className="border-b border-line">
                <a
                  href={`/field-notes/${note.slug}.html`}
                  className="group grid min-h-[48px] grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="label sm:col-span-2 sm:pt-1.5">
                    <Bi ne={ne?.date ?? note.date} en={note.date} />
                  </span>
                  <span className="sm:col-span-9">
                    <span className="display-sm block text-[1.28rem] leading-[1.32] text-ink transition-colors group-hover:text-crimson sm:text-[1.45rem]">
                      <Bi ne={ne?.title ?? note.title} en={note.title} />
                    </span>
                    <span className="mt-2 block text-[0.98rem] leading-[1.68] text-ink-2">
                      <Bi ne={ne?.excerpt ?? note.excerpt} en={note.excerpt} />
                    </span>
                    {note.keywords.length > 0 && (
                      <span className="mt-3 flex flex-wrap gap-2">
                        {note.keywords.slice(0, 3).map((kw) => (
                          <span
                            key={kw}
                            className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-[0.78rem] text-ink-2"
                          >
                            {kw}
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="hidden h-6 w-6 justify-self-end text-ink-3 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson sm:col-span-1 sm:block"
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 rounded-[14px] border border-line bg-mist p-7 sm:p-10">
          <h2 className="display-md text-[1.75rem] text-ink sm:text-[2.15rem]">
            <Bi
              ne="आफ्नो टिमका लागि AI तालिम वा workflow pilot योजना गर्दै हुनुहुन्छ?"
              en="Planning AI training or a workflow pilot for your team?"
            />
          </h2>
          <p className="mt-3 max-w-2xl text-[1rem] leading-[1.7] text-ink-2">
            <Bi
              ne="टिमको आकार, क्षेत्र र दोहोरिने एउटा काम WhatsApp मा पठाउनुहोस्, वा तालिम कार्यक्रम हेर्नुहोस्।"
              en="Share your team size, sector and one recurring task on WhatsApp, or explore our training programs."
            />
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              className="btn btn-primary min-h-[46px]"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Bi ne="WhatsApp मा कुरा गर्नुहोस्" en="Message us on WhatsApp" />
            </a>
            <a className="btn btn-outline min-h-[46px]" href="/#programs">
              <Bi ne="तालिम कार्यक्रम हेर्नुहोस्" en="Explore training programs" />
            </a>
          </div>
        </div>
      </main>

      <StaticFooter waHref={waHref} waDisplay={BRAND.whatsappDisplay} />
    </div>
  );
}
