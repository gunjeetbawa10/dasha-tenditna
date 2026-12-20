"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function DashaTenditnaHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["40vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["56vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.2, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });
  const lx = useTransform(ss, [0.05, 0.52], [-240, 0]);
  const lr = useTransform(ss, [0.05, 0.52], [-13, 0]);
  const rx = useTransform(ss, [0.05, 0.52], [240, 0]);
  const rr = useTransform(ss, [0.05, 0.52], [13, 0]);

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1A211C]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Dasha Tenditna</a>
          <a href="#enquire" className="underline underline-offset-4">Cambridge &amp; London</a>
        </div>
      </header>

      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#7F4F3C]">PORTRAIT &amp; DOCUMENTARY · CAMBRIDGE &amp; LONDON</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Dasha Tenditna</h1>
          </motion.div>

          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-[#1A211C] shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/hero.jpg" alt="Poetic documentary portrait" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 text-[#F6F2EA] lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6C5B5]">INTIMATE PORTRAITURE &amp; HUMAN STORIES</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Quiet honesty in every frame.</p>
            </motion.div>
          </motion.div>

          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-[#1A211C]/55">
            SCROLL TO EXPAND ↓
          </motion.p>
        </div>
      </section>

      <section ref={scRef} className="overflow-hidden border-y border-[#1A211C]/12 bg-[#ECE6DB] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#7F4F3C]">@DASHA_TENDITNA · 10K+ COMMUNITY</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Documentary &amp; Portrait Series</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <motion.div style={{ x: lx, rotate: lr }} className="bg-white p-3 shadow-2xl shadow-black/10">
              <img src="/images/hero.jpg" alt="Window shadow portrait" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#1A211C]/60">01 / INTIMATE PORTRAITURE</p>
            </motion.div>
            <motion.div style={{ x: rx, rotate: rr }} className="bg-white p-3 shadow-2xl shadow-black/10">
              <img src="/images/editorial.jpg" alt="Warm family documentary session" className="aspect-[4/3] w-full object-cover" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#1A211C]/60">02 / FAMILY &amp; LIFE DOCUMENTARY</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="enquire" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7F4F3C]">DASHA.TENDITNA@GMAIL.COM · CAMBRIDGE &amp; LONDON</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Book a Portrait Session</h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#1A211C] pt-6 text-2xl italic">Thank you, {form.name}. Dasha will reply to {form.email} shortly.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C]" />
              <input type="text" placeholder="Tell Dasha about your session" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="border-b border-[#1A211C]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#7F4F3C] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#1A211C] bg-[#1A211C] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F6F2EA] transition hover:bg-transparent hover:text-[#1A211C]">Send Note</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
