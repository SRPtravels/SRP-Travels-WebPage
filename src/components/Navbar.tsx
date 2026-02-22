"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, WA_BOOK, PHONE_PRIMARY } from "@/lib/constants";

/* ── Logo Mark — renders /public/logo.svg directly ─────────────────────── */
function LogoMark({ size = 38 }: { size?: number }) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
        <img
            src="/srp-logo-v4.jpg"
            width={size}
            height={size}
            alt=""
            style={{ display: "block", flexShrink: 0, borderRadius: "6px" }}
        />
    );
}

/* ── Full Logo (mark + wordmark) ───────────────────────────────────────────── */
export function SRPLogo({
    variant = "dark",
    markSize = 34,
}: {
    variant?: "dark" | "light";
    markSize?: number;
}) {
    const textColor = variant === "dark" ? "#0A0A0A" : "#ffffff";

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <LogoMark size={markSize} />
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <span
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: markSize > 34 ? "1.55rem" : "1.28rem",
                        letterSpacing: "2.5px",
                        color: textColor,
                        lineHeight: 1,
                    }}
                >
                    SRP
                </span>
                <span
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: markSize > 34 ? "0.9rem" : "0.78rem",
                        letterSpacing: "2px",
                        color: textColor,
                        lineHeight: 1,
                        opacity: 0.65,
                    }}
                >
                    TOURS & TRAVELS
                </span>
            </div>
        </div>
    );
}

/* ── WhatsApp Icon ─────────────────────────────────────────────────────────── */
function WaIcon() {
    return (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.134.558 4.133 1.532 5.875L0 24l6.302-1.513A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.373l-.36-.213-3.728.895.928-3.633-.235-.374A9.818 9.818 0 1 1 12 21.818z" />
        </svg>
    );
}

/* ── Navbar ────────────────────────────────────────────────────────────────── */
export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close menu on route change
    useEffect(() => { setMenuOpen(false); }, [pathname]);

    return (
        <>
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    height: "68px",
                    padding: "0 6%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.88)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    borderBottom: `1px solid ${scrolled ? "#E8E8E8" : "rgba(232,232,232,0.5)"}`,
                    transition: "background 0.35s, border-color 0.35s, box-shadow 0.35s",
                    boxShadow: scrolled ? "0 2px 24px rgba(0,0,0,0.06)" : "none",
                }}
                aria-label="Main navigation"
            >
                {/* Logo */}
                <Link href="/" aria-label="SRP Travels — Home">
                    <SRPLogo variant="dark" markSize={32} />
                </Link>

                {/* Desktop Nav links */}
                <ul
                    className="srp-nav-links"
                    style={{ display: "flex", gap: "8px", listStyle: "none", alignItems: "center" }}
                >
                    {NAV_LINKS.map((l) => {
                        const active = pathname === l.href;
                        return (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    style={{
                                        display: "inline-block",
                                        padding: "6px 14px",
                                        borderRadius: "6px",
                                        fontSize: "0.85rem",
                                        fontWeight: active ? 700 : 500,
                                        color: active ? "#0A0A0A" : "#666",
                                        background: active ? "rgba(255,215,0,0.15)" : "transparent",
                                        transition: "color 0.2s, background 0.2s",
                                    }}
                                    aria-current={active ? "page" : undefined}
                                >
                                    {l.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Desktop CTA */}
                <div className="srp-nav-cta" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <a
                        href={`tel:${PHONE_PRIMARY}`}
                        style={{
                            background: "#0A0A0A",
                            color: "#FFFFFF",
                            fontSize: "0.82rem",
                            fontWeight: 700,
                            padding: "9px 18px",
                            borderRadius: "7px",
                            letterSpacing: "0.2px",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            transition: "background 0.2s, transform 0.15s",
                            whiteSpace: "nowrap",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "#222";
                            (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "#0A0A0A";
                            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                        }}
                    >
                        Call Us
                    </a>
                    <a
                        href={WA_BOOK}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            background: "#FFD700",
                            color: "#0A0A0A",
                            fontWeight: 800,
                            fontSize: "0.82rem",
                            padding: "9px 18px",
                            borderRadius: "7px",
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                            transition: "background 0.2s, transform 0.15s",
                            whiteSpace: "nowrap",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "#E6BE00";
                            (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.background = "#FFD700";
                            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                        }}
                    >
                        <WaIcon /> Book Now
                    </a>
                </div>

                {/* Hamburger */}
                <button
                    onClick={() => setMenuOpen((o) => !o)}
                    className="srp-hamburger"
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    style={{
                        display: "none",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "8px",
                        flexDirection: "column",
                        gap: "5px",
                    }}
                >
                    {([0, 1, 2] as const).map((i) => (
                        <motion.span
                            key={i}
                            animate={
                                menuOpen
                                    ? i === 0 ? { rotate: 45, y: 7 }
                                        : i === 1 ? { opacity: 0, scaleX: 0 }
                                            : { rotate: -45, y: -7 }
                                    : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                            }
                            style={{
                                display: "block",
                                width: "22px",
                                height: "2px",
                                background: "#0A0A0A",
                                borderRadius: "2px",
                                transformOrigin: "center",
                            }}
                        />
                    ))}
                </button>
            </motion.nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        style={{
                            position: "fixed",
                            top: "68px",
                            left: 0,
                            right: 0,
                            zIndex: 99,
                            background: "rgba(255,255,255,0.99)",
                            backdropFilter: "blur(24px)",
                            borderBottom: "1px solid #E8E8E8",
                            padding: "16px 6% 24px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "4px",
                        }}
                    >
                        {NAV_LINKS.map((l) => {
                            const active = pathname === l.href;
                            return (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    style={{
                                        padding: "12px 14px",
                                        borderRadius: "8px",
                                        fontSize: "1rem",
                                        fontWeight: active ? 700 : 500,
                                        color: active ? "#0A0A0A" : "#444",
                                        background: active ? "rgba(255,215,0,0.12)" : "transparent",
                                    }}
                                >
                                    {l.label}
                                </Link>
                            );
                        })}
                        <div style={{ marginTop: "12px", borderTop: "1px solid #F0F0F0", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                            <a
                                href={`tel:${PHONE_PRIMARY}`}
                                style={{ fontSize: "0.9rem", fontWeight: 600, color: "#444", padding: "0 4px" }}
                            >
                                📞 80560 79886
                            </a>
                            <a
                                href={WA_BOOK}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    background: "#FFD700",
                                    color: "#0A0A0A",
                                    fontWeight: 800,
                                    fontSize: "0.92rem",
                                    padding: "14px 20px",
                                    borderRadius: "8px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    justifyContent: "center",
                                }}
                            >
                                <WaIcon /> Book on WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 820px) {
          .srp-nav-links { display: none !important; }
          .srp-nav-cta   { display: none !important; }
          .srp-hamburger { display: flex !important; }
        }
      `}</style>
        </>
    );
}
