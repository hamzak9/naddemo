// ============================================================
// NA Discount Parts — TypeScript Interfaces
// Structured to map to PostgreSQL fitment & product tables
// ============================================================

export interface Compatibility {
    year: number;
    make: string;
    model: string;
    trim?: string;
    engine?: string;
    position?: "Front" | "Rear" | "Front & Rear" | "Left" | "Right";
    notes?: string;
}

export interface Product {
    id: string;
    sku: string;           // e.g. "31311" — displayed in JetBrains Mono
    name: string;
    shortName: string;
    description?: string;
    price: number;
    salePrice?: number;
    category: Category;
    brand: Brand;
    image: string;
    images?: string[];
    inStock: boolean;
    stockQty?: number;
    compatibility: Compatibility[];  // → PostgreSQL fitment table
    tags?: string[];
    weight?: number;       // lbs
    specs?: Record<string, string>;
    createdAt?: string;
    featured?: boolean;
}

export type Category =
    | "Rotors"
    | "Rotor Non-Coated"
    | "Brake Ceramic Pads"
    | "Axle Shafts"
    | "Filters"
    | "Other";

export type Brand = "Honda" | "Toyota" | "Mazda" | "Infiniti" | "Universal";

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface YMMFilter {
    year: number | null;
    make: string | null;
    model: string | null;
}

export interface FilterState {
    ymm: YMMFilter;
    categories: Category[];
    brands: Brand[];
    inStockOnly: boolean;
    priceMax: number;
    sortBy: SortOption;
    search: string;
}

export type SortOption =
    | "featured"
    | "price-asc"
    | "price-desc"
    | "newest"
    | "best-selling";

export interface SearchResult {
    type: "product" | "category" | "brand";
    id: string;
    title: string;
    subtitle?: string;
    sku?: string;
    href: string;
}
