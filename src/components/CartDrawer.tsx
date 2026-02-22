"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { IconX, IconPlus, IconMinus, IconShoppingCart, IconTrash } from "@tabler/icons-react";

export default function CartDrawer() {
    const { isOpen, setIsOpen, items, removeItem, updateQty, total, count } = useCart();

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
                        onClick={() => setIsOpen(false)} />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 28, stiffness: 280 }}
                        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm flex flex-col"
                        style={{ background: "#fff", borderLeft: "1px solid #E2E8F0", boxShadow: "-8px 0 40px rgba(0,0,0,0.12)" }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid #F1F5F9" }}>
                            <div className="flex items-center gap-2">
                                <IconShoppingCart size={18} style={{ color: "#DC2626" }} />
                                <h2 className="font-bold text-slate-900">Your Cart</h2>
                                {count > 0 && (
                                    <span className="w-5 h-5 rounded-full text-white text-xs font-black flex items-center justify-center" style={{ background: "#DC2626" }}>{count}</span>
                                )}
                            </div>
                            <button onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
                                style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                                <IconX size={15} />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                            {items.length === 0 ? (
                                <div className="py-16 text-center">
                                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3"
                                        style={{ background: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                                        <IconShoppingCart size={26} className="text-slate-300" />
                                    </div>
                                    <p className="font-semibold text-slate-700 text-sm">Your cart is empty</p>
                                    <p className="text-slate-400 text-xs mt-1">Add some parts to get started</p>
                                </div>
                            ) : (
                                <AnimatePresence>
                                    {items.map((item) => (
                                        <motion.div key={item.product.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                                            className="flex gap-3 p-3 rounded-xl" style={{ border: "1px solid #F1F5F9", background: "#FAFAFA" }}>
                                            <div className="w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden relative" style={{ border: "1px solid #E2E8F0", background: "#fff" }}>
                                                <Image src={item.product.image} alt={item.product.shortName} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug">{item.product.shortName}</p>
                                                <span className="part-number"># {item.product.sku}</span>
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center rounded-lg overflow-hidden" style={{ border: "1px solid #E2E8F0" }}>
                                                        <button onClick={() => updateQty(item.product.id, item.quantity - 1)}
                                                            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
                                                            <IconMinus size={10} />
                                                        </button>
                                                        <span className="w-6 text-center text-xs font-mono font-bold text-slate-900">{item.quantity}</span>
                                                        <button onClick={() => updateQty(item.product.id, item.quantity + 1)}
                                                            className="w-7 h-7 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors">
                                                            <IconPlus size={10} />
                                                        </button>
                                                    </div>
                                                    <span className="text-sm font-black text-slate-900 font-mono">
                                                        ${((item.product.salePrice ?? item.product.price) * item.quantity).toFixed(2)}
                                                    </span>
                                                </div>
                                            </div>
                                            <button onClick={() => removeItem(item.product.id)} className="text-slate-300 hover:text-red-500 transition-colors self-start mt-0.5">
                                                <IconTrash size={13} />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            )}
                        </div>

                        {items.length > 0 && (
                            <div className="px-4 py-4 space-y-3" style={{ borderTop: "1px solid #F1F5F9", background: "#FAFAFA" }}>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500 font-medium">Order Total</span>
                                    <span className="text-xl font-black text-slate-900 font-mono">${total.toFixed(2)}</span>
                                </div>
                                <button className="w-full py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
                                    style={{ background: "linear-gradient(135deg,#DC2626,#B91C1C)" }}>
                                    Proceed to Checkout →
                                </button>
                                <p className="text-center text-xs text-slate-400">🔒 Secure checkout · Free shipping over $75</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
