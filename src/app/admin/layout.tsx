"use client";

import { AdminProvider, useAdmin } from "@/context/AdminContext";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

function AdminGuard({ children }: { children: React.ReactNode }) {
    const { isLoggedIn } = useAdmin();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        if (!isLoggedIn && pathname !== "/admin/login") {
            router.push("/admin/login");
        }
    }, [isLoggedIn, pathname, router]);

    // If on login page, just show children
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    // If not logged in and not on login page, show nothing (redirecting)
    if (!isLoggedIn) {
        return null;
    }

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#0F172A" }}>
            <AdminSidebar />
            <main style={{ flex: 1, marginLeft: 240, padding: "2rem", overflowY: "auto" }}>
                {children}
            </main>
        </div>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <AdminProvider>
            <AdminGuard>{children}</AdminGuard>
        </AdminProvider>
    );
}
