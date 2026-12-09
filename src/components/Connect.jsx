/* eslint-disable react/prop-types */
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, PaperPlaneTilt, CheckCircle, WarningCircle, CircleNotch, Copy, Check } from "@phosphor-icons/react";
import { SiGithub, SiLeetcode, SiDevdotto, SiHashnode, SiX, SiInstagram } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

import Section from "./ui/Section";
import { EASE, Reveal } from "../lib/motion";
import { EMAIL, RESUME_URL, SOCIALS } from "../lib/site";

const EMAILJS_SERVICE_ID = "service_nosk5as";
const EMAILJS_TEMPLATE_ID = "template_aeuohlj";
const EMAILJS_PUBLIC_KEY = "Cbd9cT9wFkGdasJv1";

const PROFILES = [
  { name: "GitHub", handle: "@Nevin100", href: SOCIALS.github, Icon: SiGithub },
  { name: "LinkedIn", handle: "@nevinbali1012", href: SOCIALS.linkedin, Icon: FaLinkedin },
  { name: "X", handle: "@nevvv_devvv", href: SOCIALS.x, Icon: SiX },
  { name: "Instagram", handle: "@nevvv_devvvv", href: SOCIALS.instagram, Icon: SiInstagram },
  { name: "LeetCode", handle: "@Nevin_100", href: SOCIALS.leetcode, Icon: SiLeetcode },
  { name: "dev.to", handle: "@nevin100", href: SOCIALS.devto, Icon: SiDevdotto },
  { name: "Hashnode", handle: "nevinbali", href: SOCIALS.hashnode, Icon: SiHashnode },
];

const EMPTY = { name: "", email: "", message: "", github: "", meeting: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(id, value) {
  const v = value.trim();
  if (id === "name" && !v) return "Add your name so I know who is writing.";
  if (id === "email") {
    if (!v) return "Add an email so I can reply.";
    if (!EMAIL_RE.test(v)) return "That email looks incomplete. Check for a missing @ or domain.";
  }
  if (id === "message") {
    if (!v) return "Add a short message about the role or project.";
    if (v.length < 10) return "Add a little more detail, at least 10 characters.";
  }
  return "";
}

function Field({ id, label, hint, type = "text", value, error, onChange, onBlur, required, textarea }) {
  const base =
    "body-6 w-full rounded-xl border bg-base-100 px-3 py-3 text-base-content placeholder:text-base-content/30 transition-colors duration-300 focus:outline-none " +
    (error ? "border-error" : "hairline focus:border-primary");
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="title-4 text-base-content">
        {label}
        {!required && <span className="caption-5 ml-2 text-base-content/40">optional</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={5}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={hint}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete={id === "email" ? "email" : id === "name" ? "name" : "off"}
          className={base}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="caption-2 flex items-center gap-1 text-error">
          <WarningCircle size={14} weight="bold" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function Connect() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [sentTo, setSentTo] = useState("");
  const [copied, setCopied] = useState(false);

  const onChange = (e) => {
    const { id, value } = e.target;
    setForm((f) => ({ ...f, [id]: value }));
    // Clear an error as soon as the field becomes valid.
    if (errors[id] && !validateField(id, value)) setErrors((er) => ({ ...er, [id]: "" }));
  };

  // Validate on blur, not on every keystroke.
  const onBlur = (e) => {
    const { id, value } = e.target;
    setErrors((er) => ({ ...er, [id]: validateField(id, value) }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };
    setErrors(next);
    const firstInvalid = Object.keys(next).find((k) => next[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
          github_id: form.github || "Not provided",
          meeting_link: form.meeting || "Not provided",
        },
        EMAILJS_PUBLIC_KEY
      );
      setSentTo(form.email);
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <Section
      id="contact"
      strong="Let's"
      light="talk"
      index={11}
      shape="ico"
      intro="Building an AI product or hiring for one? Tell me about the role or the problem. I read every message myself."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="surface p-6 shadow-ember lg:p-8">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex min-h-[24rem] flex-col items-start justify-center gap-4"
                role="status"
              >
                <CheckCircle size={40} weight="duotone" className="text-success" />
                <h3 className="heading-5 text-base-content">Message sent</h3>
                <p className="body-3 text-base-content/60">I will reply to {sentTo}.</p>
                <button type="button" onClick={() => setStatus("idle")} className="btn-ghost-ember mt-2">
                  Write another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex flex-col gap-6"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Name" value={form.name} error={errors.name} onChange={onChange} onBlur={onBlur} required />
                  <Field id="email" label="Email" type="email" hint="you@company.com" value={form.email} error={errors.email} onChange={onChange} onBlur={onBlur} required />
                </div>
                <Field id="message" label="Message" textarea value={form.message} error={errors.message} onChange={onChange} onBlur={onBlur} required />
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="github" label="GitHub username" value={form.github} onChange={onChange} />
                  <Field id="meeting" label="Meeting link" type="url" hint="cal.com/you" value={form.meeting} onChange={onChange} />
                </div>

                {status === "error" && (
                  <p role="alert" className="body-6 flex items-start gap-2 rounded-xl border border-error/40 bg-error/10 p-3 text-base-content">
                    <WarningCircle size={18} weight="bold" className="mt-0.5 shrink-0 text-error" />
                    The message did not send. Try again, or email {EMAIL} directly.
                  </p>
                )}

                <button type="submit" disabled={status === "sending"} className="btn-primary-ember self-start disabled:cursor-wait disabled:opacity-70">
                  {status === "sending" ? (
                    <>
                      <CircleNotch size={18} weight="bold" className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Start a conversation
                      <PaperPlaneTilt size={18} weight="bold" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-6">
          <div className="surface p-6">
            <p className="title-4 text-base-content/60">Email</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a href={`mailto:${EMAIL}`} className="title-2 break-all text-base-content hover:text-primary">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-base-300 text-base-content/70 transition-colors duration-300 hover:text-base-content active:scale-[0.98]"
              >
                {copied ? <Check size={16} weight="bold" className="text-success" /> : <Copy size={16} />}
              </button>
            </div>
            <p className="caption-5 mt-2 h-4 text-success" aria-live="polite">{copied ? "Copied to clipboard" : ""}</p>
          </div>

          <div className="surface p-2">
            <p className="title-4 px-4 pb-2 pt-4 text-base-content/60">Elsewhere</p>
            <ul>
              {PROFILES.map(({ name, handle, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-lg px-4 py-3 transition-colors duration-300 hover:bg-base-300"
                  >
                    <Icon size={16} className="text-base-content/60 group-hover:text-primary" aria-hidden />
                    <span className="body-5 text-base-content">{name}</span>
                    <span className="caption-5 ml-auto truncate text-base-content/40">{handle}</span>
                    <ArrowUpRight size={14} className="text-base-content/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost-ember">
            Read my resume
            <ArrowUpRight size={16} weight="bold" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
