"use client";

interface StatCardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    change?: number; // percentage, positive = green
    sub?: string;
    accent?: string;
}

export default function StatCard({ label, value, icon, change, sub, accent = "#DC2626" }: StatCardProps) {
    return (
        <div
            style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16,
                padding: "1.25rem 1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                transition: "border-color 0.2s",
            }}
        >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ color: "#94A3B8", fontSize: 13, fontWeight: 600 }}>{label}</span>
                <div
                    style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: `${accent}22`,
                        border: `1px solid ${accent}44`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: accent,
                    }}
                >
                    {icon}
                </div>
            </div>

            <div>
                <p style={{ color: "#F8FAFC", fontSize: 28, fontWeight: 800, lineHeight: 1, fontFamily: "monospace" }}>
                    {value}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                    {change !== undefined && (
                        <span
                            style={{
                                fontSize: 11,
                                fontWeight: 700,
                                color: change >= 0 ? "#4ADE80" : "#F87171",
                                background: change >= 0 ? "rgba(74,222,128,0.12)" : "rgba(248,113,113,0.12)",
                                padding: "2px 6px",
                                borderRadius: 6,
                            }}
                        >
                            {change >= 0 ? "+" : ""}{change}%
                        </span>
                    )}
                    {sub && <span style={{ color: "#475569", fontSize: 12 }}>{sub}</span>}
                </div>
            </div>
        </div>
    );
}
