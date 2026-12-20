"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function DashaLayeredParallax() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const slowY = useTransform(smooth, [0, 1], ["6%", "-10%"]);
  const fastY = useTransform(smooth, [0, 1], ["-12%", "14%"]);

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1A211C] selection:bg-[#7F4F3C] selection:text-[#F6F2EA]">
      <header className="sticky top-0 z-50 border-b border-[#1A211C]/10 bg-[#F6F2EA]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">Dasha Tenditna</a>
          <span className="hidden text-[#1A211C]/50 md:block">CAMBRIDGE &amp; LONDON · 10K+ COMMUNITY</span>
          <a href="#enquire" className="border-b border-[#1A211C] pb-0.5">Book Session</a>
        </div>
      </header>

      {/* Asymmetric Layered 3-Speed Parallax Monograph */}
      <section ref={ref} className="overflow-hidden pt-16 pb-28 lg:pt-24">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7F4F3C]">PORTRAIT &amp; DOCUMENTARY · CAMBRIDGE · LONDON</p>
          <h1 className="font-serif mt-4 max-w-4xl text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] font-normal">
            Quiet honesty, photographed between <span className="italic text-[#7F4F3C]">shadow and light</span>.
          </h1>

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
            <motion.figure style={{ y: slowY }} className="lg:col-span-7">
              <img src="/images/hero.jpg" alt="Poetic window-light portrait" className="aspect-[4/3] w-full object-cover shadow-2xl shadow-black/10" />
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#1A211C]/55">
                PLATE 01 — CAMBRIDGE MORNING STUDY
              </figcaption>
            </motion.figure>

            <motion.div style={{ y: fastY }} className="lg:col-span-5 lg:mt-20">
              <div className="bg-white p-3 shadow-2xl shadow-black/10">
                <img src="/images/editorial.jpg" alt="Intimate family documentary session" className="aspect-[4/3] w-full object-cover" />
              </div>
              <p className="mt-6 text-sm leading-[1.85] text-[#1A211C]/75">
                Over 10,000 followers across Instagram and Facebook follow Dasha&apos;s intimate documentary portraits in Cambridge and London — capturing unguarded expression, family warmth, and poetic everyday stillness.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="enquire" className="border-t border-[#1A211C]/12 bg-[#ECE6DB] py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7F4F3C]">DASHA.TENDITNA@GMAIL.COM · @DASHA_TENDITNA</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Inquire for Cambridge or London</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#1A211C] pt-6 text-2xl italic">Thank you, {form.name}. Dasha will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C]" />
              <input type="text" placeholder="Portrait or documentary session details" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#1A211C] bg-[#1A211C] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F6F2EA] transition hover:bg-transparent hover:text-[#1A211C]">Send Note</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
