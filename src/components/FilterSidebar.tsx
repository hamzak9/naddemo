"use client";

import { useState } from "react";
import type { FilterState, Category, Brand, SortOption } from "@/lib/types";
import { CATEGORIES, BRANDS } from "@/lib/data";
import { IconAdjustments, IconX } from "@tabler/icons-react";

interface FilterSidebarProps { filters: FilterState; onFiltersChange: (f: FilterState) => void; totalCount: number; }

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low → High" },
    { value: "price-desc", label: "Price: High → Low" },
    { value: "newest", label: "Newest" },
];

const toggle = <T extends string>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

export default function FilterSidebar({ filters, onFiltersChange, totalCount }: FilterSidebarProps) {
    const [priceMax, setPriceMax] = useState(filters.priceMax);
    const [mobileOpen, setMobileOpen] = useState(false);

    const activeCount = filters.categories.length + filters.brands.length + (filters.inStockOnly ? 1 : 0) + (filters.ymm.make ? 1 : 0);
    const clearAll = () => onFiltersChange({ ...filters, categories: [], brands: [], inStockOnly: false, priceMax: 200, ymm: { year: null, make: null, model: null } });

    const Panel = () => (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-slate-700">{totalCount} result{totalCount !== 1 ? "s" : ""}</p>
                {activeCount > 0 && <button onClick={clearAll} className="text-xs font-medium" style={{ color: "#DC2626" }}>Clear all</button>}
            </div>

            {/* Sort */}
            <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Sort By</label>
                <select value={filters.sortBy}
                    onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value as SortOption })}
                    className="w-full text-xs text-slate-700 rounded-lg px-3 py-2 appearance-none cursor-pointer outline-none"
                    style={{ background: "#F8FAFC", border: "1.5px solid #E2E8F0" }}>
                    {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
            </div>

            {/* In Stock */}
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">In Stock Only</span>
                <button onClick={() => onFiltersChange({ ...filters, inStockOnly: !filters.inStockOnly })}
                    className="w-10 h-5 rounded-full relative transition-colors"
                    style={{ background: filters.inStockOnly ? "#DC2626" : "#E2E8F0" }}>
                    <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform block"
                        style={{ transform: filters.inStockOnly ? "translateX(20px)" : "translateX(2px)" }} />
                </button>
            </div>

            {/* Category */}
            <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Category</label>
                {CATEGORIES.map((cat) => {
                    const active = filters.categories.includes(cat as Category);
                    return (
                        <button key={cat}
                            onClick={() => onFiltersChange({ ...filters, categories: toggle(filters.categories, cat as Category) })}
                            className="w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs mb-0.5 transition-colors"
                            style={active ? { background: "#FEE2E2", color: "#DC2626", fontWeight: 600, border: "1px solid #FECACA" }
                                : { color: "#64748B" }}>
                            {cat}
                            {active && <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#DC2626" }} />}
                        </button>
                    );
                })}
            </div>

            {/* Brand */}
            <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Brand</label>
                {BRANDS.map((brand) => {
                    const active = filters.brands.includes(brand as Brand);
                    return (
                        <button key={brand}
                            onClick={() => onFiltersChange({ ...filters, brands: toggle(filters.brands, brand as Brand) })}
                            className="w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs mb-0.5 transition-colors"
                            style={active ? { background: "#FEE2E2", color: "#DC2626", fontWeight: 600, border: "1px solid #FECACA" }
                                : { color: "#64748B" }}>
                            {brand}
                            {active && <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#DC2626" }} />}
                        </button>
                    );
                })}
            </div>

            {/* Price */}
            <div>
                <div className="flex justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Max Price</label>
                    <span className="text-xs font-mono font-bold text-slate-900">${priceMax}</span>
                </div>
                <input type="range" min={10} max={200} step={5} value={priceMax}
                    onChange={(e) => setPriceMax(Number(e.target.value))}
                    onMouseUp={() => onFiltersChange({ ...filters, priceMax })}
                    onTouchEnd={() => onFiltersChange({ ...filters, priceMax })}
                    className="w-full cursor-pointer" style={{ accentColor: "#DC2626" }} />
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile button */}
            <button onClick={() => setMobileOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                style={{ color: "#DC2626", border: "1.5px solid #FECACA", background: "#FEE2E2" }}>
                <IconAdjustments size={15} />
                Filters
                {activeCount > 0 && (
                    <span className="w-5 h-5 rounded-full text-white text-xs font-black flex items-center justify-center" style={{ background: "#DC2626" }}>{activeCount}</span>
                )}
            </button>

            {/* Desktop */}
            <div className="hidden lg:block w-52 xl:w-56 flex-shrink-0">
                <div className="rounded-xl p-4 sticky top-20" style={{ background: "#fff", border: "1px solid #E2E8F0", boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
                    <Panel />
                </div>
            </div>

            {/* Mobile drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden">
                    <div className="flex-1" style={{ background: "rgba(0,0,0,0.3)" }} onClick={() => setMobileOpen(false)} />
                    <div className="w-72 h-full overflow-y-auto" style={{ background: "#fff", borderLeft: "1px solid #E2E8F0" }}>
                        <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid #F1F5F9" }}>
                            <span className="font-bold text-slate-900 flex items-center gap-2"><IconAdjustments size={16} style={{ color: "#DC2626" }} /> Filters</span>
                            <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-slate-700"><IconX size={16} /></button>
                        </div>
                        <div className="p-4"><Panel /></div>
                    </div>
                </div>
            )}
        </>
    );
}
