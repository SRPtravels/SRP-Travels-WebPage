"use client";

import { motion, type Variants } from "framer-motion";

const reviews = [
    {
        stars: 5,
        text: "Booked SRP for my Tirupati trip and it was flawless. Driver was on time, very polite, and the car was spotless. Highly recommend!",
        author: "Ramesh K.",
        location: "Sholinganallur",
    },
    {
        stars: 5,
        text: "Our office uses SRP for daily employee drops along OMR. Reliable, professional, and very affordable. Best travels agency in the area.",
        author: "Priya M.",
        location: "IT Manager, OMR",
    },
    {
        stars: 5,
        text: "Called them at 4am for an airport drop and they were at my doorstep within 20 minutes. Incredible service, truly 24×7!",
        author: "Arun S.",
        location: "Navalur",
    },
];

const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Testimonials() {
    return (
        <section style={{ padding: "100px 6%", background: "#FAFAFA" }}>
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
                        marginBottom: "10px",
                    }}
                >
                    Customer Reviews
                </div>
                <h2
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                        letterSpacing: "1px",
                        lineHeight: 1,
                        color: "#0A0A0A",
                    }}
                >
                    What Our Riders Say
                </h2>
            </motion.div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "20px",
                    marginTop: "50px",
                }}
            >
                {reviews.map((r) => (
                    <motion.div
                        key={r.author}
                        variants={card}
                        whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(0,0,0,0.09)" }}
                        style={{
                            background: "#fff",
                            border: "1.5px solid #E8E8E8",
                            borderRadius: "16px",
                            padding: "36px",
                            boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                            transition: "box-shadow 0.3s",
                        }}
                    >
                        <div style={{ marginBottom: "16px", display: "flex", gap: "3px" }}>
                            {Array.from({ length: r.stars }).map((_, i) => (
                                <span key={i} style={{ color: "#FFD700", fontSize: "1.1rem" }}>
                                    ★
                                </span>
                            ))}
                        </div>
                        <p
                            style={{
                                color: "#666",
                                fontSize: "0.92rem",
                                lineHeight: 1.78,
                                fontStyle: "italic",
                                marginBottom: "22px",
                            }}
                        >
                            &quot;{r.text}&quot;
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div
                                style={{
                                    width: "36px",
                                    height: "36px",
                                    borderRadius: "50%",
                                    background: "#0A0A0A",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#FFD700",
                                    fontFamily: "var(--font-bebas)",
                                    fontSize: "1rem",
                                    letterSpacing: "1px",
                                    flexShrink: 0,
                                }}
                            >
                                {r.author[0]}
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#0A0A0A" }}>
                                    {r.author}
                                </div>
                                <div style={{ fontSize: "0.78rem", color: "#aaa", marginTop: "2px" }}>
                                    {r.location}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
}
