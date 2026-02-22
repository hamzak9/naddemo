"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import CommandSearch from "./CommandSearch";
import NADLogo from "./NADLogo";
import {
    IconSearch, IconShoppingCart, IconMenu2, IconX,
    IconChevronDown, IconPhone
} from "@tabler/icons-react";
import { CATEGORIES, BRANDS } from "@/lib/data";

export default function Navbar() {
    const { count, setIsOpen: setCartOpen } = useCart();
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [megaOpen, setMegaOpen] = useState(false);

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeSearch = useCallback(() => setSearchOpen(false), []);

    return (
        <>
            <CommandSearch isOpen={searchOpen} onClose={closeSearch} />

            <header className="fixed top-0 left-0 right-0 z-30 transition-all duration-200"
                style={{ background: "#0C1A2E", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "none", boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.3)" : "none" }}>

                {/* Info bar */}
                <div className="hidden md:flex items-center justify-between px-6 py-1 text-xs"
                    style={{ background: "#081525", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="flex items-center gap-5 text-slate-400">
                        <a href="tel:9052260408" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <IconPhone size={11} /> 905-226-0408
                        </a>
                        <span>nadiscountauto@hotmail.com</span>
                    </div>
                    <span className="text-yellow-400 font-semibold text-xs">🚚 Free shipping on orders over $75</span>
                </div>

                {/* Main nav */}
                <div className="flex items-center justify-between px-4 md:px-6 h-14 gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center">
                        <NADLogo size={38} variant="full" />
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-0.5 flex-1 ml-6">
                        <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
                            <button className="flex items-center gap-1 px-3 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                                Products
                                <motion.span animate={{ rotate: megaOpen ? 180 : 0 }} transition={{ duration: 0.15 }}>
                                    <IconChevronDown size={12} />
                                </motion.span>
                            </button>
                            <AnimatePresence>
                                {megaOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute top-full left-0 mt-1 rounded-xl min-w-[400px] p-5"
                                        style={{ background: "#fff", border: "1px solid #E2E8F0", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}
                                    >
                                        <div className="grid grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3">Categories</p>
                                                {CATEGORIES.map((cat) => (
                                                    <Link key={cat} href={`/products?category=${encodeURIComponent(cat)}`}
                                                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> {cat}
                                                    </Link>
                                                ))}
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3">Shop by Brand</p>
                                                {BRANDS.map((brand) => (
                                                    <Link key={brand} href={`/products?brand=${brand}`}
                                                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" /> {brand}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {["Brands|/products?brand=all", "Deals|/products?tag=sale", "Contact|#footer"].map((item) => {
                            const [label, href] = item.split("|");
                            return (
                                <Link key={label} href={href}
                                    className={`px-3 py-2 text-sm rounded-lg hover:bg-white/5 transition-colors ${label === "Deals" ? "text-red-400 hover:text-red-300 font-semibold" : "text-slate-300 hover:text-white"}`}>
                                    {label}
                                </Link>
                            );
                        })}
                        <Link href="/admin"
                            className="px-3 py-1.5 text-xs rounded-lg font-bold transition-all hover:opacity-80"
                            style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.3)", color: "#FCA5A5" }}>
                            Admin
                        </Link>
                    </nav>

                    {/* Right */}
                    <div className="flex items-center gap-2">
                        <button onClick={() => setSearchOpen(true)}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-slate-400 hover:text-white transition-colors"
                            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                            <IconSearch size={14} />
                            <span className="hidden sm:inline text-xs">Search parts…</span>
                            <kbd className="hidden sm:inline px-1.5 py-0.5 rounded text-[10px] font-mono" style={{ background: "rgba(255,255,255,0.08)", color: "#94A3B8", border: "1px solid rgba(255,255,255,0.1)" }}>⌘K</kbd>
                        </button>

                        <button onClick={() => setCartOpen(true)}
                            className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                            <IconShoppingCart size={18} />
                            <AnimatePresence>
                                {count > 0 && (
                                    <motion.span key="badge" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center"
                                        style={{ background: "#DC2626" }}>
                                        {count}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>

                        <button onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/5 transition-colors">
                            {mobileOpen ? <IconX size={18} /> : <IconMenu2 size={18} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}
                            className="md:hidden overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", background: "#162032" }}>
                            <div className="px-4 py-3 space-y-0.5">
                                {CATEGORIES.map((cat) => (
                                    <Link key={cat} href={`/products?category=${encodeURIComponent(cat)}`}
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                        {cat}
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    );
}
