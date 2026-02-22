"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import VehicleSelector from "@/components/VehicleSelector";
import ProductGrid from "@/components/ProductGrid";
import type { YMMFilter } from "@/lib/types";
import { PRODUCTS, getFeaturedProducts, getProductsByYMM } from "@/lib/data";
import { IconShieldCheck, IconTruck, IconRefresh, IconStar, IconArrowRight, IconBolt, IconTag, IconBrandInstagram, IconBrandFacebook } from "@tabler/icons-react";

const TRUST_ITEMS = [
  { icon: IconTruck, title: "Free Shipping", body: "On orders over $75" },
  { icon: IconRefresh, title: "Easy Returns", body: "7-day hassle-free policy" },
  { icon: IconShieldCheck, title: "Aftermarket Specialists", body: "Quality parts, trade pricing" },
  { icon: IconStar, title: "Trusted Since 2010", body: "Serving the GTA & Canada" },
];

const REVIEWS = [
  { name: "Kenn Broas", rating: 5, date: "Google Review", text: "I came across N.A. Autoparts through Facebook Marketplace and decided to give them a try — and honestly, I'm really glad I did. The staff were welcoming, knowledgeable, and straight to the point. What really stood out to me was their honesty. They don't try to push unnecessary products — they take the time to explain what's actually needed and why. That level of transparency really builds trust." },
  { name: "Jay Patel", rating: 5, date: "Google Review", text: "Haroon and Bilal are genuinely kind people. I had my rotors, brake pads, and control arms replaced here. The prices are very reasonable and the quality of work is top-notch. Both brothers went above and beyond when it comes to customer service. They even delivered the car to my workplace. I would genuinely recommend everyone to go there." },
  { name: "Review Guy", rating: 5, date: "Google Review", text: "I promise you nobody can beat their prices on parts. These guys are honest & reliable and sell only the best parts your car deserves. I've bought my parts and brake pads for my Chrysler 300c and nobody can beat their prices. A MUST go place." },
  { name: "Idan Pom", rating: 5, date: "Google Review", text: "Bilal is amazing!!! Always giving me the best prices, from the first order he already surprised me with the pricing. He has been very responsive and gets me parts same day or next day every time! I don't go to any other parts place now." },
];

const CATEGORIES = [
  { label: "Rotors", img: "/cat-rotors.png", category: "Rotors" },
  { label: "Non-Coated Rotors", img: "/noncoatedrotors.jpg", category: "Rotor Non-Coated" },
  { label: "Ceramic Pads", img: "/ceramicbrakepads.png", category: "Brake Ceramic Pads" },
  { label: "Axle Shafts", img: "/axleshafts.jpg", category: "Axle Shafts" },
  { label: "Filters", img: "/filters.jpg", category: "Filters" },
];

