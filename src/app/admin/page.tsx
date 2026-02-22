"use client";

import { useAdmin } from "@/context/AdminContext";
import StatCard from "@/components/admin/StatCard";
import {
    IconPackage,
    IconShoppingCart,
    IconCurrencyDollar,
    IconBoxSeam,
    IconAlertTriangle,
    IconCircleCheck,
    IconClock,
} from "@tabler/icons-react";
import { MONTHLY_REVENUE, ANALYTICS_SUMMARY } from "@/lib/adminStore";
import Link from "next/link";

const STATUS_COLORS: Record<string, string> = {
    Pending: "#F59E0B",
    Processing: "#3B82F6",
    Shipped: "#8B5CF6",
    Delivered: "#10B981",
    Cancelled: "#EF4444",
};

export default function AdminDashboard() {
    const { products, orders } = useAdmin();

    const inStockCount = products.filter((p) => p.inStock).length;
    const lowStock = products.filter((p) => (p.stockQty ?? 0) > 0 && (p.stockQty ?? 0) < 15);
    const outOfStock = products.filter((p) => !p.inStock || (p.stockQty ?? 0) === 0);
    const thisMonthOrders = orders.filter((o) => o.date.startsWith("2026-02"));
    const thisMonthRevenue = thisMonthOrders.reduce((s, o) => s + o.total, 0);
    const recentOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

    // SVG bar chart
    const maxRev = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));
    const chartH = 120;
    const barW = 26;
    const gap = 10;
    const chartW = MONTHLY_REVENUE.length * (barW + gap) - gap;

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ marginBottom: "2rem" }}>
                <h1 style={{ color: "#F8FAFC", fontSize: 26, fontWeight: 800, margin: 0 }}>Dashboard</h1>
                <p style={{ color: "#475569", fontSize: 14, marginTop: 4 }}>
                    Welcome back — here&apos;s what&apos;s happening today.
                </p>
            </div>

            {/* KPI Cards */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "1rem",
                    marginBottom: "2rem",
                }}
            >
                <StatCard
                    label="Total Products"
                    value={products.length}
                    icon={<IconPackage size={18} />}
                    change={4.2}
                    sub="vs last month"
                    accent="#DC2626"
                />
                <StatCard
                    label="In-Stock Items"
                    value={inStockCount}
                    icon={<IconBoxSeam size={18} />}
                    sub={`${outOfStock.length} out of stock`}
                    accent="#10B981"
                />
                <StatCard
                    label="Revenue (Feb)"
                    value={`$${thisMonthRevenue.toFixed(0)}`}
                    icon={<IconCurrencyDollar size={18} />}
                    change={12.5}
                    sub="vs January"
                    accent="#3B82F6"
                />
                <StatCard
                    label="Orders (Feb)"
                    value={thisMonthOrders.length}
                    icon={<IconShoppingCart size={18} />}
                    change={8.1}
                    sub="vs January"
                    accent="#8B5CF6"
                />
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
                {/* Revenue Chart */}
                <div
                    style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 16,
                        padding: "1.5rem",
                    }}
                >
                    <div style={{ marginBottom: "1.25rem" }}>
                        <h2 style={{ color: "#F1F5F9", fontSize: 16, fontWeight: 700, margin: 0 }}>Monthly Revenue</h2>
                        <p style={{ color: "#475569", fontSize: 12, marginTop: 3 }}>
                            Total: <strong style={{ color: "#94A3B8" }}>${ANALYTICS_SUMMARY.totalRevenue.toLocaleString()}</strong>
                        </p>
                    </div>
                    <div style={{ overflowX: "auto" }}>
                        <svg width={chartW + 8} height={chartH + 32} style={{ display: "block" }}>
                            {MONTHLY_REVENUE.map((m, i) => {
                                const barH = (m.revenue / maxRev) * chartH;
                                const x = i * (barW + gap);
                                const y = chartH - barH;
                                const isLast = i === MONTHLY_REVENUE.length - 1;
                                return (
                                    <g key={m.month}>
                                        <rect
                                            x={x}
                                            y={y}
                                            width={barW}
                                            height={barH}
                                            rx={5}
                                            fill={isLast ? "#DC2626" : "rgba(220,38,38,0.35)"}
                                        />
                                        <text
                                            x={x + barW / 2}
                                            y={chartH + 18}
                                            textAnchor="middle"
                                            fontSize={10}
                                            fill="#475569"
                                            fontWeight={isLast ? "700" : "500"}
                                        >
                                            {m.month}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </div>
                </div>

                {/* Quick Stats */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div
                        style={{
                            background: "rgba(74,222,128,0.06)",
                            border: "1px solid rgba(74,222,128,0.15)",
                            borderRadius: 14,
                            padding: "1.25rem",
                            flex: 1,
                        }}
                    >
                        <p style={{ color: "#4ADE80", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                            Avg. Order Value
                        </p>
                        <p style={{ color: "#F1F5F9", fontSize: 28, fontWeight: 800, fontFamily: "monospace" }}>
                            ${ANALYTICS_SUMMARY.avgOrderValue.toFixed(2)}
                        </p>
                    </div>
                    <div
                        style={{
                            background: "rgba(59,130,246,0.06)",
                            border: "1px solid rgba(59,130,246,0.15)",
                            borderRadius: 14,
                            padding: "1.25rem",
                            flex: 1,
                        }}
                    >
                        <p style={{ color: "#60A5FA", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                            Total Customers
                        </p>
                        <p style={{ color: "#F1F5F9", fontSize: 28, fontWeight: 800, fontFamily: "monospace" }}>
                            {ANALYTICS_SUMMARY.totalCustomers}
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: "1.25rem" }}>
                {/* Recent Orders */}
                <div
                    style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 16,
                        padding: "1.5rem",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                        <h2 style={{ color: "#F1F5F9", fontSize: 15, fontWeight: 700, margin: 0 }}>Recent Orders</h2>
                        <Link href="/admin/orders" style={{ color: "#DC2626", fontSize: 12, fontWeight: 600, textDecoration: "none" }}>
                            View all →
                        </Link>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {recentOrders.map((order) => (
                            <div
                                key={order.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    padding: "0.75rem 1rem",
                                    background: "rgba(255,255,255,0.03)",
                                    borderRadius: 10,
                                    border: "1px solid rgba(255,255,255,0.05)",
                                }}
                            >
                                <div>
                                    <p style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 600, margin: 0 }}>
                                        {order.id}
                                        <span style={{ color: "#475569", fontWeight: 400, marginLeft: 8 }}>{order.customer}</span>
                                    </p>
                                    <p style={{ color: "#475569", fontSize: 11, margin: "2px 0 0" }}>{order.date} · {order.city}</p>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                    <span style={{ color: "#F1F5F9", fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>
                                        ${order.total.toFixed(2)}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            padding: "3px 8px",
                                            borderRadius: 6,
                                            background: `${STATUS_COLORS[order.status]}22`,
                                            color: STATUS_COLORS[order.status],
                                            border: `1px solid ${STATUS_COLORS[order.status]}44`,
                                        }}
                                    >
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Alerts */}
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {/* Low Stock */}
                    <div
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            borderRadius: 16,
                            padding: "1.25rem",
                            flex: 1,
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.875rem" }}>
                            <IconAlertTriangle size={16} color="#F59E0B" />
                            <h2 style={{ color: "#F1F5F9", fontSize: 14, fontWeight: 700, margin: 0 }}>
                                Low Stock Alerts
                            </h2>
                            <span
                                style={{
                                    marginLeft: "auto",
                                    background: "rgba(245,158,11,0.15)",
                                    color: "#F59E0B",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    padding: "2px 7px",
                                    borderRadius: 6,
                                }}
                            >
                                {lowStock.length}
                            </span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            {lowStock.slice(0, 4).map((p) => (
                                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    <p style={{ color: "#94A3B8", fontSize: 12, margin: 0, fontFamily: "monospace" }}>
                                        {p.sku}
                                    </p>
                                    <span style={{ color: "#F59E0B", fontSize: 12, fontWeight: 700 }}>
                                        {p.stockQty} left
                                    </span>
                                </div>
                            ))}
                            {lowStock.length === 0 && (
                                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                    <IconCircleCheck size={14} color="#4ADE80" />
                                    <p style={{ color: "#475569", fontSize: 12, margin: 0 }}>All stock levels OK</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Out of Stock */}
                    <div
                        style={{
                            background: "rgba(239,68,68,0.05)",
                            border: "1px solid rgba(239,68,68,0.15)",
                            borderRadius: 16,
                            padding: "1.25rem",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "0.75rem" }}>
                            <IconClock size={15} color="#F87171" />
                            <h2 style={{ color: "#F1F5F9", fontSize: 14, fontWeight: 700, margin: 0 }}>Out of Stock</h2>
                            <span
                                style={{
                                    marginLeft: "auto",
                                    background: "rgba(239,68,68,0.15)",
                                    color: "#F87171",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    padding: "2px 7px",
                                    borderRadius: 6,
                                }}
                            >
                                {outOfStock.length}
                            </span>
                        </div>
                        {outOfStock.slice(0, 3).map((p) => (
                            <p key={p.id} style={{ color: "#94A3B8", fontSize: 12, fontFamily: "monospace", margin: "4px 0" }}>
                                {p.sku} — {p.shortName}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
