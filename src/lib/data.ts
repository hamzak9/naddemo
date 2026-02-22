// ============================================================
// NA Discount Parts — Mock Data
// Schema designed to map to PostgreSQL fitment & product tables
// ============================================================

import type { Product, Category, Brand } from "./types";

export const CATEGORIES: Category[] = [
    "Rotors",
    "Rotor Non-Coated",
    "Brake Ceramic Pads",
    "Axle Shafts",
    "Filters",
];

export const BRANDS: Brand[] = ["Honda", "Toyota", "Mazda", "Infiniti"];

export const MAKES = ["Honda", "Toyota", "Mazda", "Infiniti"];

export const MODELS_BY_MAKE: Record<string, string[]> = {
    Honda: ["Civic", "Accord", "CR-V", "Pilot", "Odyssey", "Ridgeline", "Fit"],
    Toyota: ["Camry", "Corolla", "RAV4", "Prius", "Sienna", "Yaris", "Highlander"],
    Mazda: ["Mazda3", "CX-5", "CX-9"],
    Infiniti: ["G35", "G37", "Q50"],
};

export const YEARS = Array.from({ length: 36 }, (_, i) => 2025 - i); // 1990–2025

export const PRODUCTS: Product[] = [
    {
        id: "p001",
        sku: "31257",
        name: "Front Rotor 31257 — Honda Fit",
        shortName: "Front Rotor 31257",
        description: "OEM-quality coated front brake rotor. Precision-machined for direct OEM replacement.",
        price: 40.00,
        category: "Rotors",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 48,
        featured: true,
        compatibility: [
            { year: 2009, make: "Honda", model: "Fit", position: "Front" },
            { year: 2010, make: "Honda", model: "Fit", position: "Front" },
            { year: 2011, make: "Honda", model: "Fit", position: "Front" },
            { year: 2012, make: "Honda", model: "Fit", position: "Front" },
            { year: 2013, make: "Honda", model: "Fit", position: "Front" },
            { year: 2014, make: "Honda", model: "Fit", position: "Front" },
        ],
        specs: { "Diameter": "255mm", "Thickness": "20mm", "Coating": "E-Coat" },
        tags: ["front", "coated", "fit"],
    },
    {
        id: "p002",
        sku: "31311",
        name: "Rotor 31311 — Honda Civic Front",
        shortName: "Rotor 31311 Civic",
        price: 35.00,
        salePrice: 28.00,
        category: "Rotors",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 62,
        featured: true,
        compatibility: [
            { year: 2006, make: "Honda", model: "Civic", position: "Front" },
            { year: 2007, make: "Honda", model: "Civic", position: "Front" },
            { year: 2008, make: "Honda", model: "Civic", position: "Front" },
            { year: 2009, make: "Honda", model: "Civic", position: "Front" },
            { year: 2010, make: "Honda", model: "Civic", position: "Front" },
            { year: 2011, make: "Honda", model: "Civic", position: "Front" },
        ],
        specs: { "Diameter": "262mm", "Thickness": "22mm", "Coating": "E-Coat" },
        tags: ["front", "coated", "sale"],
    },
    {
        id: "p003",
        sku: "31505",
        name: "Front Rotor 31505 — Toyota Corolla",
        shortName: "Rotor 31505 Corolla",
        price: 38.00,
        category: "Rotors",
        brand: "Toyota",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Brake_disc_%28drilled%29.jpg/640px-Brake_disc_%28drilled%29.jpg",
        inStock: true,
        stockQty: 34,
        featured: true,
        compatibility: [
            { year: 2009, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2010, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2011, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2012, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2013, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2014, make: "Toyota", model: "Corolla", position: "Front" },
            { year: 2015, make: "Toyota", model: "Corolla", position: "Front" },
        ],
        specs: { "Diameter": "276mm", "Thickness": "24mm", "Coating": "E-Coat" },
        tags: ["front", "coated"],
    },
    {
        id: "p004",
        sku: "31363",
        name: "Rotor 31363 — Mazda3 2.5L Front",
        shortName: "Rotor 31363 Mazda3",
        price: 36.00,
        category: "Rotors",
        brand: "Mazda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Brake_disc_%28drilled%29.jpg/640px-Brake_disc_%28drilled%29.jpg",
        inStock: true,
        stockQty: 27,
        featured: true,
        compatibility: [
            { year: 2006, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
            { year: 2007, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
            { year: 2008, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
            { year: 2009, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
            { year: 2010, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
            { year: 2011, make: "Mazda", model: "Mazda3", engine: "2.5L", position: "Front" },
        ],
        specs: { "Diameter": "280mm", "Thickness": "25mm", "Coating": "E-Coat" },
        tags: ["front", "coated", "2.5L"],
    },
    {
        id: "p005",
        sku: "31365",
        name: "Rotor 31365 — Mazda3 2.0L Front",
        shortName: "Rotor 31365 Mazda3",
        price: 34.00,
        category: "Rotors",
        brand: "Mazda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 19,
        compatibility: [
            { year: 2004, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
            { year: 2005, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
            { year: 2006, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
            { year: 2007, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
            { year: 2008, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
            { year: 2009, make: "Mazda", model: "Mazda3", engine: "2.0L", position: "Front" },
        ],
        specs: { "Diameter": "265mm", "Thickness": "22mm", "Coating": "E-Coat" },
        tags: ["front", "coated", "2.0L"],
    },
    {
        id: "p006",
        sku: "31373",
        name: "Rotor 31373 — Mazda3 Front 2.0L",
        shortName: "Rotor 31373",
        price: 33.00,
        salePrice: 27.00,
        category: "Rotors",
        brand: "Mazda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 44,
        compatibility: [
            { year: 2010, make: "Mazda", model: "Mazda3", position: "Front" },
            { year: 2011, make: "Mazda", model: "Mazda3", position: "Front" },
            { year: 2012, make: "Mazda", model: "Mazda3", position: "Front" },
            { year: 2013, make: "Mazda", model: "Mazda3", position: "Front" },
        ],
        specs: { "Diameter": "268mm", "Thickness": "22mm", "Coating": "E-Coat" },
        tags: ["front", "coated", "sale"],
    },
    {
        id: "p007",
        sku: "31395",
        name: "Rotor 31395 — Infiniti G35/G37",
        shortName: "Rotor 31395 G35",
        price: 52.00,
        category: "Rotors",
        brand: "Infiniti",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Brake_disc_%28drilled%29.jpg/640px-Brake_disc_%28drilled%29.jpg",
        inStock: true,
        stockQty: 12,
        compatibility: [
            { year: 2003, make: "Infiniti", model: "G35", position: "Front" },
            { year: 2004, make: "Infiniti", model: "G35", position: "Front" },
            { year: 2005, make: "Infiniti", model: "G37", position: "Front" },
        ],
        specs: { "Diameter": "324mm", "Thickness": "30mm", "Coating": "Plain" },
        tags: ["front", "infiniti"],
    },
    {
        id: "p008",
        sku: "31398",
        name: "Rotor 31398 — Honda Ridgeline Rear",
        shortName: "Rotor 31398 Ridgeline",
        price: 44.00,
        category: "Rotors",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 21,
        featured: true,
        compatibility: [
            { year: 2006, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2007, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2008, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2009, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2010, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2011, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2012, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2013, make: "Honda", model: "Ridgeline", position: "Rear" },
            { year: 2014, make: "Honda", model: "Ridgeline", position: "Rear" },
        ],
        specs: { "Diameter": "298mm", "Thickness": "20mm", "Coating": "E-Coat" },
        tags: ["rear", "coated"],
    },
    {
        id: "p009",
        sku: "31434",
        name: "Rotor 31434 — Toyota RAV4 Front",
        shortName: "Rotor 31434 RAV4",
        price: 41.00,
        category: "Rotors",
        brand: "Toyota",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Brake_disc_%28drilled%29.jpg/640px-Brake_disc_%28drilled%29.jpg",
        inStock: true,
        stockQty: 37,
        featured: true,
        compatibility: [
            { year: 2013, make: "Toyota", model: "RAV4", position: "Front" },
            { year: 2014, make: "Toyota", model: "RAV4", position: "Front" },
            { year: 2015, make: "Toyota", model: "RAV4", position: "Front" },
            { year: 2016, make: "Toyota", model: "RAV4", position: "Front" },
            { year: 2017, make: "Toyota", model: "RAV4", position: "Front" },
            { year: 2018, make: "Toyota", model: "RAV4", position: "Front" },
        ],
        specs: { "Diameter": "296mm", "Thickness": "28mm", "Coating": "E-Coat" },
        tags: ["front", "coated"],
    },
    {
        id: "p010",
        sku: "NCC-HON-01",
        name: "Non-Coated Rotor — Honda Accord",
        shortName: "NC Rotor Accord",
        price: 29.00,
        category: "Rotor Non-Coated",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Brake_disc_and_caliper.jpg/640px-Brake_disc_and_caliper.jpg",
        inStock: true,
        stockQty: 55,
        compatibility: [
            { year: 2008, make: "Honda", model: "Accord", position: "Front" },
            { year: 2009, make: "Honda", model: "Accord", position: "Front" },
            { year: 2010, make: "Honda", model: "Accord", position: "Front" },
            { year: 2011, make: "Honda", model: "Accord", position: "Front" },
            { year: 2012, make: "Honda", model: "Accord", position: "Front" },
        ],
        specs: { "Diameter": "320mm", "Thickness": "28mm", "Coating": "None" },
        tags: ["front", "non-coated"],
    },
    {
        id: "p011",
        sku: "CBP-TOY-01",
        name: "Ceramic Brake Pad — Toyota Camry",
        shortName: "Ceramic Pad Camry",
        price: 28.00,
        category: "Brake Ceramic Pads",
        brand: "Toyota",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Ceramic_brake_pads.jpg/640px-Ceramic_brake_pads.jpg",
        inStock: true,
        stockQty: 88,
        featured: true,
        compatibility: [
            { year: 2012, make: "Toyota", model: "Camry", position: "Front" },
            { year: 2013, make: "Toyota", model: "Camry", position: "Front" },
            { year: 2014, make: "Toyota", model: "Camry", position: "Front" },
            { year: 2015, make: "Toyota", model: "Camry", position: "Front" },
            { year: 2016, make: "Toyota", model: "Camry", position: "Front" },
            { year: 2017, make: "Toyota", model: "Camry", position: "Front" },
        ],
        specs: { "Compound": "Ceramic", "Dust Level": "Low", "Noise Level": "Very Low" },
        tags: ["ceramic", "front", "low-dust"],
    },
    {
        id: "p012",
        sku: "CBP-HON-01",
        name: "Ceramic Brake Pad — Honda CR-V",
        shortName: "Ceramic Pad CR-V",
        price: 26.00,
        category: "Brake Ceramic Pads",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Ceramic_brake_pads.jpg/640px-Ceramic_brake_pads.jpg",
        inStock: true,
        stockQty: 71,
        compatibility: [
            { year: 2012, make: "Honda", model: "CR-V", position: "Front" },
            { year: 2013, make: "Honda", model: "CR-V", position: "Front" },
            { year: 2014, make: "Honda", model: "CR-V", position: "Front" },
            { year: 2015, make: "Honda", model: "CR-V", position: "Front" },
            { year: 2016, make: "Honda", model: "CR-V", position: "Front" },
        ],
        specs: { "Compound": "Ceramic", "Dust Level": "Low", "Noise Level": "Low" },
        tags: ["ceramic", "front", "low-dust"],
    },
    {
        id: "p013",
        sku: "AXS-HON-01",
        name: "Axle Shaft — Honda Civic / Accord",
        shortName: "Axle Shaft Civic",
        price: 95.00,
        category: "Axle Shafts",
        brand: "Honda",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Cv_joint_assembly.jpg/640px-Cv_joint_assembly.jpg",
        inStock: true,
        stockQty: 8,
        compatibility: [
            { year: 2006, make: "Honda", model: "Civic", position: "Front" },
            { year: 2007, make: "Honda", model: "Civic", position: "Front" },
            { year: 2008, make: "Honda", model: "Civic", position: "Front" },
            { year: 2009, make: "Honda", model: "Accord", position: "Front" },
            { year: 2010, make: "Honda", model: "Accord", position: "Front" },
        ],
        specs: { "Type": "OEM Replacement", "Material": "Chrome-Moly Steel", "Warranty": "1 Year" },
        tags: ["axle", "front"],
    },
    {
        id: "p014",
        sku: "FLT-UNI-01",
        name: "Premium Oil Filter — Honda / Toyota",
        shortName: "Oil Filter Universal",
        price: 12.00,
        category: "Filters",
        brand: "Universal" as Brand,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Oil_filter_cutaway.JPG/480px-Oil_filter_cutaway.JPG",
        inStock: true,
        stockQty: 200,
        compatibility: [
            { year: 2005, make: "Honda", model: "Civic" },
            { year: 2006, make: "Honda", model: "Civic" },
            { year: 2007, make: "Honda", model: "Civic" },
            { year: 2008, make: "Toyota", model: "Corolla" },
            { year: 2009, make: "Toyota", model: "Corolla" },
            { year: 2010, make: "Toyota", model: "Camry" },
        ],
        specs: { "Type": "Oil Filter", "Thread": "M20x1.5", "Micron Rating": "25µm" },
        tags: ["filter", "oil", "universal"],
    },
    {
        id: "p015",
        sku: "31450",
        name: "Rear Rotor 31450 — Toyota Camry",
        shortName: "Rear Rotor 31450",
        price: 39.00,
        category: "Rotors",
        brand: "Toyota",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Brake_disc_%28drilled%29.jpg/640px-Brake_disc_%28drilled%29.jpg",
        inStock: false,
        stockQty: 0,
        compatibility: [
            { year: 2015, make: "Toyota", model: "Camry", position: "Rear" },
            { year: 2016, make: "Toyota", model: "Camry", position: "Rear" },
            { year: 2017, make: "Toyota", model: "Camry", position: "Rear" },
            { year: 2018, make: "Toyota", model: "Camry", position: "Rear" },
        ],
        specs: { "Diameter": "286mm", "Thickness": "16mm", "Coating": "E-Coat" },
        tags: ["rear", "coated", "out-of-stock"],
    },
];

// ---- Lookup helpers ----

export function getProductsByYMM(year: number, make: string, model: string): Product[] {
    return PRODUCTS.filter((p) =>
        p.compatibility.some(
            (c) =>
                c.year === year &&
                c.make.toLowerCase() === make.toLowerCase() &&
                c.model.toLowerCase() === model.toLowerCase()
        )
    );
}

export function getProductsByCategory(category: string): Product[] {
    return PRODUCTS.filter((p) => p.category === category);
}

export function searchProducts(query: string): Product[] {
    const q = query.toLowerCase();
    return PRODUCTS.filter(
        (p) =>
            p.sku.toLowerCase().includes(q) ||
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.compatibility.some(
                (c) =>
                    c.make.toLowerCase().includes(q) || c.model.toLowerCase().includes(q)
            )
    );
}

export function getFeaturedProducts(): Product[] {
    return PRODUCTS.filter((p) => p.featured);
}
