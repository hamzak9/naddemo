"use client";

import Link from "next/link";
import NADLogo from "../NADLogo";
import { usePathname } from "next/navigation";
import {
    IconLayoutDashboard,
    IconPackage,
    IconShoppingCart,
    IconChartBar,
    IconArrowLeft,
} from "@tabler/icons-react";

const NAV_ITEMS = [
    { href: "/admin", label: "Dashboard", icon: IconLayoutDashboard, exact: true },
    { href: "/admin/products", label: "Products", icon: IconPackage },
    { href: "/admin/orders", label: "Orders", icon: IconShoppingCart },
    { href: "/admin/analytics", label: "Analytics", icon: IconChartBar },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                bottom: 0,
                width: 240,
                background: "linear-gradient(180deg,#0C1A2E 0%,#0F172A 100%)",
                borderRight: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                flexDirection: "column",
                zIndex: 100,
            }}
        >
            {/* Logo */}
            <div
                style={{
                    padding: "1.25rem 1.25rem",
                    borderBottom: "1px solid rgba(255,255,255,0.07)",
                }}
            >
                <Link href="/">
                    <NADLogo size={34} variant="full" />
                </Link>
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: 4 }}>
                {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
                    const isActive = exact ? pathname === href : pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.75rem",
                                padding: "0.6rem 0.875rem",
                                borderRadius: 10,
                                textDecoration: "none",
                                fontWeight: 600,
                                fontSize: 13.5,
                                transition: "all 0.15s",
                                background: isActive ? "rgba(220,38,38,0.15)" : "transparent",
                                color: isActive ? "#FCA5A5" : "#94A3B8",
                                border: isActive ? "1px solid rgba(220,38,38,0.25)" : "1px solid transparent",
                            }}
                        >
                            <Icon size={17} />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {/* Back to store */}
            <div style={{ padding: "1rem 0.75rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                <Link
                    href="/"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.625rem",
                        padding: "0.6rem 0.875rem",
                        borderRadius: 10,
                        textDecoration: "none",
                        fontWeight: 600,
                        fontSize: 13,
                        color: "#475569",
                        transition: "all 0.15s",
                    }}
                >
                    <IconArrowLeft size={15} />
                    Back to Store
                </Link>
            </div>
        </aside>
    );
}
