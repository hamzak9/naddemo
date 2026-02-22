"use client";

import { motion, LayoutGroup, AnimatePresence } from "framer-motion";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

interface ProductGridProps { products: Product[]; loading?: boolean; }

export default function ProductGrid({ products, loading = false }: ProductGridProps) {
    if (loading) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #E2E8F0" }}>
                        <div className="aspect-square skeleton" />
                        <div className="p-3 space-y-2">
                            <div className="skeleton h-3 w-20" />
                            <div className="skeleton h-4 w-full" />
                            <div className="skeleton h-3 w-3/4" />
                            <div className="flex gap-2 mt-2">
                                <div className="skeleton h-5 w-16 rounded-full" />
                                <div className="skeleton h-5 w-14 rounded-full" />
                            </div>
                            <div className="flex justify-between mt-3 pt-3" style={{ borderTop: "1px solid #F1F5F9" }}>
                                <div className="skeleton h-6 w-14" />
                                <div className="skeleton h-7 w-16 rounded-lg" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="py-20 text-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                    <span className="text-3xl">🔍</span>
                </div>
                <p className="font-bold text-slate-800 text-lg">No parts found</p>
                <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search term</p>
            </div>
        );
    }

    return (
        <LayoutGroup>
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                <AnimatePresence>
                    {products.map((p) => <ProductCard key={p.id} product={p} />)}
                </AnimatePresence>
            </motion.div>
        </LayoutGroup>
    );
}
