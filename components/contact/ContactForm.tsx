"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    window.setTimeout(() => {
      setStatus("sent");
      window.setTimeout(() => {
        setStatus("idle");
        (e.target as HTMLFormElement).reset();
      }, 2800);
    }, 1200);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your full name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+971 50 000 0000"
          />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="service">Service</label>
        <select id="service" name="service" defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          <option value="digital-marketing">Digital Marketing</option>
          <option value="social-media">Social Media Management</option>
          <option value="web-development">Web Development</option>
          <option value="app-development">App Development</option>
          <option value="whatsapp-automation">WhatsApp Automation</option>
          <option value="consulting">Strategy Consulting</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your project..."
          required
        />
      </div>
      <button
        type="submit"
        className="btn btn--primary"
        style={{ width: "100%", justifyContent: "center" }}
        disabled={status === "sending"}
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Message Sent ✓"
            : "Send Message"}
      </button>
    </form>
  );
}
