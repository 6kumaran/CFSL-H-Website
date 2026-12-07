"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "../../lib/site-config";

// Opens the visitor's mail app addressed to the laboratory. Replace the body of
// onSubmit with a POST to a server endpoint once one is available, so feedback
// is stored and can be answered within a set time (GIGW Quality #11).
export function FeedbackForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Website feedback: ${f.get("subject")}`);
    const body = encodeURIComponent(`Name: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form className="feedback-form" onSubmit={onSubmit}>
      <p><small>Fields marked * are required.</small></p>
      <label htmlFor="fb-name">Name *</label>
      <input id="fb-name" name="name" type="text" autoComplete="name" required />
      <label htmlFor="fb-email">Email address *</label>
      <input id="fb-email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="fb-subject">Subject *</label>
      <input id="fb-subject" name="subject" type="text" required />
      <label htmlFor="fb-message">Your feedback *</label>
      <textarea id="fb-message" name="message" rows={6} required />
      <button type="submit">Send feedback</button>
      <p role="status" aria-live="polite">{sent ? "Your mail application should now open. Please send the message from there." : ""}</p>
    </form>
  );
}
