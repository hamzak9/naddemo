"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/context/AdminContext";
import { CATEGORIES, BRANDS, MAKES, MODELS_BY_MAKE, YEARS } from "@/lib/data";
import { IconPlus, IconTrash, IconArrowLeft } from "@tabler/icons-react";
import type { Product, Compatibility } from "@/lib/types";

type FormMode = "add" | "edit";

interface Props {
    mode: FormMode;
    initialData?: Product;
}

type CompatRow = Compatibility & { _key: number };
type SpecRow = { _key: number; k: string; v: string };

function emptyCompat(key: number): CompatRow {
    return { _key: key, year: 2020, make: "Honda", model: "Civic" };
}

const FIELD = (label: string, node: React.ReactNode, hint?: string) => (
    <div>
        <label style={{ display: "block", color: "#94A3B8", fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            {label}
        </label>
        {node}
        {hint && <p style={{ color: "#475569", fontSize: 11, marginTop: 4 }}>{hint}</p>}
    </div>
);

const INPUT_STYLE: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8,
    padding: "0.6rem 0.875rem",
    color: "#E2E8F0",
    fontSize: 13,
    outline: "none",
    boxSizing: "border-box",
};

export default function AdminProductForm({ mode, initialData }: Props) {
    const router = useRouter();
    const { addProduct, updateProduct } = useAdmin();

    const [sku, setSku] = useState(initialData?.sku ?? "");
    const [name, setName] = useState(initialData?.name ?? "");
    const [shortName, setShortName] = useState(initialData?.shortName ?? "");
    const [description, setDescription] = useState(initialData?.description ?? "");
    const [price, setPrice] = useState(String(initialData?.price ?? ""));
    const [salePrice, setSalePrice] = useState(String(initialData?.salePrice ?? ""));
    const [category, setCategory] = useState<string>(initialData?.category ?? CATEGORIES[0]);
    const [brand, setBrand] = useState<string>(initialData?.brand ?? BRANDS[0]);
    const [image, setImage] = useState(initialData?.image ?? "");
    const [stockQty, setStockQty] = useState(String(initialData?.stockQty ?? "0"));
    const [inStock, setInStock] = useState(initialData?.inStock ?? true);
    const [featured, setFeatured] = useState(initialData?.featured ?? false);
    const [tagsRaw, setTagsRaw] = useState((initialData?.tags ?? []).join(", "));

    const [specs, setSpecs] = useState<SpecRow[]>(
        initialData?.specs
            ? Object.entries(initialData.specs).map(([k, v], i) => ({ _key: i, k, v }))
            : []
    );

    let keySeed = Date.now();
    const nextKey = () => keySeed++;

    const [compats, setCompats] = useState<CompatRow[]>(
        initialData?.compatibility?.map((c, i) => ({ ...c, _key: i })) ?? [emptyCompat(0)]
    );

    const [errors, setErrors] = useState<string[]>([]);

    function validate(): boolean {
        const errs: string[] = [];
        if (!sku.trim()) errs.push("SKU is required.");
        if (!name.trim()) errs.push("Name is required.");
        if (!shortName.trim()) errs.push("Short name is required.");
        if (!price || isNaN(parseFloat(price))) errs.push("Valid price is required.");
        if (!image.trim()) errs.push("Image URL is required.");
        setErrors(errs);
        return errs.length === 0;
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!validate()) return;

        const payload: Omit<Product, "id"> = {
            sku: sku.trim(),
            name: name.trim(),
            shortName: shortName.trim(),
            description: description.trim() || undefined,
            price: parseFloat(price),
            salePrice: salePrice ? parseFloat(salePrice) : undefined,
            category: category as Product["category"],
            brand: brand as Product["brand"],
            image: image.trim(),
            stockQty: parseInt(stockQty) || 0,
            inStock,
            featured,
            tags: tagsRaw.split(",").map((t) => t.trim()).filter(Boolean),
            specs: specs.reduce((acc, s) => { if (s.k) acc[s.k] = s.v; return acc; }, {} as Record<string, string>),
            compatibility: compats.map(({ _key: _k, ...rest }) => rest),
        };

        if (mode === "add") {
            addProduct(payload);
        } else if (initialData) {
            updateProduct(initialData.id, payload);
        }
        router.push("/admin/products");
    }

    const addSpec = () => setSpecs((prev) => [...prev, { _key: nextKey(), k: "", v: "" }]);
    const removeSpec = (key: number) => setSpecs((prev) => prev.filter((s) => s._key !== key));
    const addCompat = () => setCompats((prev) => [...prev, emptyCompat(nextKey())]);
    const removeCompat = (key: number) => setCompats((prev) => prev.filter((c) => c._key !== key));

    const SECTION = ({ title, children }: { title: string; children: React.ReactNode }) => (
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <h3 style={{ color: "#94A3B8", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", margin: 0 }}>{title}</h3>
            {children}
        </div>
    );

    const SELECT: React.CSSProperties = { ...INPUT_STYLE, cursor: "pointer" };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: 900, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                <button
                    type="button"
                    onClick={() => router.push("/admin/products")}
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "0.5rem", color: "#94A3B8", cursor: "pointer", display: "flex" }}
                >
                    <IconArrowLeft size={16} />
                </button>
                <div>
                    <h1 style={{ color: "#F8FAFC", fontSize: 22, fontWeight: 800, margin: 0 }}>
                        {mode === "add" ? "Add New Product" : "Edit Product"}
                    </h1>
                    <p style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>
                        {mode === "add" ? "Fill in the details below to add a new product." : `Editing: ${initialData?.sku}`}
                    </p>
                </div>
            </div>

            {/* Errors */}
            {errors.length > 0 && (
                <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 10, padding: "1rem", marginBottom: "1.25rem" }}>
                    {errors.map((e) => (
                        <p key={e} style={{ color: "#FCA5A5", fontSize: 13, margin: "2px 0" }}>• {e}</p>
                    ))}
                </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {/* Core Info */}
                <SECTION title="Core Info">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                        {FIELD("SKU *", <input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="e.g. 31311" style={INPUT_STYLE} />)}
                        {FIELD("Brand *", (
                            <select value={brand} onChange={(e) => setBrand(e.target.value)} style={SELECT}>
                                {BRANDS.map((b) => <option key={b} value={b} style={{ background: "#1E293B" }}>{b}</option>)}
                            </select>
                        ))}
                    </div>
                    {FIELD("Full Name *", <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Front Rotor 31311 — Honda Civic" style={INPUT_STYLE} />)}
                    {FIELD("Short Name *", <input value={shortName} onChange={(e) => setShortName(e.target.value)} placeholder="e.g. Rotor 31311 Civic" style={INPUT_STYLE} />)}
                    {FIELD("Description", <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Brief product description…" style={{ ...INPUT_STYLE, resize: "vertical" }} />)}
                </SECTION>

                {/* Pricing & Stock */}
                <SECTION title="Pricing &amp; Inventory">
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1rem" }}>
                        {FIELD("Price ($) *", <input type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" style={INPUT_STYLE} />)}
                        {FIELD("Sale Price ($)", <input type="number" step="0.01" min="0" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} placeholder="Optional" style={INPUT_STYLE} />)}
                        {FIELD("Stock Qty", <input type="number" min="0" value={stockQty} onChange={(e) => setStockQty(e.target.value)} placeholder="0" style={INPUT_STYLE} />)}
                        {FIELD("Category *", (
                            <select value={category} onChange={(e) => setCategory(e.target.value)} style={SELECT}>
                                {CATEGORIES.map((c) => <option key={c} value={c} style={{ background: "#1E293B" }}>{c}</option>)}
                            </select>
                        ))}
                    </div>
                    <div style={{ display: "flex", gap: "2rem" }}>
                        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                            <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
                            <span style={{ color: "#E2E8F0", fontSize: 13 }}>In Stock</span>
                        </label>
                        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                            <span style={{ color: "#E2E8F0", fontSize: 13 }}>Featured Product</span>
                        </label>
                    </div>
                </SECTION>

                {/* Media & Tags */}
                <SECTION title="Media &amp; Tags">
                    {FIELD("Image URL *", <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" style={INPUT_STYLE} />, "Direct image URL — placehold.co works great for testing")}
                    {FIELD("Tags", <input value={tagsRaw} onChange={(e) => setTagsRaw(e.target.value)} placeholder="front, coated, sale" style={INPUT_STYLE} />, "Comma-separated list of tags")}
                </SECTION>

                {/* Specs */}
                <SECTION title="Specifications">
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {specs.map((s) => (
                            <div key={s._key} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 8, alignItems: "center" }}>
                                <input
                                    value={s.k}
                                    onChange={(e) => setSpecs((prev) => prev.map((x) => x._key === s._key ? { ...x, k: e.target.value } : x))}
                                    placeholder="Key (e.g. Diameter)"
                                    style={INPUT_STYLE}
                                />
                                <input
                                    value={s.v}
                                    onChange={(e) => setSpecs((prev) => prev.map((x) => x._key === s._key ? { ...x, v: e.target.value } : x))}
                                    placeholder="Value (e.g. 262mm)"
                                    style={INPUT_STYLE}
                                />
                                <button type="button" onClick={() => removeSpec(s._key)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 7, padding: "0.5rem", color: "#F87171", cursor: "pointer", display: "flex" }}>
                                    <IconTrash size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={addSpec} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "0.5rem 0.875rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#94A3B8", fontSize: 12, cursor: "pointer", width: "fit-content" }}>
                        <IconPlus size={13} /> Add Spec
                    </button>
                </SECTION>

                {/* Compatibility */}
                <SECTION title="Vehicle Compatibility">
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {compats.map((c) => {
                            const models = MODELS_BY_MAKE[c.make] ?? [];
                            return (
                                <div key={c._key} style={{ display: "grid", gridTemplateColumns: "100px 1fr 1fr 1fr auto", gap: 8, alignItems: "center" }}>
                                    <select
                                        value={c.year}
                                        onChange={(e) => setCompats((prev) => prev.map((x) => x._key === c._key ? { ...x, year: parseInt(e.target.value) } : x))}
                                        style={{ ...SELECT, padding: "0.5rem 0.5rem" }}
                                    >
                                        {YEARS.map((y) => <option key={y} value={y} style={{ background: "#1E293B" }}>{y}</option>)}
                                    </select>
                                    <select
                                        value={c.make}
                                        onChange={(e) => setCompats((prev) => prev.map((x) => x._key === c._key ? { ...x, make: e.target.value, model: MODELS_BY_MAKE[e.target.value]?.[0] ?? "" } : x))}
                                        style={SELECT}
                                    >
                                        {MAKES.map((m) => <option key={m} value={m} style={{ background: "#1E293B" }}>{m}</option>)}
                                    </select>
                                    <select
                                        value={c.model}
                                        onChange={(e) => setCompats((prev) => prev.map((x) => x._key === c._key ? { ...x, model: e.target.value } : x))}
                                        style={SELECT}
                                    >
                                        {models.map((m) => <option key={m} value={m} style={{ background: "#1E293B" }}>{m}</option>)}
                                    </select>
                                    <select
                                        value={c.position ?? ""}
                                        onChange={(e) => setCompats((prev) => prev.map((x) => x._key === c._key ? { ...x, position: (e.target.value as Compatibility["position"]) || undefined } : x))}
                                        style={SELECT}
                                    >
                                        <option value="" style={{ background: "#1E293B" }}>Any Position</option>
                                        <option value="Front" style={{ background: "#1E293B" }}>Front</option>
                                        <option value="Rear" style={{ background: "#1E293B" }}>Rear</option>
                                        <option value="Front & Rear" style={{ background: "#1E293B" }}>Front &amp; Rear</option>
                                        <option value="Left" style={{ background: "#1E293B" }}>Left</option>
                                        <option value="Right" style={{ background: "#1E293B" }}>Right</option>
                                    </select>
                                    <button type="button" onClick={() => removeCompat(c._key)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 7, padding: "0.5rem", color: "#F87171", cursor: "pointer", display: "flex" }}>
                                        <IconTrash size={14} />
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    <button type="button" onClick={addCompat} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "0.5rem 0.875rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#94A3B8", fontSize: 12, cursor: "pointer", width: "fit-content" }}>
                        <IconPlus size={13} /> Add Vehicle
                    </button>
                </SECTION>
            </div>

            {/* Submit */}
            <div style={{ display: "flex", gap: "0.875rem", marginTop: "2rem", justifyContent: "flex-end" }}>
                <button
                    type="button"
                    onClick={() => router.push("/admin/products")}
                    style={{ padding: "0.7rem 1.5rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#94A3B8", fontSize: 14, fontWeight: 600, cursor: "pointer" }}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    style={{ padding: "0.7rem 1.75rem", background: "linear-gradient(135deg,#DC2626,#B91C1C)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(220,38,38,0.3)" }}
                >
                    {mode === "add" ? "Add Product" : "Save Changes"}
                </button>
            </div>
        </form>
    );
}
