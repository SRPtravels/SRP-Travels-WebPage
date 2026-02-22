"use client";

import { motion } from "framer-motion";

const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
);

const phones = [
    { num: "80560 79886", href: "tel:8056079886" },
    { num: "95660 58118", href: "tel:9566058118" },
];

export default function CTAStrip() {
    return (
        <section
            id="contact"
            style={{
                background: "#FFD700",
                padding: "80px 6%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "30px",
                flexWrap: "wrap",
            }}
        >
            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                <h2
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "clamp(2.2rem, 5vw, 4rem)",
                        color: "#0A0A0A",
                        letterSpacing: "1px",
                        lineHeight: 1,
                        margin: 0,
                    }}
                >
                    Ready to Go?
                    <br />
                    Call or WhatsApp Us.
                </h2>
                <p
                    style={{
                        color: "rgba(0,0,0,0.45)",
                        marginTop: "10px",
                        fontSize: "1.05rem",
                        fontWeight: 500,
                    }}
                >
                    Available 24×7 — no app needed.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
                {phones.map((p) => (
                    <motion.a
                        key={p.num}
                        href={p.href}
                        whileHover={{ scale: 1.04, x: 4 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                            background: "#0A0A0A",
                            color: "#fff",
                            fontFamily: "var(--font-bebas)",
                            fontSize: "1.6rem",
                            letterSpacing: "3px",
                            textDecoration: "none",
                            padding: "16px 32px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                            transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.background = "#222")
                        }
                        onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.background = "#0A0A0A")
                        }
                    >
                        <PhoneIcon />
                        {p.num}
                    </motion.a>
                ))}
            </motion.div>
        </section>
    );
}
