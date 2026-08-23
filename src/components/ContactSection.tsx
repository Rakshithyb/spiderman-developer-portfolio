"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", message: "" });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen bg-transparent text-[#F5F5F5] py-24 md:py-32 px-6 md:px-16 overflow-hidden flex flex-col justify-center select-none"
    >
      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center space-y-8">

        {/* Eyebrow Badge */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#FF3B30] font-black">
            [ ENCRYPTED CHANNEL ]
          </span>
        </div>

        {/* Main Section Header */}
        <div className="flex flex-col items-center space-y-1">
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none drop-shadow-[0_4px_30px_rgba(56,189,248,0.35)]">
            Let&apos;s
          </h2>
          <span className="font-serif italic text-5xl md:text-7xl lg:text-8xl text-[#FF3B30] tracking-tight leading-none drop-shadow-[0_4px_30px_rgba(255,59,48,0.5)]">
            Connect
          </span>
        </div>

        {/* Intro Subtitle */}
        <p className="font-sans text-sm md:text-base text-sky-100 max-w-xl leading-relaxed font-normal">
          Whether you have a groundbreaking tech vision, a complex application to build, or just want to talk shop—my inbox is always open. Let&apos;s collaborate and architect the digital tools of tomorrow.
        </p>

        {/* Contact Form */}
        {submitted ? (
          <div className="w-full max-w-xl p-8 rounded-3xl bg-[#071938]/90 border border-emerald-500/50 backdrop-blur-xl flex flex-col items-center space-y-3 shadow-[0_0_35px_rgba(16,185,129,0.3)]">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
            <h3 className="font-display text-2xl font-bold text-white">TRANSMISSION RECEIVED</h3>
            <p className="font-mono text-xs text-sky-200">
              Thank you for reaching out. I will respond to your query shortly.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-xl flex flex-col space-y-4 pt-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-2xl bg-[#071938]/85 border border-sky-400/35 text-white placeholder-sky-200/60 font-sans text-sm focus:outline-none focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] transition-all backdrop-blur-md"
              />
              <input
                type="email"
                placeholder="Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                required
                className="w-full px-5 py-4 rounded-2xl bg-[#071938]/85 border border-sky-400/35 text-white placeholder-sky-200/60 font-sans text-sm focus:outline-none focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] transition-all backdrop-blur-md"
              />
            </div>

            <textarea
              rows={4}
              placeholder="Message"
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              required
              className="w-full px-5 py-4 rounded-2xl bg-[#071938]/85 border border-sky-400/35 text-white placeholder-sky-200/60 font-sans text-sm focus:outline-none focus:border-[#FF3B30] focus:ring-1 focus:ring-[#FF3B30] transition-all backdrop-blur-md resize-none"
            />

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#041026] border border-[#FF3B30] text-white hover:bg-[#FF3B30] font-mono text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_25px_rgba(255,59,48,0.35)] hover:shadow-[0_0_45px_rgba(255,59,48,0.75)] cursor-pointer"
              >
                <span>TRANSMIT MESSAGE</span>
                <Send className="w-4 h-4 text-[#FF3B30] group-hover:text-white transition-colors" />
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
}
