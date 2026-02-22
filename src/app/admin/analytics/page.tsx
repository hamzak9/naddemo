"use client";

import { MONTHLY_REVENUE, CATEGORY_REVENUE, TOP_SKUS, ANALYTICS_SUMMARY } from "@/lib/adminStore";
import { useAdmin } from "@/context/AdminContext";
import StatCard from "@/components/admin/StatCard";
import {
    IconCurrencyDollar,
    IconUsers,
    IconShoppingBag,
    IconRefresh,
} from "@tabler/icons-react";

const maxRev = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));
const maxCatRev = Math.max(...CATEGORY_REVENUE.map((c) => c.revenue));

const CAT_COLORS = ["#DC2626", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

export default function AnalyticsPage() {
    const { orders } = useAdmin();
    const statusCounts = orders.reduce((acc, o) => {
        acc[o.status] = (acc[o.status] ?? 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const STATUS_COLORS: Record<string, string> = {
        Pending: "#F59E0B",
        Processing: "#3B82F6",
        Shipped: "#8B5CF6",
        Delivered: "#10B981",
        Cancelled: "#EF4444",
    };

    const totalStatusOrders = Object.values(statusCounts).reduce((a, b) => a + b, 0);

    // SVG line chart for revenue
    const chartW = 680;
    const chartH = 160;
    const pts = MONTHLY_REVENUE.map((m, i) => {
        const x = (i / (MONTHLY_REVENUE.length - 1)) * chartW;
        const y = chartH - (m.revenue / maxRev) * chartH;
        return { x, y, ...m };
    });
    const polyline = pts.map((p) => `${p.x},${p.y}`).join(" ");
    const area = `M${pts[0].x},${chartH} ` + pts.map((p) => `L${p.x},${p.y}`).join(" ") + ` L${pts[pts.length - 1].x},${chartH} Z`;

    return (
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ marginBottom: "1.75rem" }}>
                <h1 style={{ color: "#F8FAFC", fontSize: 24, fontWeight: 800, margin: 0 }}>Analytics</h1>
                <p style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>12-month performance overview</p>
            </div>

            {/* KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
                <StatCard label="Total Revenue" value={`$${ANALYTICS_SUMMARY.totalRevenue.toLocaleString()}`} icon={<IconCurrencyDollar size={18} />} change={12.5} sub="all time" accent="#DC2626" />
                <StatCard label="Total Orders" value={ANALYTICS_SUMMARY.totalOrders.toLocaleString()} icon={<IconShoppingBag size={18} />} change={8.1} sub="all time" accent="#3B82F6" />
                <StatCard label="Total Customers" value={ANALYTICS_SUMMARY.totalCustomers} icon={<IconUsers size={18} />} change={15.3} sub="all time" accent="#10B981" />
                <StatCard label="Return Rate" value={`${ANALYTICS_SUMMARY.returnRate}%`} icon={<IconRefresh size={18} />} change={-0.4} sub="vs prev period" accent="#8B5CF6" />
            </div>

            {/* Revenue Line Chart */}
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.5rem", marginBottom: "1.25rem" }}>
                <h2 style={{ color: "#F1F5F9", fontSize: 16, fontWeight: 700, margin: "0 0 1.25rem" }}>Revenue Trend (Last 12 Months)</h2>
                <div style={{ overflowX: "auto" }}>
                    <svg width={chartW + 20} height={chartH + 48} style={{ display: "block" }}>
                        <defs>
                            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d={area} fill="url(#areaGrad)" />
                        <polyline points={polyline} fill="none" stroke="#DC2626" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
                        {pts.map((p) => (
                            <circle key={p.month} cx={p.x} cy={p.y} r={4} fill="#DC2626" stroke="#0F172A" strokeWidth={2} />
                        ))}
                        {pts.map((p) => (
                            <text key={`l-${p.month}`} x={p.x} y={chartH + 22} textAnchor="middle" fontSize={10} fill="#475569">
                                {p.month}
                            </text>
                        ))}
                        {pts.map((p) => (
                            <text key={`v-${p.month}`} x={p.x} y={p.y - 10} textAnchor="middle" fontSize={9} fill="#94A3B8">
                                ${(p.revenue / 1000).toFixed(1)}k
                            </text>
                        ))}
                    </svg>
                </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
                {/* Category Revenue Bars */}
                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.5rem" }}>
                    <h2 style={{ color: "#F1F5F9", fontSize: 15, fontWeight: 700, margin: "0 0 1.25rem" }}>Revenue by Category</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                        {CATEGORY_REVENUE.map((c, i) => (
                            <div key={c.category}>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                                    <span style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 600 }}>{c.category}</span>
                                    <span style={{ color: CAT_COLORS[i], fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>
                                        ${c.revenue.toLocaleString()}
                                    </span>
                                </div>
                                <div style={{ height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden" }}>
                                    <div
                                        style={{
                                            height: "100%",
                                            width: `${(c.revenue / maxCatRev) * 100}%`,
                                            background: `linear-gradient(90deg, ${CAT_COLORS[i]}, ${CAT_COLORS[i]}88)`,
                                            borderRadius: 4,
                                        }}
                                    />
                                </div>
                                <p style={{ color: "#475569", fontSize: 11, margin: "4px 0 0" }}>{c.units} units sold</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Orders by Status */}
                <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.5rem" }}>
                    <h2 style={{ color: "#F1F5F9", fontSize: 15, fontWeight: 700, margin: "0 0 1.25rem" }}>Orders by Status</h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {Object.entries(statusCounts).map(([status, count]) => {
                            const color = STATUS_COLORS[status] ?? "#94A3B8";
                            const pct = ((count / totalStatusOrders) * 100).toFixed(0);
                            return (
                                <div key={status}>
                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                            <span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }} />
                                            <span style={{ color: "#E2E8F0", fontSize: 13 }}>{status}</span>
                                        </div>
                                        <span style={{ color: "#94A3B8", fontSize: 12, fontFamily: "monospace" }}>{count} ({pct}%)</span>
                                    </div>
                                    <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
                                        <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 3, transition: "width 0.5s" }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Conversion Rate */}
                    <div style={{ marginTop: "1.5rem", padding: "1rem", background: "rgba(255,255,255,0.04)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.06)" }}>
                        <p style={{ color: "#475569", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 6px" }}>Conversion Rate</p>
                        <p style={{ color: "#4ADE80", fontSize: 26, fontWeight: 800, fontFamily: "monospace", margin: 0 }}>{ANALYTICS_SUMMARY.conversionRate}%</p>
                        <p style={{ color: "#475569", fontSize: 11, margin: "4px 0 0" }}>Visitors who complete a purchase</p>
                    </div>
                </div>
            </div>

            {/* Top SKUs Table */}
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "1.5rem" }}>
                <h2 style={{ color: "#F1F5F9", fontSize: 15, fontWeight: 700, margin: "0 0 1rem" }}>Top 5 Selling SKUs</h2>
                <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                                {["Rank", "SKU", "Product", "Units Sold", "Revenue"].map((h) => (
                                    <th key={h} style={{ padding: "0.625rem 0.875rem", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {TOP_SKUS.map((s, i) => (
                                <tr
                                    key={s.sku}
                                    style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.03)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                                >
                                    <td style={{ padding: "0.75rem 0.875rem" }}>
                                        <span style={{ color: i === 0 ? "#F59E0B" : "#475569", fontWeight: 800, fontSize: 14, fontFamily: "monospace" }}>
                                            #{i + 1}
                                        </span>
                                    </td>
                                    <td style={{ padding: "0.75rem 0.875rem" }}>
                                        <span style={{ color: "#94A3B8", fontSize: 12, fontFamily: "monospace", background: "rgba(255,255,255,0.05)", padding: "2px 7px", borderRadius: 5 }}>
                                            {s.sku}
                                        </span>
                                    </td>
                                    <td style={{ padding: "0.75rem 0.875rem" }}>
                                        <span style={{ color: "#E2E8F0", fontSize: 13 }}>{s.name}</span>
                                    </td>
                                    <td style={{ padding: "0.75rem 0.875rem" }}>
                                        <span style={{ color: "#4ADE80", fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>{s.unitsSold}</span>
                                    </td>
                                    <td style={{ padding: "0.75rem 0.875rem" }}>
                                        <span style={{ color: "#F1F5F9", fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>${s.revenue.toLocaleString()}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
