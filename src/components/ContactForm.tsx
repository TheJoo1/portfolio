"use client";

import React, { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
    } catch (error: any) {
      setStatus("error");
      setErrorMessage(error.message || "Failed to send message. Please check your internet connection.");
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6 md:p-8 rounded-2xl bg-card text-card-foreground border border-border/40 shadow-xl backdrop-blur-md">
      <h3 className="text-2xl font-bold font-display mb-6 text-foreground">
        Send a Message
      </h3>

      {status === "success" && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-start gap-3 animate-in fade-in zoom-in duration-300">
          <CheckCircle className="w-5 h-5 mt-0.5 shrink-0 text-emerald-400" />
          <div>
            <h4 className="font-bold text-emerald-300">Message Sent Successfully!</h4>
            <p className="text-sm mt-1 text-emerald-400/80">
              Thank you for reaching out, Youssef will get back to you as soon as possible.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-start gap-3 animate-in fade-in zoom-in duration-300">
          <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-rose-400" />
          <div>
            <h4 className="font-bold text-rose-300">Failed to Send Message</h4>
            <p className="text-sm mt-1 text-rose-400/80">{errorMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-foreground/80 mb-2">
            Your Name <span className="text-accent">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={status === "loading"}
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border/80 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition duration-200 disabled:opacity-50 text-foreground"
            suppressHydrationWarning
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-foreground/80 mb-2">
            Email Address <span className="text-accent">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            disabled={status === "loading"}
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border/80 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition duration-200 disabled:opacity-50 text-foreground"
            suppressHydrationWarning
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-semibold text-foreground/80 mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            disabled={status === "loading"}
            value={formData.subject}
            onChange={handleChange}
            placeholder="Interview Opportunity / Collaboration"
            className="w-full px-4 py-3 rounded-lg bg-background border border-border/80 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition duration-200 disabled:opacity-50 text-foreground"
            suppressHydrationWarning
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-foreground/80 mb-2">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            disabled={status === "loading"}
            value={formData.message}
            onChange={handleChange}
            placeholder="Hi Youssef, I would love to talk about..."
            className="w-full px-4 py-3 rounded-lg bg-background border border-border/80 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition duration-200 resize-none disabled:opacity-50 text-foreground"
            suppressHydrationWarning
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-4 px-6 rounded-lg font-bold text-white bg-gradient-accent flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/20 hover:scale-[1.01] active:scale-[0.99] transition duration-200 cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending Message...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
