"use client";

import Link from "next/link";
import { SRPLogo } from "@/components/Navbar";
import {
    WA_BOOK,
    PHONE_PRIMARY,
    PHONE_SECONDARY,
    PHONE_PRIMARY_DISPLAY,
    PHONE_SECONDARY_DISPLAY,
    ADDRESS_FULL,
    SERVICES,
    NAV_LINKS,
} from "@/lib/constants";

const MAPS_URL = "https://share.google/nlGaz7aZVlINdhK3u";

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer style={{ background: "#0A0A0A", padding: "76px 6% 28px" }}>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr 1fr 1fr",
                    gap: "40px",
                    marginBottom: "52px",
                }}
                className="footer-grid"
            >
                {/* Brand */}
                <div>
                    <Link href="/" style={{ display: "inline-block", marginBottom: "18px" }}>
                        <SRPLogo variant="light" markSize={34} />
                    </Link>
                    <p
                        style={{
                            color: "rgba(255,255,255,0.32)",
                            fontSize: "0.87rem",
                            lineHeight: 1.8,
                            maxWidth: "280px",
                            margin: "0 0 22px",
                        }}
                    >
                        Your trusted travel partner in Navalur, OMR, Chennai. Local and outstation car
                        rentals with professional drivers, available 24×7.
                    </p>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <a
                            href={WA_BOOK}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                background: "#FFD700",
                                color: "#0A0A0A",
                                fontWeight: 800,
                                fontSize: "0.8rem",
                                padding: "10px 18px",
                                borderRadius: "7px",
                            }}
                        >
                            WhatsApp Us
                        </a>
                        <a
                            href={`tel:${PHONE_PRIMARY}`}
                            style={{
                                border: "1px solid rgba(255,255,255,0.15)",
                                color: "rgba(255,255,255,0.55)",
                                fontWeight: 600,
                                fontSize: "0.8rem",
                                padding: "10px 18px",
                                borderRadius: "7px",
                                transition: "color 0.2s, border-color 0.2s",
                            }}
                        >
                            Call Us
                        </a>
                    </div>
                </div>

                {/* Pages links */}
                <div>
                    <h4 style={{ fontWeight: 700, fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: "20px" }}>
                        Pages
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                        {NAV_LINKS.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", fontWeight: 500, transition: "color 0.2s" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#FFD700")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 style={{ fontWeight: 700, fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: "20px" }}>
                        Services
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                        {SERVICES.map((s) => (
                            <li key={s.id}>
                                <Link
                                    href="/services"
                                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", fontWeight: 500, transition: "color 0.2s" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#FFD700")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
                                >
                                    {s.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ fontWeight: 700, fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: "20px" }}>
                        Contact
                    </h4>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                        {[
                            { label: PHONE_PRIMARY_DISPLAY, href: `tel:${PHONE_PRIMARY}` },
                            { label: PHONE_SECONDARY_DISPLAY, href: `tel:${PHONE_SECONDARY}` },
                            { label: ADDRESS_FULL, href: MAPS_URL, external: true },
                            { label: "Book a Ride →", href: WA_BOOK, external: true },
                        ].map((c) => (
                            <li key={c.label}>
                                <a
                                    href={c.href}
                                    target={(c as { external?: boolean }).external ? "_blank" : undefined}
                                    rel={(c as { external?: boolean }).external ? "noopener noreferrer" : undefined}
                                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem", fontWeight: 500, transition: "color 0.2s", display: "block" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#FFD700")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)")}
                                >
                                    {c.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div
                style={{
                    borderTop: "1px solid rgba(255,255,255,0.07)",
                    paddingTop: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "8px",
                }}
            >
                <p style={{ color: "rgba(255,255,255,0.18)", fontSize: "0.78rem", margin: 0 }}>
                    © {year} SRP Tours and Travels. All rights reserved. <br />
                    <span style={{ opacity: 0.7, fontSize: "0.7rem" }}>Made with love by Brandcure</span>
                </p>
                <p style={{ color: "rgba(255,255,255,0.18)", fontSize: "0.78rem", margin: 0 }}>
                    Abdul Kalam Street, Navalur, Chennai – 600130
                </p>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </footer>
    );
}
