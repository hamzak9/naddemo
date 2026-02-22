"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { IconShoppingCart, IconStar, IconTag, IconCheck } from "@tabler/icons-react";

export default function ProductCard({ product }: { product: Product }) {
    const { addItem } = useCart();
    const [added, setAdded] = useState(false);

    const price = product.salePrice ?? product.price;
    const hasSale = !!product.salePrice;
    const discount = hasSale ? Math.round(((product.price - product.salePrice!) / product.price) * 100) : 0;
    const fitmentTags = Array.from(new Set(product.compatibility.map((c) => `${c.make} ${c.model}`))).slice(0, 2);
    const years = product.compatibility.map((c) => c.year);
    const yearRange = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : null;

    const handleAdd = () => {
        addItem(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    return (
        <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col overflow-hidden rounded-xl bg-white"
            style={{ border: "1px solid #E2E8F0", boxShadow: "0 1px 4px rgba(0,0,0,0.07)", transition: "box-shadow .2s, transform .2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(0,0,0,0.12)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.07)"; (e.currentTarget as HTMLElement).style.transform = "none"; }}
        >
            {/* Part number display (no image needed) */}
            <div className="relative aspect-square overflow-hidden flex flex-col items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)" }}>
                <span style={{
                    fontFamily: "ui-monospace, monospace",
                    fontSize: "clamp(1.1rem, 3.5vw, 1.5rem)",
                    fontWeight: 900,
                    color: "#67E8F9",
                    letterSpacing: "-0.02em",
                    textAlign: "center",
                    padding: "0 8px",
                    lineHeight: 1.1,
                }}>{product.sku}</span>
                <span style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#475569",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    marginTop: 6,
                }}>{product.category}</span>

                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {hasSale && <span className="text-xs font-black text-white px-2 py-0.5 rounded" style={{ background: "#DC2626" }}>–{discount}%</span>}
                    {product.featured && !hasSale && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1" style={{ background: "#EFF6FF", color: "#2563EB", border: "1px solid #DBEAFE" }}>
                            <IconStar size={9} fill="currentColor" /> Top Pick
                        </span>
                    )}
                </div>

                {!product.inStock && (
                    <div className="absolute inset-0 flex items-end justify-center pb-2" style={{ background: "rgba(0,0,0,0.35)" }}>
                        <span className="text-xs font-bold text-white px-2.5 py-1 rounded-full" style={{ background: "rgba(0,0,0,0.6)" }}>Out of Stock</span>
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="p-3 flex flex-col flex-1 gap-1.5">
                <div className="flex items-center justify-between">
                    <span className="part-number">#{product.sku}</span>
                    <span className="text-xs font-semibold text-slate-500">{product.brand}</span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">{product.shortName}</h3>

                <div className="flex flex-wrap gap-1">
                    {fitmentTags.map((tag) => (
                        <span key={tag} className="text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5 font-medium"
                            style={{ background: "#EFF6FF", color: "#2563EB", border: "1px solid #DBEAFE" }}>
                            <IconTag size={8} />{tag}
                        </span>
                    ))}
                    {yearRange && (
                        <span className="text-xs px-1.5 py-0.5 rounded font-medium"
                            style={{ background: "#F1F5F9", color: "#64748B", border: "1px solid #E2E8F0" }}>
                            {yearRange}
                        </span>
                    )}
                </div>

                <div className="flex-1" />

                {/* Price + CTA */}
                <div className="flex items-center justify-between gap-2 pt-2.5" style={{ borderTop: "1px solid #F1F5F9" }}>
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-slate-900 font-mono">${price.toFixed(2)}</span>
                        {hasSale && <span className="text-xs text-slate-400 line-through font-mono">${product.price.toFixed(2)}</span>}
                    </div>

                    <motion.button whileTap={{ scale: 0.93 }} onClick={handleAdd} disabled={!product.inStock}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                        style={!product.inStock ? { background: "#F1F5F9", color: "#94A3B8", cursor: "not-allowed" }
                            : added ? { background: "#DCFCE7", color: "#15803D" }
                                : { background: "#DC2626", color: "#fff" }}>
                        {added ? <><IconCheck size={12} /> Added!</> : product.inStock ? <><IconShoppingCart size={12} /> Add</> : "N/A"}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}
