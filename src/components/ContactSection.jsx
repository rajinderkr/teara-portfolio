import { useState } from "react";
import { base44 } from "@/api/base44Client";

export default function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // null | "sending" | "sent" | "error"

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    await base44.integrations.Core.SendEmail({
      to: "tearanaprokova@gmail.com",
      subject: `New message from ${form.name}`,
      body: `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    });
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 px-6 border-t border-white/10 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/5f842f6f6_moon-portal-scene-water.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2d1b4e]/60 via-transparent to-[#1a0f2e]/80" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-[#c9a84c] mb-4">Contact</p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
          Let's Create Something Together
        </h2>
        <div className="w-12 h-px bg-[#c9a84c] mx-auto mb-10" />
        <p className="text-white/60 text-lg mb-10">
          Whether you have a brand to build, a story to tell, or a vision that needs a voice — I'm here.
        </p>

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-block border border-[#c9a84c] text-[#c9a84c] px-10 py-4 text-sm tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#0d1a0f] transition-all duration-300"
          >
            Get In Touch
          </button>
        )}

        {showForm && status !== "sent" && (
          <form onSubmit={handleSubmit} className="mt-4 text-left space-y-5">
            <div>
              <label className="block text-xs tracking-widest uppercase text-white/50 mb-2">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a84c] transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-white/50 mb-2">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a84c] transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-white/50 mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a84c] transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <div className="flex gap-4 justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-white/20 text-white/50 px-8 py-3 text-sm tracking-widest uppercase hover:border-white/50 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === "sending"}
                className="border border-[#c9a84c] text-[#c9a84c] px-8 py-3 text-sm tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#0d1a0f] transition-all duration-300 disabled:opacity-50"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        )}

        {status === "sent" && (
          <div className="mt-4 border border-[#c9a84c]/40 px-8 py-6 text-center">
            <p className="font-serif text-2xl text-white mb-2">Thank you.</p>
            <p className="text-white/60 text-sm">Your message has been sent. I'll be in touch soon.</p>
          </div>
        )}

        <p className="text-white/30 text-xs mt-16 tracking-widest">
          © 2026 Teara Naprokova. All rights reserved.
        </p>
      </div>
    </section>
  );
}