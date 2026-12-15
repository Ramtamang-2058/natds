import {Check, Copy, Mail} from "lucide-react";
import {FormEvent, useRef, useState} from "react";
import {BRAND, SECTORS, WHATSAPP_LINKS, waLink} from "@/data";
import {pick, useLanguage} from "@/i18n";
import {NE_SECTORS, NE_UI} from "@/locales/ne";

const TEAM_FORMATS = [
  {en: "Individual / 1 person", ne: "व्यक्तिगत / १ जना"},
  {en: "Small team (2–10 people), on-site Kathmandu", ne: "सानो टिम (२–१० जना), काठमाडौँ अनसाइट"},
  {en: "Department (11–25 people), on-site or live online", ne: "विभाग (११–२५ जना), अनसाइट वा लाइभ अनलाइन"},
  {en: "Organisation-wide (25+ people)", ne: "संस्थागत (२५+ जना)"},
  {en: "Team outside Kathmandu (Pokhara / nationwide)", ne: "काठमाडौँ बाहिर (पोखरा / नेपालभर)"},
  {en: "Workflow automation pilot", ne: "Workflow automation pilot"},
];

export function Contact() {
  const {lang} = useLanguage();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [sector, setSector] = useState("");
  const [teamFormat, setTeamFormat] = useState("");
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const buildMessage = () => {
    if (lang === "ne") {
      const parts = [
        `नमस्ते NATDS! मेरो नाम ${name.trim()} हो।`,
        org.trim() && `संस्था: ${org.trim()}।`,
        sector && `क्षेत्र: ${sector}।`,
        teamFormat && `टिमको आकार / ढाँचा: ${teamFormat}।`,
        message.trim(),
      ].filter(Boolean);
      return parts.join(" ");
    }
    const parts = [
      `Hello NATDS! My name is ${name.trim()}.`,
      org.trim() && `I'm with ${org.trim()}.`,
      sector && `Sector: ${sector}.`,
      teamFormat && `Team size / format: ${teamFormat}.`,
      message.trim(),
    ].filter(Boolean);
    return parts.join(" ");
  };

  const validateForm = () => {
    const form = formRef.current;
    if (!form) return false;
    return form.reportValidity();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    window.open(waLink(buildMessage()), "_blank", "noopener,noreferrer");
  };

  const handleEmailInstead = () => {
    if (!validateForm()) return;
    const subjectParts = ["NATDS enquiry", sector || org.trim()].filter(Boolean);
    const subject = encodeURIComponent(subjectParts.join(" — "));
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    if (!validateForm()) return;
    const text = buildMessage();
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopyStatus(pick(lang, NE_UI.contactCopied, "Copied"));
      window.setTimeout(() => setCopyStatus(""), 3000);
    } catch {
      setCopyStatus("Copy unavailable — please select text manually");
    }
  };

  const field =
    "mt-2 w-full rounded-[8px] border border-line-dark bg-night-2 px-3.5 py-3 text-[1rem] text-snow placeholder:text-glacier-muted outline-none transition-colors focus:border-glacier";

  return (
    <section id="contact" className="bg-night py-20 text-snow lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="display text-[2.45rem] sm:text-[3.4rem] lg:text-[4rem]">
            {pick(lang, NE_UI.contactTitle, "Tell us where the hours go.")}
          </h2>
          <p className="measure mt-6 text-[1.06rem] leading-[1.7] text-glacier">
            {pick(
              lang,
              NE_UI.contactSub,
              "WhatsApp is the fastest way to reach us. A person on our team replies, usually within the hour during Kathmandu working hours."
            )}
          </p>

          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="num mt-10 inline-flex min-h-[44px] items-center border-b-[3px] border-crimson pb-1 text-[1.9rem] tracking-[-0.02em] text-snow transition-colors hover:text-glacier sm:text-[2.5rem]"
          >
            {BRAND.whatsappDisplay}
          </a>

          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-[0.82rem] font-semibold text-glacier-muted">
                {pick(lang, NE_UI.contactEmail, "Email")}
              </dt>
              <dd className="mt-1">
                <a href={`mailto:${BRAND.email}`} className="link inline-flex min-h-[44px] items-center text-[1rem] text-snow">
                  {BRAND.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.82rem] font-semibold text-glacier-muted">
                {pick(lang, NE_UI.contactOffice, "Office")}
              </dt>
              <dd className="mt-1 text-[1rem] text-snow">
                {pick(lang, "काठमाडौँ, नेपाल", BRAND.location)}
              </dd>
            </div>
          </dl>

          <figure className="mt-10 max-w-md">
            <img
              src="/images/field-notes/ai-prompts-for-managers/campaign-still.jpg"
              alt="The NATDS contact person"
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-[10px] object-cover"
            />
            <figcaption className="mt-3 text-[0.85rem] leading-[1.6] text-glacier">
              {pick(
                lang,
                NE_UI.contactCaption,
                "A person on our team replies, usually within the hour during Kathmandu working hours."
              )}
            </figcaption>
          </figure>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="rounded-[14px] border border-line-dark bg-night-2/50 p-6 sm:p-9 lg:col-span-6">
          <h3 className="display-sm text-[1.4rem] text-snow">
            {pick(lang, NE_UI.contactFormTitle, "Send a message")}
          </h3>
          <p className="mt-1.5 text-[0.92rem] text-glacier">
            {pick(
              lang,
              NE_UI.contactFormSub,
              "Opens WhatsApp with your message filled in, or use email / copy below."
            )}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[0.84rem] font-semibold text-glacier">
                {pick(lang, NE_UI.contactName, "Your name *")}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className={field}
                required
              />
            </label>
            <label className="block">
              <span className="text-[0.84rem] font-semibold text-glacier">
                {pick(lang, NE_UI.contactOrg, "Organisation")}
              </span>
              <input
                type="text"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                autoComplete="organization"
                className={field}
              />
            </label>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[0.84rem] font-semibold text-glacier">
                {pick(lang, NE_UI.contactSector, "Sector")}
              </span>
              <select value={sector} onChange={(e) => setSector(e.target.value)} className={field}>
                <option value="">{pick(lang, NE_UI.contactChoose, "Choose one")}</option>
                {SECTORS.map((s) => {
                  const label = pick(lang, NE_SECTORS[s.id]?.name ?? s.name, s.name);
                  return (
                    <option key={s.id} value={label}>
                      {label}
                    </option>
                  );
                })}
                <option value={pick(lang, NE_UI.contactOther, "Other")}>
                  {pick(lang, NE_UI.contactOther, "Other")}
                </option>
              </select>
            </label>

            <label className="block">
              <span className="text-[0.84rem] font-semibold text-glacier">
                {pick(lang, NE_UI.contactTeamSize, "Team size / format (optional)")}
              </span>
              <select value={teamFormat} onChange={(e) => setTeamFormat(e.target.value)} className={field}>
                <option value="">{pick(lang, NE_UI.contactNotSure, "Not sure yet")}</option>
                {TEAM_FORMATS.map((fmt) => {
                  const val = pick(lang, fmt.ne, fmt.en);
                  return (
                    <option key={fmt.en} value={val}>
                      {val}
                    </option>
                  );
                })}
              </select>
            </label>
          </div>

          <label className="mt-5 block">
            <span className="text-[0.84rem] font-semibold text-glacier">
              {pick(lang, NE_UI.contactHelp, "What do you want help with? *")}
            </span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder={pick(
                lang,
                NE_UI.contactPlaceholder,
                "For example: our monthly generation report takes three days to put together."
              )}
              className={`${field} resize-none`}
              required
            />
          </label>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary min-h-[46px] w-full justify-center sm:w-auto">
              {pick(lang, NE_UI.contactSendWa, "Send on WhatsApp")}
            </button>
            <button
              type="button"
              onClick={handleEmailInstead}
              className="btn btn-outline-light min-h-[46px] justify-center"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {pick(lang, NE_UI.contactEmailBtn, "Email instead")}
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="btn btn-outline-light min-h-[46px] justify-center"
            >
              {copyStatus ? (
                <Check className="h-4 w-4 text-glacier" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              {pick(lang, NE_UI.contactCopyBtn, "Copy message")}
            </button>
            <span
              role="status"
              aria-live="polite"
              className="min-h-[1.25rem] text-[0.88rem] font-semibold text-glacier"
            >
              {copyStatus}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
