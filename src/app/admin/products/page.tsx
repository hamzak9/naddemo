"use client";

import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import Link from "next/link";
import Image from "next/image";
import {
    IconPlus,
    IconSearch,
    IconEdit,
    IconTrash,
    IconChevronUp,
    IconChevronDown,
    IconPackage,
} from "@tabler/icons-react";
import type { Product } from "@/lib/types";

type SortKey = "sku" | "name" | "price" | "stockQty" | "category";

export default function ProductsAdminPage() {
    const { products, deleteProduct } = useAdmin();
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState<SortKey>("sku");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
    const [catFilter, setCatFilter] = useState("All");
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

    const filtered = products
        .filter((p) => {
            const matchSearch =
                search === "" ||
                p.sku.toLowerCase().includes(search.toLowerCase()) ||
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.brand.toLowerCase().includes(search.toLowerCase());
            const matchCat = catFilter === "All" || p.category === catFilter;
            return matchSearch && matchCat;
        })
        .sort((a, b) => {
            const av = a[sortKey as keyof Product] ?? "";
            const bv = b[sortKey as keyof Product] ?? "";
            const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
            return sortDir === "asc" ? cmp : -cmp;
        });

    function toggleSort(key: SortKey) {
        if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else { setSortKey(key); setSortDir("asc"); }
    }

    function SortIcon({ k }: { k: SortKey }) {
        if (sortKey !== k) return <IconChevronUp size={12} style={{ opacity: 0.3 }} />;
        return sortDir === "asc" ? <IconChevronUp size={12} /> : <IconChevronDown size={12} />;
    }

    const TH = ({ label, k }: { label: string; k: SortKey }) => (
        <th
            onClick={() => toggleSort(k)}
            style={{
                padding: "0.75rem 1rem",
                textAlign: "left",
                fontSize: 12,
                fontWeight: 700,
                color: "#475569",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                cursor: "pointer",
                userSelect: "none",
                whiteSpace: "nowrap",
            }}
        >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                {label} <SortIcon k={k} />
            </span>
        </th>
    );

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.75rem" }}>
                <div>
                    <h1 style={{ color: "#F8FAFC", fontSize: 24, fontWeight: 800, margin: 0 }}>Products</h1>
                    <p style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>
                        {products.length} total · {products.filter((p) => p.inStock).length} in stock
                    </p>
                </div>
                <Link
                    href="/admin/products/new"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.625rem 1.25rem",
                        background: "linear-gradient(135deg,#DC2626,#B91C1C)",
                        color: "#fff",
                        borderRadius: 10,
                        fontSize: 13,
                        fontWeight: 700,
                        textDecoration: "none",
                        boxShadow: "0 4px 16px rgba(220,38,38,0.3)",
                    }}
                >
                    <IconPlus size={15} />
                    Add Product
                </Link>
            </div>

            {/* Filters */}
            <div
                style={{
                    display: "flex",
                    gap: "0.875rem",
                    marginBottom: "1.25rem",
                    flexWrap: "wrap",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 10,
                        padding: "0 0.875rem",
                        flex: 1,
                        minWidth: 200,
                    }}
                >
                    <IconSearch size={15} color="#475569" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search SKU, name, brand…"
                        style={{
                            flex: 1,
                            background: "transparent",
                            border: "none",
                            outline: "none",
                            color: "#E2E8F0",
                            fontSize: 13,
                            padding: "0.625rem 0",
                        }}
                    />
                </div>
                <select
                    value={catFilter}
                    onChange={(e) => setCatFilter(e.target.value)}
                    style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 10,
                        padding: "0.625rem 0.875rem",
                        color: "#E2E8F0",
                        fontSize: 13,
                        outline: "none",
                        cursor: "pointer",
                    }}
                >
                    {categories.map((c) => (
                        <option key={c} value={c} style={{ background: "#1E293B" }}>
                            {c}
                        </option>
                    ))}
                </select>
            </div>

            {/* Table */}
            <div
                style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 16,
                    overflow: "hidden",
                }}
            >
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                                <th style={{ padding: "0.75rem 1rem", textAlign: "left", width: 60 }} />
                                <TH label="SKU" k="sku" />
                                <TH label="Name" k="name" />
                                <TH label="Category" k="category" />
                                <TH label="Price" k="price" />
                                <TH label="Stock" k="stockQty" />
                                <th style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#475569", textTransform: "uppercase" }}>
                                    Status
                                </th>
                                <th style={{ padding: "0.75rem 1rem", textAlign: "right", fontSize: 12, fontWeight: 700, color: "#475569", textTransform: "uppercase" }}>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={8} style={{ padding: "3rem", textAlign: "center", color: "#475569" }}>
                                        <IconPackage size={32} style={{ marginBottom: 8, opacity: 0.4 }} />
                                        <p style={{ margin: 0 }}>No products found</p>
                                    </td>
                                </tr>
                            )}
                            {filtered.map((p) => (
                                <tr
                                    key={p.id}
                                    style={{
                                        borderBottom: "1px solid rgba(255,255,255,0.04)",
                                        transition: "background 0.15s",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                    {/* Thumbnail */}
                                    <td style={{ padding: "0.75rem 0.75rem 0.75rem 1rem" }}>
                                        <div
                                            style={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: 8,
                                                background: "rgba(255,255,255,0.05)",
                                                overflow: "hidden",
                                                position: "relative",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                            }}
                                        >
                                            <Image src={p.image} alt={p.shortName} fill style={{ objectFit: "cover" }} unoptimized />
                                        </div>
                                    </td>
                                    {/* SKU */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <span style={{ color: "#94A3B8", fontSize: 12, fontFamily: "monospace", fontWeight: 600, background: "rgba(255,255,255,0.05)", padding: "2px 7px", borderRadius: 5 }}>
                                            {p.sku}
                                        </span>
                                    </td>
                                    {/* Name */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <p style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 600, margin: 0 }}>{p.shortName}</p>
                                        <p style={{ color: "#475569", fontSize: 11, margin: "2px 0 0" }}>{p.brand}</p>
                                    </td>
                                    {/* Category */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <span style={{ color: "#94A3B8", fontSize: 12 }}>{p.category}</span>
                                    </td>
                                    {/* Price */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <p style={{ color: "#F1F5F9", fontSize: 13, fontWeight: 700, fontFamily: "monospace", margin: 0 }}>
                                            ${(p.salePrice ?? p.price).toFixed(2)}
                                        </p>
                                        {p.salePrice && (
                                            <p style={{ color: "#64748B", fontSize: 11, textDecoration: "line-through", margin: "2px 0 0" }}>
                                                ${p.price.toFixed(2)}
                                            </p>
                                        )}
                                    </td>
                                    {/* Stock */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <span
                                            style={{
                                                fontSize: 13,
                                                fontWeight: 700,
                                                fontFamily: "monospace",
                                                color: (p.stockQty ?? 0) === 0 ? "#F87171" : (p.stockQty ?? 0) < 15 ? "#FBBF24" : "#4ADE80",
                                            }}
                                        >
                                            {p.stockQty ?? 0}
                                        </span>
                                    </td>
                                    {/* Status */}
                                    <td style={{ padding: "0.75rem 1rem" }}>
                                        <span
                                            style={{
                                                fontSize: 11,
                                                fontWeight: 700,
                                                padding: "3px 8px",
                                                borderRadius: 6,
                                                background: p.inStock ? "rgba(74,222,128,0.12)" : "rgba(239,68,68,0.12)",
                                                color: p.inStock ? "#4ADE80" : "#F87171",
                                                border: `1px solid ${p.inStock ? "rgba(74,222,128,0.2)" : "rgba(239,68,68,0.2)"}`,
                                            }}
                                        >
                                            {p.inStock ? "In Stock" : "Out of Stock"}
                                        </span>
                                    </td>
                                    {/* Actions */}
                                    <td style={{ padding: "0.75rem 1rem", textAlign: "right" }}>
                                        <div style={{ display: "flex", gap: 6, justifyContent: "flex-end" }}>
                                            <Link
                                                href={`/admin/products/${p.id}/edit`}
                                                style={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: 4,
                                                    padding: "0.375rem 0.75rem",
                                                    background: "rgba(59,130,246,0.12)",
                                                    border: "1px solid rgba(59,130,246,0.2)",
                                                    borderRadius: 7,
                                                    color: "#60A5FA",
                                                    fontSize: 12,
                                                    fontWeight: 600,
                                                    textDecoration: "none",
                                                }}
                                            >
                                                <IconEdit size={13} />
                                                Edit
                                            </Link>
                                            {deleteConfirm === p.id ? (
                                                <div style={{ display: "flex", gap: 4 }}>
                                                    <button
                                                        onClick={() => { deleteProduct(p.id); setDeleteConfirm(null); }}
                                                        style={{
                                                            padding: "0.375rem 0.75rem",
                                                            background: "rgba(239,68,68,0.2)",
                                                            border: "1px solid rgba(239,68,68,0.3)",
                                                            borderRadius: 7,
                                                            color: "#F87171",
                                                            fontSize: 12,
                                                            fontWeight: 700,
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        Confirm
                                                    </button>
                                                    <button
                                                        onClick={() => setDeleteConfirm(null)}
                                                        style={{
                                                            padding: "0.375rem 0.75rem",
                                                            background: "rgba(255,255,255,0.05)",
                                                            border: "1px solid rgba(255,255,255,0.1)",
                                                            borderRadius: 7,
                                                            color: "#94A3B8",
                                                            fontSize: 12,
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => setDeleteConfirm(p.id)}
                                                    style={{
                                                        display: "inline-flex",
                                                        alignItems: "center",
                                                        gap: 4,
                                                        padding: "0.375rem 0.75rem",
                                                        background: "rgba(239,68,68,0.08)",
                                                        border: "1px solid rgba(239,68,68,0.15)",
                                                        borderRadius: 7,
                                                        color: "#F87171",
                                                        fontSize: 12,
                                                        fontWeight: 600,
                                                        cursor: "pointer",
                                                    }}
                                                >
                                                    <IconTrash size={13} />
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <p style={{ color: "#334155", fontSize: 12, marginTop: 10 }}>
                Showing {filtered.length} of {products.length} products
            </p>
        </div>
    );
}
