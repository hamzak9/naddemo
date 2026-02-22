"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { searchProducts } from "@/lib/data";
import type { Product } from "@/lib/types";
import { IconSearch, IconX, IconArrowRight } from "@tabler/icons-react";
import { useRouter } from "next/navigation";

export default function CommandSearch({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Product[]>([]);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    useEffect(() => {
        if (isOpen) { setQuery(""); setResults([]); setSelectedIdx(0); setTimeout(() => inputRef.current?.focus(), 50); }
    }, [isOpen]);

    useEffect(() => {
        if (query.trim().length >= 2) { setResults(searchProducts(query).slice(0, 8)); setSelectedIdx(0); }
        else setResults([]);
    }, [query]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") { onClose(); return; }
        if (e.key === "ArrowDown") setSelectedIdx((i) => Math.min(i + 1, results.length - 1));
        if (e.key === "ArrowUp") setSelectedIdx((i) => Math.max(i - 1, 0));
        if (e.key === "Enter" && results[selectedIdx]) {
            router.push(`/products?q=${encodeURIComponent(results[selectedIdx].name)}`); onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center" style={{ paddingTop: "15vh" }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0" style={{ background: "rgba(15,23,42,0.6)", backdropFilter: "blur(6px)" }}
                onClick={onClose} />
            <motion.div initial={{ opacity: 0, scale: 0.96, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.15 }}
                className="relative w-full max-w-xl overflow-hidden rounded-2xl"
                style={{ background: "#fff", border: "1px solid #E2E8F0", boxShadow: "0 24px 80px rgba(0,0,0,0.2)" }}
                onKeyDown={handleKeyDown}>
                {/* Input */}
                <div className="flex items-center gap-3 px-4 py-3.5" style={{ borderBottom: "1px solid #F1F5F9" }}>
                    <IconSearch size={16} className="text-slate-400 flex-shrink-0" />
                    <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by part number, SKU, or vehicle…"
                        className="flex-1 text-sm text-slate-900 placeholder-slate-400 outline-none bg-transparent" />
                    <div className="flex items-center gap-2">
                        {query && <button onClick={() => setQuery("")} className="text-slate-300 hover:text-slate-500 transition-colors"><IconX size={14} /></button>}
                        <kbd className="px-1.5 py-0.5 rounded text-xs font-mono" style={{ background: "#F1F5F9", color: "#94A3B8", border: "1px solid #E2E8F0" }}>ESC</kbd>
                    </div>
                </div>

                {/* Results */}
                <AnimatePresence>
                    {results.length > 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-2 max-h-80 overflow-y-auto">
                            {results.map((product, i) => {
                                const price = product.salePrice ?? product.price;
                                return (
                                    <button key={product.id}
                                        onClick={() => { router.push(`/products?q=${encodeURIComponent(product.name)}`); onClose(); }}
                                        className="w-full text-left flex items-center gap-3 px-4 py-2.5 transition-colors"
                                        style={{ background: i === selectedIdx ? "#FEF2F2" : "transparent" }}>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-slate-900 truncate">{product.shortName}</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="part-number">#{product.sku}</span>
                                                <span className="text-xs text-slate-300">·</span>
                                                <span className="text-xs text-slate-500">{product.category}</span>
                                            </div>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            {product.salePrice && <p className="text-xs text-slate-400 line-through font-mono">${product.price}</p>}
                                            <p className="text-sm font-black font-mono text-slate-900">${price.toFixed(2)}</p>
                                        </div>
                                        {i === selectedIdx && <IconArrowRight size={13} style={{ color: "#DC2626", flexShrink: 0 }} />}
                                    </button>
                                );
                            })}
                            <div className="px-4 py-2.5" style={{ borderTop: "1px solid #F1F5F9" }}>
                                <button onClick={() => { router.push(`/products?q=${encodeURIComponent(query)}`); onClose(); }}
                                    className="text-xs font-medium transition-colors hover:underline" style={{ color: "#DC2626" }}>
                                    See all results for &ldquo;{query}&rdquo; →
                                </button>
                            </div>
                        </motion.div>
                    )}
                    {query.length >= 2 && results.length === 0 && (
                        <div className="py-10 text-center">
                            <p className="text-sm font-medium text-slate-600">No parts found for &ldquo;{query}&rdquo;</p>
                            <p className="text-xs text-slate-400 mt-1">Try a SKU, make, or category</p>
                        </div>
                    )}
                    {query.length < 2 && (
                        <div className="px-4 py-5">
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Quick Search</p>
                            <div className="flex flex-wrap gap-2">
                                {["Rotors", "Brake Pads", "Honda", "Toyota", "Mazda", "Axle Shafts"].map((s) => (
                                    <button key={s} onClick={() => setQuery(s)}
                                        className="px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:text-slate-900 transition-colors"
                                        style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
