"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const updateField =
    (field: keyof typeof initialForm) =>
    (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        toast.success(data.message || "Message sent. I will reply soon.");
        setForm(initialForm);
      } else {
        toast.error(data.message || "Message failed to send.");
      }
    } catch {
      toast.error("Message failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="site-label text-current/55">Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={updateField("name")}
            placeholder="Your full name"
            className="site-input"
            autoComplete="name"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="site-label text-current/55">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField("email")}
            placeholder="you@company.com"
            className="site-input"
            autoComplete="email"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="site-label text-current/55">Subject</span>
        <input
          type="text"
          name="subject"
          value={form.subject}
          onChange={updateField("subject")}
          placeholder="Project type or inquiry"
          className="site-input"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="site-label text-current/55">Message</span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={updateField("message")}
          placeholder="Tell me about your project, timeline, and goals."
          className="site-input resize-none"
        />
      </label>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-background transition-all hover:bg-[#c9a15a] hover:text-[#0d0d0c] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Send Message
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
