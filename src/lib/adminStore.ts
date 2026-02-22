// ============================================================
// NADauto — Admin Store: Mock Orders & Analytics Data
// ============================================================

export type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface OrderItem {
    sku: string;
    name: string;
    qty: number;
    unitPrice: number;
}

export interface Order {
    id: string;
    customer: string;
    email: string;
    date: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    city: string;
    province: string;
}

export interface MonthlyRevenue {
    month: string;
    revenue: number;
    orders: number;
}

export interface CategoryRevenue {
    category: string;
    revenue: number;
    units: number;
}

export interface TopSku {
    sku: string;
    name: string;
    unitsSold: number;
    revenue: number;
}

export const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-10041",
        customer: "James Morrow",
        email: "j.morrow@email.com",
        date: "2026-02-20",
        items: [
            { sku: "31311", name: "Rotor 31311 — Honda Civic Front", qty: 2, unitPrice: 28.0 },
            { sku: "CBP-HON-01", name: "Ceramic Brake Pad — Honda CR-V", qty: 1, unitPrice: 26.0 },
        ],
        total: 82.0,
        status: "Delivered",
        city: "Toronto",
        province: "ON",
    },
    {
        id: "ORD-10042",
        customer: "Sara Leblanc",
        email: "sara.lb@email.com",
        date: "2026-02-21",
        items: [{ sku: "31434", name: "Rotor 31434 — Toyota RAV4 Front", qty: 2, unitPrice: 41.0 }],
        total: 82.0,
        status: "Shipped",
        city: "Montréal",
        province: "QC",
    },
    {
        id: "ORD-10043",
        customer: "Devon Patel",
        email: "d.patel@email.com",
        date: "2026-02-21",
        items: [{ sku: "AXS-HON-01", name: "Axle Shaft — Honda Civic / Accord", qty: 1, unitPrice: 95.0 }],
        total: 95.0,
        status: "Processing",
        city: "Brampton",
        province: "ON",
    },
    {
        id: "ORD-10044",
        customer: "Lena Kowalski",
        email: "lena.k@email.com",
        date: "2026-02-22",
        items: [
            { sku: "31257", name: "Front Rotor 31257 — Honda Fit", qty: 2, unitPrice: 40.0 },
            { sku: "FLT-UNI-01", name: "Premium Oil Filter", qty: 3, unitPrice: 12.0 },
        ],
        total: 116.0,
        status: "Pending",
        city: "Ottawa",
        province: "ON",
    },
    {
        id: "ORD-10045",
        customer: "Marcus Tremblay",
        email: "m.tremblay@email.com",
        date: "2026-02-22",
        items: [{ sku: "31395", name: "Rotor 31395 — Infiniti G35/G37", qty: 4, unitPrice: 52.0 }],
        total: 208.0,
        status: "Pending",
        city: "Longueuil",
        province: "QC",
    },
    {
        id: "ORD-10046",
        customer: "Aisha Ndiaye",
        email: "a.ndiaye@email.com",
        date: "2026-02-19",
        items: [{ sku: "CBP-TOY-01", name: "Ceramic Brake Pad — Toyota Camry", qty: 2, unitPrice: 28.0 }],
        total: 56.0,
        status: "Delivered",
        city: "Calgary",
        province: "AB",
    },
    {
        id: "ORD-10047",
        customer: "Tyler Nguyen",
        email: "t.nguyen@email.com",
        date: "2026-02-18",
        items: [
            { sku: "31373", name: "Rotor 31373 — Mazda3 Front 2.0L", qty: 2, unitPrice: 27.0 },
            { sku: "NCC-HON-01", name: "Non-Coated Rotor — Honda Accord", qty: 2, unitPrice: 29.0 },
        ],
        total: 112.0,
        status: "Shipped",
        city: "Vancouver",
        province: "BC",
    },
    {
        id: "ORD-10048",
        customer: "Priya Sharma",
        email: "p.sharma@email.com",
        date: "2026-02-17",
        items: [{ sku: "31505", name: "Front Rotor 31505 — Toyota Corolla", qty: 2, unitPrice: 38.0 }],
        total: 76.0,
        status: "Cancelled",
        city: "Mississauga",
        province: "ON",
    },
];

export const MONTHLY_REVENUE: MonthlyRevenue[] = [
    { month: "Mar", revenue: 3240, orders: 41 },
    { month: "Apr", revenue: 4180, orders: 53 },
    { month: "May", revenue: 3870, orders: 49 },
    { month: "Jun", revenue: 5120, orders: 65 },
    { month: "Jul", revenue: 4750, orders: 60 },
    { month: "Aug", revenue: 5480, orders: 70 },
    { month: "Sep", revenue: 6210, orders: 79 },
    { month: "Oct", revenue: 7340, orders: 93 },
    { month: "Nov", revenue: 8920, orders: 113 },
    { month: "Dec", revenue: 9870, orders: 125 },
    { month: "Jan", revenue: 7120, orders: 90 },
    { month: "Feb", revenue: 6450, orders: 82 },
];

export const CATEGORY_REVENUE: CategoryRevenue[] = [
    { category: "Rotors", revenue: 28400, units: 712 },
    { category: "Axle Shafts", revenue: 11400, units: 120 },
    { category: "Brake Ceramic Pads", revenue: 8960, units: 320 },
    { category: "Filters", revenue: 4800, units: 400 },
    { category: "Rotor Non-Coated", revenue: 3190, units: 110 },
];

export const TOP_SKUS: TopSku[] = [
    { sku: "31311", name: "Rotor 31311 — Honda Civic Front", unitsSold: 184, revenue: 5152 },
    { sku: "31434", name: "Rotor 31434 — Toyota RAV4 Front", unitsSold: 141, revenue: 5781 },
    { sku: "31505", name: "Front Rotor 31505 — Toyota Corolla", unitsSold: 128, revenue: 4864 },
    { sku: "CBP-TOY-01", name: "Ceramic Brake Pad — Toyota Camry", unitsSold: 112, revenue: 3136 },
    { sku: "AXS-HON-01", name: "Axle Shaft — Honda Civic / Accord", unitsSold: 94, revenue: 8930 },
];

export const ANALYTICS_SUMMARY = {
    totalRevenue: 72550,
    totalOrders: 820,
    avgOrderValue: 88.48,
    totalCustomers: 612,
    conversionRate: 3.2,
    returnRate: 1.8,
};
