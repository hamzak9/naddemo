"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import FilterSidebar from "@/components/FilterSidebar";
import VehicleSelector from "@/components/VehicleSelector";
import ProductGrid from "@/components/ProductGrid";
import type { FilterState, Category, Brand, YMMFilter } from "@/lib/types";
import { PRODUCTS, searchProducts, getProductsByYMM } from "@/lib/data";
import { IconX, IconSearch } from "@tabler/icons-react";

const DEFAULT_FILTERS: FilterState = {
    categories: [],
    brands: [],
    inStockOnly: false,
    priceMax: 200,
    sortBy: "featured",
    search: "",
    ymm: { year: null, make: null, model: null },
};

function ProductsContent() {
    const searchParams = useSearchParams();
    const [filters, setFilters] = useState<FilterState>(() => {
        const cat = searchParams.get("category") as Category | null;
        const brandRaw = searchParams.get("brand");
        const brand = brandRaw && brandRaw !== "all" ? brandRaw as Brand : null;
        return {
            ...DEFAULT_FILTERS,
            categories: cat ? [cat] : [],
            brands: brand ? [brand] : [],
        };
    });
    const [searchQuery, setSearchQuery] = useState(searchParams.get("q") ?? "");
    const [loading, setLoading] = useState(true);

    // Simulate initial load
    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(t);
    }, []);

    const filtered = useCallback(() => {
        let base = searchQuery.trim().length >= 2 ? searchProducts(searchQuery) : [...PRODUCTS];

        if (filters.ymm.year && filters.ymm.make && filters.ymm.model) {
            const ymmIds = new Set(getProductsByYMM(filters.ymm.year, filters.ymm.make, filters.ymm.model).map((p) => p.id));
            base = base.filter((p) => ymmIds.has(p.id));
        }
        if (filters.categories.length) base = base.filter((p) => filters.categories.includes(p.category as Category));
        if (filters.brands.length) base = base.filter((p) => filters.brands.includes(p.brand as Brand));
        if (filters.inStockOnly) base = base.filter((p) => p.inStock);
        base = base.filter((p) => (p.salePrice ?? p.price) <= filters.priceMax);

        if (filters.sortBy === "price-asc") base.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        else if (filters.sortBy === "price-desc") base.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        else if (filters.sortBy === "featured") base.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

        return base;
    }, [filters, searchQuery]);

    const products = filtered();

    const activeChips: { label: string; clear: () => void }[] = [
        ...filters.categories.map((c) => ({ label: c, clear: () => setFilters((f) => ({ ...f, categories: f.categories.filter((x) => x !== c) })) })),
        ...filters.brands.map((b) => ({ label: b, clear: () => setFilters((f) => ({ ...f, brands: f.brands.filter((x) => x !== b) })) })),
        ...(filters.inStockOnly ? [{ label: "In Stock", clear: () => setFilters((f) => ({ ...f, inStockOnly: false })) }] : []),
        ...(filters.ymm.make ? [{ label: `${filters.ymm.year} ${filters.ymm.make} ${filters.ymm.model}`, clear: () => setFilters((f) => ({ ...f, ymm: { year: null, make: null, model: null } })) }] : []),
    ];

    return (
        <div className="min-h-screen bg-bg">
            {/* Page header */}
            <div className="bg-white border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
                    <h1 className="text-2xl font-black text-ink">All Parts</h1>
                    <p className="text-muted text-sm mt-0.5">Honda · Toyota · Mazda · Infiniti</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
                {/* YMM */}
                <VehicleSelector
                    onFilter={(ymm: YMMFilter) => setFilters((f) => ({ ...f, ymm }))}
                    compact
                />

                {/* Search + mobile filter */}
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex-1 max-w-xs relative">
                        <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search parts…"
                            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-border rounded-lg outline-none focus:border-primary transition-colors text-ink placeholder-faint"
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-faint hover:text-muted">
                                <IconX size={13} />
                            </button>
                        )}
                    </div>
                    <div className="lg:hidden">
                        <FilterSidebar filters={filters} onFiltersChange={setFilters} totalCount={products.length} />
                    </div>
                </div>

                {/* Active filter chips */}
                <AnimatePresence>
                    {activeChips.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex flex-wrap gap-1.5"
                        >
                            {activeChips.map((chip) => (
                                <button
                                    key={chip.label}
                                    onClick={chip.clear}
                                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-100 text-xs font-medium text-primary hover:bg-red-100 transition-colors"
                                >
                                    {chip.label}
                                    <IconX size={10} />
                                </button>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Grid */}
                <div className="flex gap-6">
                    {/* Desktop sidebar (part of FilterSidebar renders this) */}
                    <div className="hidden lg:block">
                        <FilterSidebar filters={filters} onFiltersChange={setFilters} totalCount={products.length} />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-sm text-muted">
                                {products.length} {products.length === 1 ? "result" : "results"}
                            </p>
                        </div>
                        <ProductGrid products={products} loading={loading} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-bg flex items-center justify-center"><div className="text-muted text-sm">Loading…</div></div>}>
            <ProductsContent />
        </Suspense>
    );
}
