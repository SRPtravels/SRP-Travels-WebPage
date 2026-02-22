"use client";

import { motion } from "framer-motion";

const reasons = [
    {
        title: "Verified, Professional Drivers",
        desc: "All drivers are background-checked, licensed, and trained in courteous service.",
    },
    {
        title: "Transparent Pricing",
        desc: "No hidden charges. What we quote is what you pay. Toll & parking extra only.",
    },
    {
        title: "24×7 Availability",
        desc: "Day, night, weekends, holidays — always just one WhatsApp message away.",
    },
    {
        title: "Well-Maintained AC Vehicles",
        desc: "Regularly serviced, clean, sanitized cars for your comfort every journey.",
    },
];

const bigStats = [
    { val: "4.9★", label: "Average Customer Rating" },
    { val: "100+", label: "Trips Completed" },
    { val: "100%", label: "On-Time Guarantee" },
];

export default function WhyUs() {
    return (
        <section
            id="why"
            style={{
                padding: "100px 6%",
                background: "#0A0A0A",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "80px",
                alignItems: "center",
            }}
            className="why-grid"
        >
            {/* Left column */}
            <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
                <div
                    style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "3px",
                        color: "#FFD700",
                        textTransform: "uppercase",
                        marginBottom: "10px",
                    }}
                >
                    Why Choose SRP
                </div>
                <h2
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
                        letterSpacing: "1px",
                        lineHeight: 1,
                        color: "#fff",
                    }}
                >
                    Safety &amp; Comfort,
                    <br />
                    Our Priority
                </h2>
                <div
                    style={{
                        marginTop: "36px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "24px",
                    }}
                >
                    {reasons.map((r, i) => (
                        <motion.div
                            key={r.title}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: i * 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{ display: "flex", gap: "18px", alignItems: "flex-start" }}
                        >
                            <div
                                style={{
                                    width: "34px",
                                    height: "34px",
                                    borderRadius: "9px",
                                    background: "#FFD700",
                                    color: "#0A0A0A",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                    fontWeight: 800,
                                    fontSize: "0.9rem",
                                }}
                            >
                                ✓
                            </div>
                            <div>
                                <strong
                                    style={{
                                        display: "block",
                                        fontWeight: 700,
                                        marginBottom: "4px",
                                        color: "#fff",
                                    }}
                                >
                                    {r.title}
                                </strong>
                                <p
                                    style={{
                                        color: "rgba(255,255,255,0.4)",
                                        fontSize: "0.88rem",
                                        lineHeight: 1.65,
                                        margin: 0,
                                    }}
                                >
                                    {r.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Right column */}
            <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1.5px solid rgba(255,255,255,0.08)",
                    borderRadius: "18px",
                    padding: "48px",
                }}
            >
                {bigStats.map((s, i) => (
                    <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                        style={{
                            padding: "24px 0",
                            borderBottom:
                                i < bigStats.length - 1
                                    ? "1px solid rgba(255,255,255,0.08)"
                                    : "none",
                        }}
                    >
                        <div
                            style={{
                                fontFamily: "var(--font-bebas)",
                                fontSize: "5rem",
                                color: "#FFD700",
                                lineHeight: 1,
                            }}
                        >
                            {s.val}
                        </div>
                        <div
                            style={{
                                color: "rgba(255,255,255,0.4)",
                                fontSize: "0.88rem",
                                marginTop: "6px",
                                fontWeight: 500,
                            }}
                        >
                            {s.label}
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            <style>{`
        @media (max-width: 768px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
        </section>
    );
}
