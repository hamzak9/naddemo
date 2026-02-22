"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";
import { IconShoppingCart, IconStar, IconTag } from "@tabler/icons-react";

interface BentoGridProps {
    products: Product[];
}

function BentoCard({
    product,
    large = false,
    tall = false,
}: {
    product: Product;
    large?: boolean;
    tall?: boolean;
}) {
    const { addItem } = useCart();
    const price = product.salePrice ?? product.price;

    const fitmentTags = Array.from(
        new Set(product.compatibility.map((c) => `${c.make} ${c.model}`))
    ).slice(0, large ? 4 : 2);

    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className={`glass-card overflow-hidden relative flex flex-col justify-end ${large ? "bento-large" : tall ? "bento-tall" : ""
                }`}
            style={{
                minHeight: large ? "340px" : tall ? "340px" : "160px",
            }}
        >
            {/* Full-bleed background image */}
            <div className="absolute inset-0">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(11,12,16,0.97) 0%, rgba(11,12,16,0.5) 60%, transparent 100%)",
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 p-4">
                {/* Top badges */}
                <div className="flex items-center gap-1.5 mb-2 flex-wrap">
                    {product.featured && (
                        <span className="electric-badge">
                            <IconStar size={8} fill="currentColor" /> Featured
                        </span>
                    )}
                    {product.salePrice && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-danger/20 text-danger border border-danger/30">
                            SALE
                        </span>
                    )}
                    <span className="text-[9px] text-steel/30 font-mono ml-auto">{product.category}</span>
                </div>

                {/* Title */}
                <h3 className={`font-bold text-white leading-snug ${large ? "text-base" : "text-xs"}`}>
                    {product.shortName}
                </h3>

                {/* Part number */}
                <p className="part-number mt-0.5">#{product.sku}</p>

                {/* Fitment */}
                {large && fitmentTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                        {fitmentTags.map((tag) => (
                            <span key={tag} className="electric-badge">
                                <IconTag size={8} />
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Price + CTA */}
                <div className="flex items-center justify-between mt-3">
                    <div>
                        <span className={`font-mono font-bold text-electric ${large ? "text-xl" : "text-sm"}`}>
                            ${price.toFixed(2)}
                        </span>
                        {product.salePrice && (
                            <span className="text-xs text-steel/30 line-through font-mono ml-1.5">
                                ${product.price.toFixed(2)}
                            </span>
                        )}
                    </div>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => addItem(product)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-electric text-charcoal hover:shadow-electric-sm transition-all"
                    >
                        <IconShoppingCart size={11} />
                        {large ? "Add to Cart" : "Add"}
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}

export default function BentoGrid({ products }: BentoGridProps) {
    const [p0, p1, p2, p3, p4, p5] = products;

    return (
        <div
            className="grid gap-3"
            style={{ gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "auto" }}
        >
            {p0 && <BentoCard product={p0} large />}
            {p1 && <BentoCard product={p1} tall />}
            {p2 && <BentoCard product={p2} />}
            {p3 && <BentoCard product={p3} />}
            {p4 && <BentoCard product={p4} tall />}
            {p5 && <BentoCard product={p5} />}
        </div>
    );
}
