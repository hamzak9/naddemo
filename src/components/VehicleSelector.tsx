"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { YEARS, MAKES, MODELS_BY_MAKE } from "@/lib/data";
import type { YMMFilter } from "@/lib/types";
import { IconCar, IconSearch } from "@tabler/icons-react";

interface VehicleSelectorProps { onFilter: (ymm: YMMFilter) => void; compact?: boolean; }

export default function VehicleSelector({ onFilter, compact = false }: VehicleSelectorProps) {
    const [year, setYear] = useState<number | null>(null);
    const [make, setMake] = useState<string | null>(null);
    const [model, setModel] = useState<string | null>(null);
    const [models, setModels] = useState<string[]>([]);

    useEffect(() => {
        if (make) { setModels(MODELS_BY_MAKE[make] ?? []); setModel(null); }
        else setModels([]);
    }, [make]);

    const isReady = year && make && model;

    const sel: React.CSSProperties = {
        width: "100%", background: "#fff", border: "1.5px solid #CBD5E1", borderRadius: 8,
        padding: compact ? "8px 12px" : "10px 12px", fontSize: 13, color: "#0F172A",
        outline: "none", cursor: "pointer", appearance: "none",
    };

    return (
        <div style={{ background: "#fff", border: "1.5px solid #E2E8F0", borderRadius: 12, padding: compact ? "12px 16px" : "20px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            {!compact && (
                <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#FEE2E2" }}>
                        <IconCar size={18} style={{ color: "#DC2626" }} />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 text-sm">Find Parts for Your Vehicle</h3>
                        <p className="text-xs text-slate-500">Select Year, Make &amp; Model for exact fitment</p>
                    </div>
                </div>
            )}

            <div className={`grid gap-2 ${compact ? "grid-cols-4" : "sm:grid-cols-4 grid-cols-2"}`}>
                <div className="relative">
                    <select style={sel} value={year ?? ""} onChange={(e) => setYear(Number(e.target.value) || null)}>
                        <option value="">Year</option>
                        {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                    </select>
                </div>
                <div className="relative">
                    <select style={sel} value={make ?? ""} onChange={(e) => setMake(e.target.value || null)}>
                        <option value="">Make</option>
                        {MAKES.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>
                <div className="relative">
                    <select style={{ ...sel, opacity: make ? 1 : 0.5 }} value={model ?? ""} onChange={(e) => setModel(e.target.value || null)} disabled={!make}>
                        <option value="">Model</option>
                        {models.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                </div>
                <button
                    onClick={() => onFilter({ year, make, model })}
                    disabled={!isReady}
                    className="flex items-center justify-center gap-2 rounded-lg font-bold text-sm transition-all"
                    style={isReady
                        ? { background: "#DC2626", color: "#fff", padding: "10px 16px", cursor: "pointer" }
                        : { background: "#E2E8F0", color: "#94A3B8", padding: "10px 16px", cursor: "not-allowed" }}>
                    <IconSearch size={14} /> Find Parts
                </button>
            </div>

            <AnimatePresence>
                {isReady && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <div className="flex items-center gap-1.5 mt-2.5 px-2.5 py-1.5 rounded-lg w-fit"
                            style={{ background: "#FEE2E2", border: "1px solid #FECACA" }}>
                            <IconCar size={11} style={{ color: "#DC2626" }} />
                            <span className="text-xs font-semibold" style={{ color: "#DC2626" }}>{year} {make} {model}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
