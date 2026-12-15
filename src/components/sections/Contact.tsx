import {Check, Copy, Mail} from "lucide-react";
import {FormEvent, useRef, useState} from "react";
import {BRAND, SECTORS, WHATSAPP_LINKS, waLink} from "@/data";

const TEAM_FORMATS = [
  "Individual / 1 person",
  "Small team (2–10 people), on-site Kathmandu",
  "Department (11–25 people), on-site or live online",
  "Organisation-wide (25+ people)",
  "Team outside Kathmandu (Pokhara / nationwide)",
  "Workflow automation pilot",
];

export function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [sector, setSector] = useState("");
  const [teamFormat, setTeamFormat] = useState("");
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const buildMessage = () => {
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
      setCopyStatus("Copied");
      window.setTimeout(() => setCopyStatus(""), 3000);
    } catch {
      setCopyStatus("Copy unavailable — please select text manually");
    }
  };

  const field =
    "mt-2 w-full rounded-[3px] border border-line-dark bg-night-2 px-3.5 py-3 text-[1rem] text-snow placeholder:text-[#9BB9B4] outline-none transition-colors focus:border-glacier";

  return (
    <section id="contact" className="bg-night py-20 text-snow lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-6">
          <h2 className="display text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem]">
            Tell us where the hours go.
          </h2>
          <p className="measure mt-6 text-[1.08rem] text-glacier">
            WhatsApp is the fastest way to reach us. A person on our team replies,
            usually within the hour during Kathmandu working hours.
          </p>

          <a
            href={WHATSAPP_LINKS.general}
            target="_blank"
            rel="noopener noreferrer"
            className="num mt-10 inline-flex min-h-[44px] items-center border-b-[3px] border-crimson pb-1 text-[1.9rem] tracking-[-0.02em] text-snow transition-colors hover:text-glacier sm:text-[2.6rem]"
          >
            {BRAND.whatsappDisplay}
          </a>

          <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <dt className="label !text-glacier/80">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${BRAND.email}`} className="link inline-flex min-h-[44px] items-center text-[1rem] text-snow">
                  {BRAND.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label !text-glacier/80">Office</dt>
              <dd className="mt-1 text-[1rem] text-snow">{BRAND.location}</dd>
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
              className="aspect-[16/10] w-full rounded-[4px] object-cover"
            />
            <figcaption className="mt-3 text-[0.85rem] leading-[1.6] text-glacier">
              A person on our team replies, usually within the hour during Kathmandu working hours.
            </figcaption>
          </figure>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="rounded-[4px] border border-line-dark p-6 sm:p-9 lg:col-span-6">
          <h3 className="display-sm text-[1.4rem]">Send a message</h3>
          <p className="mt-1 text-[0.92rem] text-glacier">
            Opens WhatsApp with your message filled in, or use email / copy below.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="label !text-glacier">Your name *</span>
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
              <span className="label !text-glacier">Organisation</span>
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
              <span className="label !text-glacier">Sector</span>
              <select value={sector} onChange={(e) => setSector(e.target.value)} className={field}>
                <option value="">Choose one</option>
                {SECTORS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="block">
              <span className="label !text-glacier">Team size / format (optional)</span>
              <select value={teamFormat} onChange={(e) => setTeamFormat(e.target.value)} className={field}>
                <option value="">Not sure yet</option>
                {TEAM_FORMATS.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-5 block">
            <span className="label !text-glacier">What do you want help with? *</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="For example: our monthly generation report takes three days to put together."
              className={`${field} resize-none`}
              required
            />
          </label>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary min-h-[44px] w-full justify-center sm:w-auto">
              Send on WhatsApp
            </button>
            <button
              type="button"
              onClick={handleEmailInstead}
              className="btn btn-outline-light min-h-[44px] justify-center"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email instead
            </button>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="btn btn-outline-light min-h-[44px] justify-center"
            >
              {copyStatus === "Copied" ? (
                <Check className="h-4 w-4 text-glacier" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              Copy message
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
