"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { PRODUCTS as INITIAL_PRODUCTS } from "@/lib/data";
import { MOCK_ORDERS } from "@/lib/adminStore";
import type { Product } from "@/lib/types";
import type { Order, OrderStatus } from "@/lib/adminStore";

interface AdminContextValue {
    products: Product[];
    addProduct: (p: Omit<Product, "id">) => void;
    updateProduct: (id: string, updates: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    orders: Order[];
    updateOrderStatus: (id: string, status: OrderStatus) => void;
    isLoggedIn: boolean;
    login: (pwd: string) => boolean;
    logout: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

const LS_KEY = "nadauto_admin_products";

function loadProducts(): Product[] {
    if (typeof window === "undefined") return INITIAL_PRODUCTS;
    try {
        const stored = localStorage.getItem(LS_KEY);
        if (stored) return JSON.parse(stored) as Product[];
    } catch {
        /* ignore */
    }
    return INITIAL_PRODUCTS;
}

function saveProducts(products: Product[]) {
    try {
        localStorage.setItem(LS_KEY, JSON.stringify(products));
    } catch {
        /* ignore */
    }
}

export function AdminProvider({ children }: { children: React.ReactNode }) {
    const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
    const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
    const [hydrated, setHydrated] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setProducts(loadProducts());
        const session = localStorage.getItem("nadauto_admin_session");
        if (session === "true") setIsLoggedIn(true);
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (hydrated) saveProducts(products);
    }, [products, hydrated]);

    const login = useCallback((pwd: string) => {
        // Simple demo password
        if (pwd === "nadadmin2026") {
            setIsLoggedIn(true);
            localStorage.setItem("nadauto_admin_session", "true");
            return true;
        }
        return false;
    }, []);

    const logout = useCallback(() => {
        setIsLoggedIn(false);
        localStorage.removeItem("nadauto_admin_session");
    }, []);

    const addProduct = useCallback((p: Omit<Product, "id">) => {
        const newProduct: Product = {
            ...p,
            id: `p${Date.now()}`,
        };
        setProducts((prev) => [newProduct, ...prev]);
    }, []);

    const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
        setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    }, []);

    const deleteProduct = useCallback((id: string) => {
        setProducts((prev) => prev.filter((p) => p.id !== id));
    }, []);

    const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    }, []);

    return (
        <AdminContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
                deleteProduct,
                orders,
                updateOrderStatus,
                isLoggedIn,
                login,
                logout,
            }}
        >
            {children}
        </AdminContext.Provider>
    );
}

export function useAdmin() {
    const ctx = useContext(AdminContext);
    if (!ctx) throw new Error("useAdmin must be used inside AdminProvider");
    return ctx;
}
