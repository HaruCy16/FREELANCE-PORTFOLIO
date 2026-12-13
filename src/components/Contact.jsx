import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaCheck, FaCopy, FaEnvelope, FaPhone, FaPaperPlane } from "react-icons/fa6";
import { contact } from "../data/content.js";
import SocialLinks from "./SocialLinks.jsx";
import { btn, card, container, eyebrow, iconBtn, section, sectionLead } from "./ui.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 50, email: 254, message: 2000 };
const MIN_FILL_MS = 3000; // a real person can't fill the form faster than this

const inputCls =
  "w-full min-h-12 rounded-[10px] border border-line-strong bg-black/25 px-4 py-3 text-base transition-[border-color,box-shadow] duration-200 placeholder:text-[#7c7c86] hover:border-[#4a4a55] focus:border-accent focus:shadow-[0_0_0_4px_rgb(59_130_246/0.2)] focus:outline-none aria-invalid:border-danger";

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (!message.trim()) errors.message = "Enter a message.";
  else if (message.trim().length < 10) errors.message = "Add a little more detail (at least 10 characters).";
  return errors;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email copied" : "Copy email address"}
      className={`${iconBtn} size-9 shrink-0 text-[0.85rem] ${copied ? "text-success" : ""}`}
    >
      {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [config, setConfig] = useState(null);
  const openedAt = useRef(Date.now());
  const honeypot = useRef(null);

  // The EmailJS keys come from the Vercel function at /api/env.
  useEffect(() => {
    fetch("/api/env")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))))
      .then(setConfig)
      .catch((err) => console.warn("Could not load email settings:", err.message));
  }, []);

  const onChange = (e) => {
    let { name, value } = e.target;
    // Letters in any language (so ñ and accents work), spaces, hyphens and apostrophes.
    if (name === "name") value = value.replace(/[^\p{L}\s'-]/gu, "");
    value = value.slice(0, LIMITS[name]);
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    // Spam checks: bots fill the hidden field or submit instantly. Pretend it worked.
    if (honeypot.current?.value || Date.now() - openedAt.current < MIN_FILL_MS) {
      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
      return;
    }
    if (!config) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const clean = {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      };
      await emailjs.send(config.EMAILJS_SERVICE_ID, config.EMAILJS_TEMPLATE_ID, clean, {
        publicKey: config.EMAILJS_PUBLIC_KEY,
        blockHeadless: true, // refuse automated headless browsers
        limitRate: { id: "contact-form", throttle: 30000 }, // one message per 30 seconds per browser
      });
      setStatus("sent");
      setValues({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus(err?.status === 429 ? "throttled" : "error");
    }
  };

  const field = (id) => ({
    id,
    name: id,
    value: values[id],
    onChange,
    className: inputCls,
    maxLength: LIMITS[id],
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <section id="contact" className={`${section} isolate overflow-hidden`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-80 left-1/2 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(59_130_246/0.35),rgb(139_92_246/0.15),transparent)] blur-[40px]"
      />
      <div className={`${container} grid items-start gap-[clamp(2.5rem,6vw,5rem)] lg:grid-cols-2`}>
        <div className="grid gap-8">
          <header data-reveal className="grid justify-items-start gap-3.5">
            <p className={eyebrow}>Contact</p>
            <h2 className="text-[clamp(2.6rem,6vw,4.25rem)] font-bold">
              Let&apos;s work <span className="text-accent-soft">together.</span>
            </h2>
            <p className={sectionLead}>
              Have a website, video or content idea? Send me a message and I&apos;ll get back to you.
            </p>
          </header>

          <ul data-reveal style={{ "--d": 1 }} className="grid gap-3 text-[1.05rem] font-medium">
            <li className="flex items-center gap-3.5 [overflow-wrap:anywhere]">
              <FaEnvelope aria-hidden="true" className="shrink-0 text-muted" />
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-accent-soft">
                {contact.email}
              </a>
              <CopyEmail />
            </li>
            <li className="flex items-center gap-3.5">
              <FaPhone aria-hidden="true" className="shrink-0 text-muted" />
              <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-accent-soft">
                {contact.phone}
              </a>
            </li>
          </ul>

          <div data-reveal style={{ "--d": 2 }}>
            <SocialLinks />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          data-reveal
          style={{ "--d": 1 }}
          className={`${card} grid gap-5 p-[clamp(1.5rem,4vw,2.25rem)]`}
        >
          {/* Hidden from people; bots that fill every field get caught here. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="website">Leave this field empty</label>
            <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <Field id="name" label="Name" error={errors.name}>
            <input type="text" placeholder="Your name" autoComplete="name" {...field("name")} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input type="email" placeholder="you@example.com" autoComplete="email" {...field("email")} />
          </Field>
          <Field id="message" label="Message" error={errors.message}>
            <textarea rows={5} placeholder="Tell me about your project" {...field("message")} />
          </Field>
          <button type="submit" className={`${btn.primary} w-full`} disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"} <FaPaperPlane aria-hidden="true" />
          </button>
          <p
            role="status"
            aria-live="polite"
            className={`min-h-6 text-center text-[0.95rem] ${status === "sent" ? "text-success" : "text-danger"}`}
          >
            {status === "sent" && "Thanks! Your message was sent. I'll reply soon."}
            {status === "error" && `Sorry, the message couldn't be sent. Please email me at ${contact.email}.`}
            {status === "throttled" && "You just sent a message. Please wait a moment before sending another."}
          </p>
        </form>
      </div>
    </section>
  );
}
