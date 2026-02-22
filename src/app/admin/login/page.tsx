"use client";

import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { useRouter } from "next/navigation";
import NADLogo from "@/components/NADLogo";
import { IconLock, IconAlertCircle } from "@tabler/icons-react";

export default function LoginPage() {
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const { login } = useAdmin();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (login(password)) {
            router.push("/admin");
        } else {
            setError(true);
            setPassword("");
        }
    };

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0F172A", padding: "1.5rem" }}>
            <div style={{ width: "100%", maxWidth: 400 }}>
                {/* Logo */}
                <div style={{ textAlign: "center", marginBottom: "2.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <NADLogo size={44} variant="full" />
                    <p style={{ color: "#475569", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4 }}>
                        Admin Portal
                    </p>
                </div>

                {/* Login Card */}
                <div
                    style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 20,
                        padding: "2rem",
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <h1 style={{ color: "#F8FAFC", fontSize: 20, fontWeight: 800, margin: "0 0 0.5rem" }}>Sign In</h1>
                    <p style={{ color: "#475569", fontSize: 14, margin: "0 0 1.5rem" }}>Enter your admin credentials to continue</p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <div style={{ position: "relative" }}>
                            <IconLock size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
                            <input
                                type="password"
                                placeholder="Access Password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError(false);
                                }}
                                style={{
                                    width: "100%",
                                    padding: "0.75rem 0.75rem 0.75rem 2.5rem",
                                    background: "rgba(255,255,255,0.06)",
                                    border: error ? "1px solid #DC2626" : "1px solid rgba(255,255,255,0.1)",
                                    borderRadius: 12,
                                    color: "#F1F5F9",
                                    fontSize: 14,
                                    outline: "none",
                                    transition: "all 0.15s",
                                }}
                            />
                        </div>

                        {error && (
                            <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#F87171", fontSize: 12, fontWeight: 600 }}>
                                <IconAlertCircle size={14} />
                                Invalid access password
                            </div>
                        )}

                        <button
                            type="submit"
                            style={{
                                marginTop: "0.5rem",
                                padding: "0.75rem",
                                background: "linear-gradient(135deg,#DC2626,#B91C1C)",
                                color: "#fff",
                                border: "none",
                                borderRadius: 12,
                                fontSize: 14,
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                        >
                            Access Portal
                        </button>
                    </form>
                </div>

                <p style={{ textAlign: "center", color: "#334155", fontSize: 12, marginTop: "2rem" }}>
                    &copy; 2026 NA Discount Parts Inc.
                </p>
            </div>
        </div>
    );
}
