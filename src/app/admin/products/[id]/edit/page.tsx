"use client";

import { use } from "react";
import { useAdmin } from "@/context/AdminContext";
import AdminProductForm from "@/components/admin/AdminProductForm";
import Link from "next/link";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { products } = useAdmin();
    const product = products.find((p) => p.id === id);

    if (!product) {
        return (
            <div style={{ textAlign: "center", paddingTop: "4rem" }}>
                <p style={{ color: "#F87171", fontSize: 16, fontWeight: 700 }}>Product not found.</p>
                <Link href="/admin/products" style={{ color: "#DC2626", fontSize: 13, marginTop: 8, display: "inline-block" }}>
                    ← Back to Products
                </Link>
            </div>
        );
    }

    return <AdminProductForm mode="edit" initialData={product} />;
}
