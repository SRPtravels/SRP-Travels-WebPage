import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, WA_BOOK, PHONE_PRIMARY_DISPLAY, PHONE_SECONDARY_DISPLAY } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Explore all SRP Travels services: local rentals, outstation trips, airport transfers, corporate travel and more in Navalur, OMR, Chennai.",
};

const serviceIcons: Record<string, React.ReactNode> = {
    local: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
    ),
    outstation: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" />
        </svg>
    ),
    airport: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
    ),
    driver: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99z" />
        </svg>
    ),
    corporate: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" />
        </svg>
    ),
    pilgrimage: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="#FFD700">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
    ),
};

const faqs = [
    { q: "How do I book a ride?", a: "Simply click the WhatsApp button or call us. We confirm availability within minutes and send you driver details." },
    { q: "Do you provide 24/7 service?", a: "Yes! We operate round the clock, every day of the year — including early morning airport drops and late-night pickups." },
    { q: "Are your vehicles AC?", a: "All our vehicles are fully air-conditioned and regularly serviced for your comfort and safety." },
    { q: "Do you cover outstation trips?", a: "Yes. We cover all major Tamil Nadu destinations and inter-state travel to Bangalore, Hyderabad, and more." },
    { q: "What is the call driver service?", a: "You use your own car; we provide a professional, experienced driver. Ideal for events, family functions, or late nights." },
    { q: "Do you have monthly corporate packages?", a: "Yes, we offer customised monthly contracts for IT companies and corporate offices along the OMR corridor." },
];

export default function ServicesPage() {
    return (
        <>
            {/* Hero */}
            <section
                style={{
                    paddingTop: "120px",
                    paddingBottom: "80px",
                    padding: "120px 6% 80px",
                    background: "linear-gradient(150deg, #fff 0%, rgba(255,248,200,0.5) 100%)",
                }}
            >
                <div style={{ maxWidth: "600px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "12px" }}>
                        What We Offer
                    </div>
                    <h1
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "clamp(3rem, 6vw, 5.5rem)",
                            letterSpacing: "1px",
                            lineHeight: 0.95,
                            color: "#0A0A0A",
                        }}
                    >
                        Our Services
                    </h1>
                    <p style={{ marginTop: "20px", fontSize: "1.05rem", color: "#666", lineHeight: 1.75, maxWidth: "480px" }}>
                        From city commutes to long-distance tours, we have a service for every journey. Professional drivers, AC vehicles, transparent pricing.
                    </p>
                    <div style={{ display: "flex", gap: "12px", marginTop: "32px", flexWrap: "wrap" }}>
                        <a
                            href={WA_BOOK}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                background: "#FFD700",
                                color: "#0A0A0A",
                                fontWeight: 800,
                                fontSize: "0.92rem",
                                padding: "13px 28px",
                                borderRadius: "8px",
                                display: "inline-block",
                            }}
                        >
                            Book a Ride
                        </a>
                        <a
                            href={`tel:${PHONE_PRIMARY_DISPLAY.replace(/\s/g, "")}`}
                            style={{
                                border: "2px solid #0A0A0A",
                                color: "#0A0A0A",
                                fontWeight: 700,
                                fontSize: "0.92rem",
                                padding: "11px 28px",
                                borderRadius: "8px",
                            }}
                        >
                            {PHONE_PRIMARY_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section style={{ padding: "80px 6%", background: "#fff" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "20px",
                    }}
                    className="srv-grid"
                >
                    {SERVICES.map((s) => (
                        <div
                            key={s.id}
                            style={{
                                background: "#FAFAFA",
                                border: "1.5px solid #EBEBEB",
                                borderRadius: "16px",
                                padding: "36px 28px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                                <div
                                    style={{
                                        width: "50px",
                                        height: "50px",
                                        background: "#0A0A0A",
                                        borderRadius: "11px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    {serviceIcons[s.id]}
                                </div>
                                <span
                                    style={{
                                        background: "#F0F0F0",
                                        color: "#666",
                                        fontSize: "0.68rem",
                                        fontWeight: 700,
                                        letterSpacing: "0.8px",
                                        padding: "4px 10px",
                                        borderRadius: "100px",
                                        textTransform: "uppercase",
                                    }}
                                >
                                    {s.tag}
                                </span>
                            </div>
                            <div>
                                <h2
                                    style={{
                                        fontFamily: "var(--font-bebas)",
                                        fontSize: "1.6rem",
                                        letterSpacing: "0.5px",
                                        color: "#0A0A0A",
                                        marginBottom: "8px",
                                    }}
                                >
                                    {s.title}
                                </h2>
                                <p style={{ color: "#666", fontSize: "0.88rem", lineHeight: 1.72 }}>{s.fullDesc}</p>
                            </div>
                            <a
                                href={WA_BOOK}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: "inline-block",
                                    marginTop: "auto",
                                    background: "#FFD700",
                                    color: "#0A0A0A",
                                    fontWeight: 700,
                                    fontSize: "0.82rem",
                                    padding: "10px 18px",
                                    borderRadius: "7px",
                                    alignSelf: "flex-start",
                                }}
                            >
                                Book This Service →
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: "80px 6%", background: "#F7F7F7" }}>
                <div style={{ maxWidth: "720px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "48px" }}>
                        <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "10px" }}>
                            Quick Answers
                        </div>
                        <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", letterSpacing: "0.5px", color: "#0A0A0A" }}>
                            Frequently Asked
                        </h2>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                        {faqs.map((f) => (
                            <div
                                key={f.q}
                                style={{
                                    background: "#fff",
                                    border: "1.5px solid #E8E8E8",
                                    borderRadius: "12px",
                                    padding: "24px 28px",
                                }}
                            >
                                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#0A0A0A", marginBottom: "8px" }}>{f.q}</div>
                                <div style={{ color: "#666", fontSize: "0.88rem", lineHeight: 1.7 }}>{f.a}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section style={{ padding: "80px 6%", background: "#FFD700", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.4rem, 5vw, 4rem)", letterSpacing: "1px", color: "#0A0A0A", marginBottom: "12px" }}>
                    Ready to Book?
                </div>
                <p style={{ color: "#5a4800", fontSize: "1rem", marginBottom: "28px" }}>
                    Message us on WhatsApp and we confirm within minutes.
                </p>
                <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
                    <a
                        href={WA_BOOK}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            background: "#0A0A0A",
                            color: "#FFD700",
                            fontWeight: 800,
                            fontSize: "0.95rem",
                            padding: "15px 34px",
                            borderRadius: "8px",
                        }}
                    >
                        Book on WhatsApp
                    </a>
                    <a
                        href={`tel:${PHONE_SECONDARY_DISPLAY.replace(/\s/g, "")}`}
                        style={{
                            background: "rgba(0,0,0,0.1)",
                            color: "#0A0A0A",
                            fontWeight: 700,
                            fontSize: "0.95rem",
                            padding: "15px 34px",
                            borderRadius: "8px",
                        }}
                    >
                        {PHONE_SECONDARY_DISPLAY}
                    </a>
                </div>
            </section>

            <style>{`
        @media (max-width: 1024px) { .srv-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px)  { .srv-grid { grid-template-columns: 1fr !important; } }
      `}</style>
        </>
    );
}