export default function HomePage() {
  const [ymmProducts, setYmmProducts] = useState<typeof PRODUCTS | null>(null);
  const featured = getFeaturedProducts().slice(0, 8);

  const handleYMM = (ymm: YMMFilter) => {
    if (ymm.year && ymm.make && ymm.model) setYmmProducts(getProductsByYMM(ymm.year, ymm.make, ymm.model));
    else setYmmProducts(null);
  };

  return (
    <>
      {/* ──── Hero ──── */}
      <section style={{ background: "linear-gradient(135deg,#0C1A2E 0%,#162032 55%,#1a2947 100%)", position: "relative", overflow: "hidden" }}>
        {/* Grid decoration */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        {/* Red glow */}
        <div style={{ position: "absolute", top: -200, right: -100, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(220,38,38,.12) 0%,transparent 70%)", pointerEvents: "none" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Left — copy */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
                style={{ background: "rgba(220,38,38,.12)", border: "1px solid rgba(220,38,38,.25)" }}>
                <IconBolt size={11} style={{ color: "#FCA5A5" }} fill="currentColor" />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#FCA5A5" }}>OEM-Quality · Canada-Wide Shipping</span>
              </div>

              <h1 className="font-black leading-tight mb-5" style={{ fontSize: "clamp(2rem,4vw,3.25rem)", color: "#fff" }}>
                Professional<br />
                <span style={{ color: "#EF4444" }}>Auto Parts</span><br />
                at Trade Pricing.
              </h1>

              <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: "#94A3B8" }}>
                Brake rotors, ceramic pads, axle shafts &amp; filters for Honda, Toyota &amp; Mazda.
                500+ SKUs. Ships Canada-wide.
              </p>

              {/* Stats */}
              <div className="flex items-center gap-8 mb-10">
                {[["500+", "Part Numbers"], ["0", "Orders Shipped"], ["10+", "Brands"]].map(([val, lbl]) => (
                  <div key={lbl}>
                    <p className="text-2xl font-black font-mono text-white">{val}</p>
                    <p className="text-xs uppercase tracking-wider font-bold" style={{ color: "#475569" }}>{lbl}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg,#DC2626,#B91C1C)", boxShadow: "0 4px 20px rgba(220,38,38,.35)" }}>
                  Shop All Parts <IconArrowRight size={15} />
                </Link>
                <Link href="/products?tag=sale"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.15)", color: "#e2e8f0" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
                  View Deals
                </Link>
              </div>
            </motion.div>

            {/* Right — YMM */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <VehicleSelector onFilter={handleYMM} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──── Trust Strip ──── */}
      <section style={{ background: "#fff", borderBottom: "1px solid #E2E8F0" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#FEE2E2", border: "1px solid #FECACA" }}>
                <Icon size={16} style={{ color: "#DC2626" }} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">{title}</p>
                <p className="text-xs text-slate-500">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ──── YMM results ──── */}
      {ymmProducts !== null && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-black text-slate-900">
              {ymmProducts.length > 0 ? `${ymmProducts.length} compatible parts found` : "No parts found for this vehicle"}
            </h2>
            <button onClick={() => setYmmProducts(null)} className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">Clear ×</button>
          </div>
          <ProductGrid products={ymmProducts} />
        </section>
      )}

      {/* ──── Featured ──── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Top Sellers</h2>
            <p className="text-slate-500 text-sm mt-0.5">Most popular parts this month</p>
          </div>
          <Link href="/products" className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:underline" style={{ color: "#DC2626" }}>
            View all <IconArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* ──── Categories ──── */}
      <section style={{ background: "#F8FAFC", borderTop: "1px solid #E2E8F0", borderBottom: "1px solid #E2E8F0" }} className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-black text-slate-900">Shop by Category</h2>
            <IconTag size={18} className="text-slate-400" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {CATEGORIES.map((c) => (
              <Link key={c.label} href={`/products?category=${encodeURIComponent(c.category)}`}
                className="group relative h-40 rounded-xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg block"
                style={{ background: "#fff", border: "1px solid #E2E8F0" }}>

                {/* Background Image */}
                <div className="absolute inset-0 bg-white p-2 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.img}
                    alt={c.label}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Overlay & Text */}
                <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent">
                  <span className="text-sm font-bold text-white leading-tight shadow-sm">{c.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ──── Testimonials ──── */}
      <section className="py-16" style={{ background: "#fff" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-3"
                style={{ background: "#FEE2E2", border: "1px solid #FECACA" }}>
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#DC2626" }}>Google Reviews</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900">What Customers Say</h2>
              <p className="text-slate-500 text-sm mt-1">Real reviews from real customers across the GTA</p>
            </div>
            {/* Overall rating */}
            <div className="flex items-center gap-3 px-5 py-3 rounded-2xl" style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
              <div>
                <p className="text-3xl font-black text-slate-900 font-mono leading-none">5.0</p>
                <div className="flex gap-0.5 mt-1">
                  {[...Array(5)].map((_, i) => <IconStar key={i} size={12} fill="#F59E0B" style={{ color: "#F59E0B" }} />)}
                </div>
              </div>
              <div style={{ borderLeft: "1px solid #E2E8F0", paddingLeft: 12 }}>
                <p className="text-xs font-bold text-slate-700">Google Rating</p>
                <a href="https://share.google/TquX3mQ57rGUKXA4Y" target="_blank" rel="noopener noreferrer"
                  className="text-xs font-semibold hover:underline" style={{ color: "#DC2626" }}>
                  See all reviews →
                </a>
              </div>
            </div>
          </div>

          {/* Review cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REVIEWS.map((r) => (
              <div key={r.name} className="flex flex-col p-5 rounded-2xl"
                style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[...Array(r.rating)].map((_, i) => <IconStar key={i} size={13} fill="#F59E0B" style={{ color: "#F59E0B" }} />)}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed flex-1">&ldquo;{r.text}&rdquo;</p>
                <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: "1px solid #E2E8F0" }}>
                  <p className="text-xs font-bold text-slate-900">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Social follow strip */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <p className="text-sm font-semibold text-slate-500">Follow us for deals &amp; updates</p>
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/nadiscount/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all hover:opacity-80"
                style={{ background: "linear-gradient(135deg,#833AB4,#FD1D1D,#F77737)", color: "#fff" }}>
                <IconBrandInstagram size={16} /> @nadiscount
              </a>
              <a href="https://www.facebook.com/Nadiscountauto/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all hover:opacity-80"
                style={{ background: "#1877F2", color: "#fff" }}>
                <IconBrandFacebook size={16} /> NADiscountAuto
              </a>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}
