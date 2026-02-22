"use client";

import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { IconSearch, IconShoppingCart } from "@tabler/icons-react";
import type { OrderStatus } from "@/lib/adminStore";

const STATUS_COLORS: Record<string, string> = {
    Pending: "#F59E0B",
    Processing: "#3B82F6",
    Shipped: "#8B5CF6",
    Delivered: "#10B981",
    Cancelled: "#EF4444",
};

const ALL_STATUSES: OrderStatus[] = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function OrdersAdminPage() {
    const { orders, updateOrderStatus } = useAdmin();
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filtered = orders.filter((o) => {
        const matchSearch =
            search === "" ||
            o.id.toLowerCase().includes(search.toLowerCase()) ||
            o.customer.toLowerCase().includes(search.toLowerCase()) ||
            o.city.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "All" || o.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date));

    const totalRevenue = filtered.reduce((s, o) => s + o.total, 0);

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ marginBottom: "1.75rem" }}>
                <h1 style={{ color: "#F8FAFC", fontSize: 24, fontWeight: 800, margin: 0 }}>Orders</h1>
                <p style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>
                    {orders.length} total orders · $
                    {orders.reduce((s, o) => s + o.total, 0).toLocaleString()} revenue
                </p>
            </div>

            {/* Summary pills */}
            <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
                {(["All", ...ALL_STATUSES] as string[]).map((s) => {
                    const count = s === "All" ? orders.length : orders.filter((o) => o.status === s).length;
                    const color = STATUS_COLORS[s] ?? "#94A3B8";
                    const isActive = statusFilter === s;
                    return (
                        <button
                            key={s}
                            onClick={() => setStatusFilter(s)}
                            style={{
                                padding: "0.4rem 0.875rem",
                                borderRadius: 20,
                                fontSize: 12,
                                fontWeight: 700,
                                cursor: "pointer",
                                background: isActive ? (s === "All" ? "rgba(220,38,38,0.15)" : `${color}22`) : "rgba(255,255,255,0.05)",
                                border: `1px solid ${isActive ? (s === "All" ? "rgba(220,38,38,0.35)" : `${color}44`) : "rgba(255,255,255,0.1)"}`,
                                color: isActive ? (s === "All" ? "#FCA5A5" : color) : "#475569",
                                transition: "all 0.15s",
                            }}
                        >
                            {s} <span style={{ opacity: 0.7 }}>({count})</span>
                        </button>
                    );
                })}
            </div>

            {/* Search */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10,
                    padding: "0 0.875rem",
                    marginBottom: "1.25rem",
                    maxWidth: 400,
                }}
            >
                <IconSearch size={15} color="#475569" />
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search order ID, customer, city…"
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
                                {["Order ID", "Customer", "Date", "Items", "Total", "Status", "Update Status"].map((h) => (
                                    <th
                                        key={h}
                                        style={{
                                            padding: "0.75rem 1rem",
                                            textAlign: "left",
                                            fontSize: 12,
                                            fontWeight: 700,
                                            color: "#475569",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.06em",
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sorted.length === 0 && (
                                <tr>
                                    <td colSpan={7} style={{ padding: "3rem", textAlign: "center", color: "#475569" }}>
                                        <IconShoppingCart size={32} style={{ marginBottom: 8, opacity: 0.4 }} />
                                        <p style={{ margin: 0 }}>No orders found</p>
                                    </td>
                                </tr>
                            )}
                            {sorted.map((order) => {
                                const color = STATUS_COLORS[order.status];
                                return (
                                    <tr
                                        key={order.id}
                                        style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "background 0.15s" }}
                                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                    >
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <span style={{ color: "#E2E8F0", fontSize: 13, fontFamily: "monospace", fontWeight: 700 }}>{order.id}</span>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <p style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 600, margin: 0 }}>{order.customer}</p>
                                            <p style={{ color: "#475569", fontSize: 11, margin: "2px 0 0" }}>{order.email}</p>
                                            <p style={{ color: "#334155", fontSize: 11, margin: "1px 0 0" }}>{order.city}, {order.province}</p>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <span style={{ color: "#94A3B8", fontSize: 12 }}>{order.date}</span>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                                                {order.items.map((item) => (
                                                    <p key={item.sku} style={{ color: "#64748B", fontSize: 11, margin: 0, fontFamily: "monospace" }}>
                                                        {item.qty}× {item.sku}
                                                    </p>
                                                ))}
                                            </div>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <span style={{ color: "#F1F5F9", fontSize: 14, fontWeight: 800, fontFamily: "monospace" }}>
                                                ${order.total.toFixed(2)}
                                            </span>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <span
                                                style={{
                                                    fontSize: 11,
                                                    fontWeight: 700,
                                                    padding: "4px 9px",
                                                    borderRadius: 6,
                                                    background: `${color}22`,
                                                    color: color,
                                                    border: `1px solid ${color}44`,
                                                    whiteSpace: "nowrap",
                                                }}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: "0.875rem 1rem" }}>
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                                                style={{
                                                    background: "rgba(255,255,255,0.05)",
                                                    border: "1px solid rgba(255,255,255,0.1)",
                                                    borderRadius: 8,
                                                    padding: "0.4rem 0.625rem",
                                                    color: "#E2E8F0",
                                                    fontSize: 12,
                                                    outline: "none",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                {ALL_STATUSES.map((s) => (
                                                    <option key={s} value={s} style={{ background: "#1E293B" }}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                <p style={{ color: "#334155", fontSize: 12 }}>Showing {sorted.length} of {orders.length} orders</p>
                <p style={{ color: "#475569", fontSize: 12, fontFamily: "monospace" }}>Filtered total: <strong style={{ color: "#94A3B8" }}>${totalRevenue.toFixed(2)}</strong></p>
            </div>
        </div>
    );
}
