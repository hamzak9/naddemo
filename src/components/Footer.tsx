import NADLogo from "./NADLogo";
import Link from "next/link";
import { IconMapPin, IconPhone, IconMail, IconBrandInstagram, IconBrandFacebook } from "@tabler/icons-react";
import { CATEGORIES, BRANDS } from "@/lib/data";

export default function Footer() {
    return (
        <footer id="footer" style={{ background: "#0C1A2E", borderTop: "1px solid #E2E8F0", marginTop: 48 }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Brand col */}
                <div>
                    <Link href="/" className="inline-flex items-center mb-5">
                        <NADLogo size={36} variant="full" />
                    </Link>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: "#94A3B8" }}>
                        Canada&apos;s trusted source for quality aftermarket brake rotors, ceramic pads, axle shafts &amp; filters.
                        Honda · Toyota · Mazda.
                    </p>
                    <div className="space-y-2.5">
                        <div className="flex items-start gap-2.5">
                            <IconMapPin size={13} style={{ color: "#64748B", marginTop: 2, flexShrink: 0 }} />
                            <address className="text-xs not-italic leading-relaxed" style={{ color: "#94A3B8" }}>
                                3181 Wolfedale Road Unit 9<br />Mississauga, Ontario L5C 1V8
                            </address>
                        </div>
                        <a href="tel:9052260408" className="flex items-center gap-2.5 text-xs transition-colors hover:text-white" style={{ color: "#94A3B8" }}>
                            <IconPhone size={13} style={{ color: "#64748B", flexShrink: 0 }} /> 905-226-0408
                        </a>
                        <a href="mailto:nadiscountauto@hotmail.com" className="flex items-center gap-2.5 text-xs transition-colors hover:text-white" style={{ color: "#94A3B8" }}>
                            <IconMail size={13} style={{ color: "#64748B", flexShrink: 0 }} /> nadiscountauto@hotmail.com
                        </a>
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#EF4444" }}>Shop by Category</h4>
                    <ul className="space-y-2">
                        {CATEGORIES.map((cat) => (
                            <li key={cat}>
                                <Link href={`/products?category=${encodeURIComponent(cat)}`}
                                    className="text-sm transition-colors hover:text-white" style={{ color: "#94A3B8" }}>{cat}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Brands */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#EF4444" }}>Shop by Brand</h4>
                    <ul className="space-y-2">
                        {BRANDS.map((b) => (
                            <li key={b}>
                                <Link href={`/products?brand=${b}`}
                                    className="text-sm transition-colors hover:text-white" style={{ color: "#94A3B8" }}>{b}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Policies */}
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "#EF4444" }}>Info & Policies</h4>
                    <ul className="space-y-2">
                        {["Return Policy", "Shipping Info", "Refund Policy", "Privacy Policy", "Terms of Service"].map((p) => (
                            <li key={p}><a href="#" className="text-sm transition-colors hover:text-white" style={{ color: "#94A3B8" }}>{p}</a></li>
                        ))}
                    </ul>
                </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs" style={{ color: "#475569" }}>© 2026 NA Discount Parts Inc. All rights reserved.</p>
                    <div className="flex items-center gap-3">
                        <a href="https://www.instagram.com/nadiscount/" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                            style={{ background: "linear-gradient(135deg,#833AB4,#FD1D1D,#F77737)" }} aria-label="Instagram">
                            <IconBrandInstagram size={15} color="#fff" />
                        </a>
                        <a href="https://www.facebook.com/Nadiscountauto/" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:opacity-80"
                            style={{ background: "#1877F2" }} aria-label="Facebook">
                            <IconBrandFacebook size={15} color="#fff" />
                        </a>
                    </div>
                    <p className="text-xs font-mono" style={{ color: "#334155" }}>Mississauga, Ontario · Canada</p>
                </div>
            </div>
        </footer>
    );
}
