"use client";

import { motion, type Variants } from "framer-motion";

const WA_LINK =
    "https://wa.me/918056079886?text=Hi%20SRP%20Travels!%20I%20would%20like%20to%20book%20a%20ride.%20Please%20confirm%20availability.";

const PhoneIcon = () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.134.558 4.133 1.532 5.875L0 24l6.302-1.513A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.373l-.36-.213-3.728.895.928-3.633-.235-.374A9.818 9.818 0 1 1 12 21.818z" />
    </svg>
);

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay: i * 0.1, ease: "easeOut" },
    }),
};

const stats = [
    { big: "24/7", label: "Always Available" },
    { big: "100+", label: "Happy Customers" },
    { big: "3+", label: "Years of Service" },
];

const IconDriver = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
    </svg>
);
const IconAirport = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
);
const IconOutstation = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" />
    </svg>
);
const IconCorporate = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
    </svg>
);

const highlights = [
    { Icon: IconDriver, text: "Verified Drivers" },
    { Icon: IconAirport, text: "Airport Transfers" },
    { Icon: IconOutstation, text: "Outstation Trips" },
    { Icon: IconCorporate, text: "Corporate Travel" },
];


export default function Hero() {
    return (
        <section
            style={{
                minHeight: "100vh",
                background: `
          linear-gradient(150deg, rgba(255,255,255,0.97) 0%, rgba(255,250,210,0.85) 60%, rgba(255,248,200,0.6) 100%),
          url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1600&q=80') center/cover no-repeat
        `,
                display: "flex",
                alignItems: "center",
                padding: "88px 6% 60px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Decorative glow */}
            <div
                style={{
                    position: "absolute",
                    right: "5%",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "420px",
                    height: "420px",
                    background: "radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            {/* Two-column layout */}
            <div
                style={{
                    position: "relative",
                    zIndex: 1,
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "60px",
                    alignItems: "center",
                }}
                className="hero-grid"
            >
                {/* ── LEFT COLUMN ── */}
                <div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={1}
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "clamp(4rem, 7vw, 6.5rem)",
                            lineHeight: 0.92,
                            letterSpacing: "0.5px",
                            color: "#0A0A0A",
                            margin: 0,
                        }}
                    >
                        Drive{" "}
                        <em
                            style={{
                                fontStyle: "normal",
                                background: "#FFD700",
                                padding: "2px 10px",
                                display: "inline-block",
                                transform: "skewX(-2deg)",
                            }}
                        >
                            Anywhere,
                        </em>
                        <br />
                        Anytime.
                    </motion.h1>

                    {/* Sub */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={2}
                        style={{
                            marginTop: "20px",
                            fontSize: "1.02rem",
                            color: "#555",
                            fontWeight: 400,
                            maxWidth: "430px",
                            lineHeight: 1.75,
                        }}
                    >
                        Reliable local & outstation car rentals with professional drivers.
                        Available 24×7 — just one message away.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={3}
                        style={{
                            display: "flex",
                            gap: "12px",
                            marginTop: "32px",
                            flexWrap: "wrap",
                        }}
                    >
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                background: "#FFD700",
                                color: "#0A0A0A",
                                fontWeight: 800,
                                fontSize: "0.92rem",
                                padding: "14px 28px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                boxShadow: "0 6px 24px rgba(255,215,0,0.4)",
                                transition: "transform 0.2s, box-shadow 0.2s, background 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                                (e.currentTarget as HTMLElement).style.background = "#E6BE00";
                                (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 36px rgba(255,215,0,0.55)";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                                (e.currentTarget as HTMLElement).style.background = "#FFD700";
                                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 24px rgba(255,215,0,0.4)";
                            }}
                        >
                            <WhatsAppIcon />
                            Book a Ride Now
                        </a>
                        <a
                            href="tel:8056079886"
                            style={{
                                border: "2px solid #0A0A0A",
                                color: "#0A0A0A",
                                fontWeight: 700,
                                fontSize: "0.92rem",
                                padding: "12px 28px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                transition: "background 0.2s, color 0.2s, transform 0.2s",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "#0A0A0A";
                                (e.currentTarget as HTMLElement).style.color = "#fff";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.background = "transparent";
                                (e.currentTarget as HTMLElement).style.color = "#0A0A0A";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                            }}
                        >
                            <PhoneIcon />
                            80560 79886
                        </a>
                    </motion.div>

                    {/* Stats row */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={4}
                        style={{
                            display: "flex",
                            gap: "0",
                            marginTop: "44px",
                            border: "1.5px solid #E8E8E8",
                            borderRadius: "12px",
                            overflow: "hidden",
                            width: "fit-content",
                            background: "#fff",
                            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                        }}
                        className="hero-stats"
                    >
                        {stats.map((s, i) => (
                            <div
                                key={s.label}
                                style={{
                                    padding: "18px 28px",
                                    borderRight: i < stats.length - 1 ? "1.5px solid #E8E8E8" : "none",
                                    textAlign: "center",
                                }}
                                className="stat-item"
                            >
                                <div
                                    style={{
                                        fontFamily: "var(--font-bebas)",
                                        fontSize: "2rem",
                                        color: "#0A0A0A",
                                        lineHeight: 1,
                                    }}
                                >
                                    {s.big}
                                </div>
                                <div
                                    style={{
                                        fontSize: "0.65rem",
                                        color: "#888",
                                        letterSpacing: "0.5px",
                                        textTransform: "uppercase",
                                        marginTop: "5px",
                                        fontWeight: 700,
                                    }}
                                >
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── RIGHT COLUMN ── */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                    }}
                    className="hero-right"
                >
                    {/* Main card */}
                    <div
                        style={{
                            background: "#0A0A0A",
                            borderRadius: "20px",
                            padding: "36px 32px",
                            color: "#fff",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        {/* glow accent */}
                        <div
                            style={{
                                position: "absolute",
                                top: "-40px",
                                right: "-40px",
                                width: "160px",
                                height: "160px",
                                background: "radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%)",
                                pointerEvents: "none",
                            }}
                        />
                        <div
                            style={{
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                letterSpacing: "2px",
                                color: "#FFD700",
                                textTransform: "uppercase",
                                marginBottom: "16px",
                            }}
                        >
                            ◆ Quick Book
                        </div>
                        <div
                            style={{
                                fontFamily: "var(--font-bebas)",
                                fontSize: "1.8rem",
                                letterSpacing: "1px",
                                lineHeight: 1.1,
                                marginBottom: "6px",
                            }}
                        >
                            Get a Ride in Minutes
                        </div>
                        <p
                            style={{
                                color: "rgba(255,255,255,0.45)",
                                fontSize: "0.85rem",
                                lineHeight: 1.6,
                                marginBottom: "24px",
                            }}
                        >
                            Message us on WhatsApp with your pickup & drop — we confirm within minutes.
                        </p>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                background: "#FFD700",
                                color: "#0A0A0A",
                                fontWeight: 800,
                                fontSize: "0.88rem",
                                padding: "13px 24px",
                                borderRadius: "8px",
                                textDecoration: "none",
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                transition: "background 0.2s, transform 0.15s",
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
                            <WhatsAppIcon />
                            Open WhatsApp
                        </a>
                    </div>

                    {/* Highlights grid */}
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "12px",
                        }}
                    >
                        {highlights.map((h) => (
                            <div
                                key={h.text}
                                style={{
                                    background: "#fff",
                                    border: "1.5px solid #E8E8E8",
                                    borderRadius: "12px",
                                    padding: "18px 20px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                    fontSize: "0.85rem",
                                    fontWeight: 700,
                                    color: "#0A0A0A",
                                    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                                    transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
                                    cursor: "default",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = "#FFD700";
                                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 18px rgba(255,215,0,0.2)";
                                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.borderColor = "#E8E8E8";
                                    (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)";
                                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                                }}
                            >
                                <h.Icon />
                                {h.text}
                            </div>
                        ))}
                    </div>

                    {/* Rating pill */}
                    <div
                        style={{
                            background: "rgba(255,215,0,0.12)",
                            border: "1.5px solid rgba(255,215,0,0.3)",
                            borderRadius: "12px",
                            padding: "16px 20px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div>
                            <div style={{ fontWeight: 800, fontSize: "0.9rem", color: "#0A0A0A" }}>
                                ★ 4.9 / 5 Rating
                            </div>
                            <div style={{ fontSize: "0.75rem", color: "#888", marginTop: "3px" }}>
                                From 100+ verified customers
                            </div>
                        </div>
                        <div
                            style={{
                                fontFamily: "var(--font-bebas)",
                                fontSize: "2.2rem",
                                color: "#0A0A0A",
                                letterSpacing: "1px",
                            }}
                        >
                            100+
                        </div>
                    </div>
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .hero-right { display: none !important; }
        }
        @media (max-width: 640px) {
          .hero-stats { flex-direction: column !important; width: 100% !important; }
          .stat-item { border-right: none !important; border-bottom: 1.5px solid #E8E8E8; }
          .stat-item:last-child { border-bottom: none; }
        }
      `}</style>
        </section>
    );
}
