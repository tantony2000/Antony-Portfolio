"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck, Copy, LoaderCircle, Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import {
  emailDraft,
  messageText,
  limits,
  validateContact,
  type Errors,
  type FieldName,
} from "@/lib/contact";

const fields = Object.keys(limits) as FieldName[];
type State = "idle" | "loading" | "success" | "draft" | "error" | "copied" | "manual";
export function ContactForm({ direct }: { direct: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const [draft, setDraft] = useState("");
  const [plainText, setPlainText] = useState("");
  async function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "loading") return;
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const { data, valid, errors } = validateContact(raw);
    setErrors(errors);
    setNotice("");
    if (!valid) {
      setState("idle");
      const first = fields.find((f) => errors[f]);
      if (first) form.querySelector<HTMLElement>("#field-" + first)?.focus();
      return;
    }
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "copy") {
      const text = messageText(profile.email, data);
      setPlainText(text);
      try {
        await navigator.clipboard.writeText(text);
        setState("copied");
      } catch {
        setState("manual");
      }
      return;
    }
    const url = emailDraft(profile.email, data);
    setDraft(url);
    if (!direct) {
      setState("draft");
      window.location.href = url;
      return;
    }
    setState("loading");
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: raw.website }),
        signal: AbortSignal.timeout(12000),
      });
      const reply = await response.json();
      if (response.ok && reply.ok === true) {
        setState("success");
        setDraft("");
        form.reset();
      } else {
        setErrors(reply.errors || {});
        setState("error");
        setNotice(reply.error || "Could not send this message.");
      }
    } catch {
      setState("error");
      setNotice("I couldn’t confirm delivery. Your message is still here.");
    }
  }

  return (
    <form className="contact-form" method="post" noValidate onSubmit={handle}>
      <noscript>
        <p>
          To contact me without JavaScript, email{" "}
          <a className="text-link" href={"mailto:" + profile.email}>
            {profile.email}
          </a>
          .
        </p>
      </noscript>
      {fields.map((name) => {
        const attrs = {
          id: "field-" + name,
          name,
          required: true,
          maxLength: limits[name],
          readOnly: state === "loading",
          "aria-invalid": !!errors[name],
          "aria-describedby": errors[name] ? "error-" + name : undefined,
          onChange: () => {
            if (state !== "idle") setState("idle");
            if (errors[name]) setErrors({ ...errors, [name]: undefined });
          },
        };
        return (
          <div key={name} className={"field field-" + name}>
            <label htmlFor={attrs.id}>
              {name === "name"
                ? "Your name"
                : name === "email"
                  ? "Email address"
                  : name === "subject"
                    ? "Subject"
                    : "Message"}
            </label>
            {name === "message" ? (
              <textarea {...attrs} rows={6} minLength={10} />
            ) : (
              <input
                {...attrs}
                type={name === "email" ? "email" : "text"}
                autoComplete={name === "subject" ? "off" : name}
              />
            )}
            {errors[name] && (
              <span className="field-error" id={"error-" + name}>
                {errors[name]}
              </span>
            )}
          </div>
        );
      })}
      <input
        tabIndex={-1}
        aria-hidden="true"
        name="website"
        autoComplete="off"
        className="trap"
        aria-label="Leave empty"
      />
      <div className="form-end">
        {!direct && (
          <p className="draft-hint">Opens a draft in your email app for you to review and send.</p>
        )}
        <button type="submit" className="button primary" disabled={state === "loading"}>
          {state === "loading" ? (
            <>
              <LoaderCircle className="animate-spin" /> Sending…
            </>
          ) : direct ? (
            <>
              <Send /> Send message
            </>
          ) : (
            <>
              <Mail /> Open email draft
            </>
          )}
        </button>
        {(!direct || ["error", "manual", "copied"].includes(state)) && (
          <button type="submit" className="copy-draft text-link" value="copy">
            <Copy size={16} aria-hidden="true" /> Copy message
          </button>
        )}
        <div role="status" aria-live="polite">
          {state === "copied" && (
            <p className="success">
              <CircleCheck size={18} aria-hidden="true" /> Message copied. Paste it into your email app
              to send.
            </p>
          )}
          {state === "manual" && (
            <div className="field">
              <label htmlFor="copy-message">
                Select and copy the draft below, then paste it into your email app.
              </label>
              <textarea
                id="copy-message"
                readOnly
                rows={7}
                value={plainText}
                onFocus={(e) => e.currentTarget.select()}
              />
            </div>
          )}
          {state === "success" && (
            <p className="success">
              <CircleCheck size={18} /> Thanks. Your message was accepted for delivery.
            </p>
          )}
          {state === "draft" && (
            <p>
              Send the draft in your email app. If it didn’t open, email{" "}
              <a className="text-link" href={draft}>
                {profile.email}
              </a>
              .
            </p>
          )}
          {state === "error" && (
            <p className="field-error">
              {notice}{" "}
              <a className="text-link" href={draft}>
                Open an email draft
              </a>
            </p>
          )}
          {state === "idle" && Object.values(errors).some(Boolean) && (
            <span className="sr-only">Please correct the marked fields.</span>
          )}
        </div>
      </div>
    </form>
  );
}
