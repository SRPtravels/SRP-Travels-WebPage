"use client";

import { motion, type Variants } from "framer-motion";
import { useState } from "react";

const services = [
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
        ),
        title: "Local Rentals",
        desc: "Hourly and full-day packages within Chennai. Perfect for office commutes, errands, and city tours.",
        tag: "City-wide",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" />
            </svg>
        ),
        title: "Outstation Trips",
        desc: "Travel to Pondicherry, Coimbatore, Bangalore, Madurai and beyond. One-way or round trip.",
        tag: "Pan India",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
        ),
        title: "Airport Transfers",
        desc: "Timely pickups & drops to Chennai Airport. Flight-tracked so you're never left waiting.",
        tag: "24/7",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.85 7h10.29l1.08 3.11H5.77L6.85 7zM19 17H5v-5h14v5zm-8-1.5c0 .83-.67 1.5-1.5 1.5S8 16.33 8 15.5 8.67 14 9.5 14s1.5.67 1.5 1.5zm5 0c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5z" />
            </svg>
        ),
        title: "Call Driver Service",
        desc: "Use your own car, hire our experienced driver. Ideal for events, late nights, and long journeys.",
        tag: "Flexible",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
            </svg>
        ),
        title: "Corporate Travel",
        desc: "Monthly packages for IT companies on the OMR corridor. Dedicated fleet with punctual drivers.",
        tag: "OMR IT Parks",
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFD700">
                <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
            </svg>
        ),
        title: "Pilgrimage Tours",
        desc: "Tirupati, Rameswaram, Velankanni and more. Comfortable AC vehicles for a blessed journey.",
        tag: "Special Tours",
    },
];

const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

function ServiceCard({
    icon, title, desc, tag,
}: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    tag: string;
}) {
    const [hovered, setHovered] = useState(false);
    return (
        <motion.div
            variants={card}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            style={{
                background: "#fff",
                border: `1.5px solid ${hovered ? "#FFD700" : "#EBEBEB"}`,
                borderRadius: "16px",
                padding: "32px 28px",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.25s, box-shadow 0.3s, transform 0.3s",
                transform: hovered ? "translateY(-5px)" : "translateY(0)",
                boxShadow: hovered
                    ? "0 16px 48px rgba(255,215,0,0.14)"
                    : "0 1px 8px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "0",
            }}
        >
            {/* Top row: icon + tag */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
                <div
                    style={{
                        width: "46px",
                        height: "46px",
                        background: hovered ? "#FFD700" : "#0A0A0A",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background 0.25s",
                        flexShrink: 0,
                    }}
                >
                    <span style={{ filter: hovered ? "invert(1)" : "none", display: "flex" }}>
                        {icon}
                    </span>
                </div>
                <span
                    style={{
                        background: hovered ? "rgba(255,215,0,0.15)" : "#F5F5F5",
                        color: hovered ? "#8a6800" : "#888",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.8px",
                        padding: "4px 10px",
                        borderRadius: "100px",
                        textTransform: "uppercase",
                        transition: "background 0.25s, color 0.25s",
                        whiteSpace: "nowrap",
                    }}
                >
                    {tag}
                </span>
            </div>

            <h3
                style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "1.45rem",
                    letterSpacing: "0.5px",
                    color: "#0A0A0A",
                    margin: "0 0 8px 0",
                }}
            >
                {title}
            </h3>
            <p style={{ color: "#777", fontSize: "0.86rem", lineHeight: 1.68, margin: 0 }}>
                {desc}
            </p>

            {/* Bottom yellow strip */}
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "3px",
                    background: "#FFD700",
                    transform: hovered ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 0.3s ease",
                }}
            />
        </motion.div>
    );
}

export default function Services() {
    return (
        <section id="services" style={{ padding: "100px 6%", background: "#F7F7F7" }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "16px",
                    marginBottom: "48px",
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div
                        style={{
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            letterSpacing: "3px",
                            color: "#888",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        What We Offer
                    </div>
                    <h2
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)",
                            letterSpacing: "0.5px",
                            lineHeight: 1,
                            color: "#0A0A0A",
                            margin: 0,
                        }}
                    >
                        Our Services
                    </h2>
                </motion.div>
                <motion.a
                    href="#booking"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    style={{
                        background: "#0A0A0A",
                        color: "#FFD700",
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        padding: "11px 22px",
                        borderRadius: "7px",
                        textDecoration: "none",
                        letterSpacing: "0.5px",
                        transition: "background 0.2s, transform 0.15s",
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                        (e.currentTarget as HTMLElement).style.background = "#222";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                        (e.currentTarget as HTMLElement).style.background = "#0A0A0A";
                    }}
                >
                    Book Now →
                </motion.a>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "18px",
                }}
                className="services-grid"
            >
                {services.map((s) => (
                    <ServiceCard key={s.title} {...s} />
                ))}
            </motion.div>

            <style>{`
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
