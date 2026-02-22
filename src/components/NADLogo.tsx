/**
 * NADLogo — Inline SVG wordmark, no external image needed.
 * Renders cleanly on any background (dark / light).
 *
 * Props:
 *   size   – height in px (width scales automatically)
 *   variant – "full" (NAD Auto Parts) | "compact" (NAD)
 */

interface NADLogoProps {
    size?: number;
    variant?: "full" | "compact";
    className?: string;
}

export default function NADLogo({ size = 36, variant = "full", className }: NADLogoProps) {
    if (variant === "compact") {
        // Just the "NAD" badge — useful in tight sidebars
        return (
            <div
                className={className}
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    height: size,
                }}
            >
                {/* Red square badge */}
                <div
                    style={{
                        width: size,
                        height: size,
                        borderRadius: size * 0.22,
                        background: "linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                    }}
                >
                    <span
                        style={{
                            color: "#fff",
                            fontWeight: 900,
                            fontSize: size * 0.45,
                            letterSpacing: "-0.03em",
                            fontFamily: "inherit",
                        }}
                    >
                        NAD
                    </span>
                </div>
                <span
                    style={{
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: size * 0.38,
                        letterSpacing: "-0.02em",
                        lineHeight: 1,
                    }}
                >
                    Auto Parts
                </span>
            </div>
        );
    }

    // "full" variant — horizontal wordmark
    return (
        <div
            className={className}
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: size * 0.2,
                height: size,
            }}
        >
            {/* Red accent block */}
            <div
                style={{
                    width: size * 0.12,
                    height: size * 0.7,
                    borderRadius: 2,
                    background: "#DC2626",
                    flexShrink: 0,
                }}
            />

            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                <span
                    style={{
                        color: "#F1F5F9",
                        fontWeight: 900,
                        fontSize: size * 0.52,
                        letterSpacing: "-0.03em",
                        fontFamily: "inherit",
                    }}
                >
                    NAD
                    <span style={{ color: "#DC2626" }}> Auto</span>
                </span>
                <span
                    style={{
                        color: "#94A3B8",
                        fontWeight: 600,
                        fontSize: size * 0.26,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                    }}
                >
                    Discount Parts
                </span>
            </div>
        </div>
    );
}
