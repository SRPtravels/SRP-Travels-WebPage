import type { Metadata } from "next";
import {
    WA_BOOK,
    PHONE_PRIMARY,
    PHONE_PRIMARY_DISPLAY,
    PHONE_SECONDARY,
    PHONE_SECONDARY_DISPLAY,
    ADDRESS,
    ADDRESS_FULL,
} from "@/lib/constants";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Contact SRP Tours and Travels. Call or WhatsApp us for bookings, outstation trips, airport transfers, and group tours. Located at Abdul Kalam Street, Navalur, Chennai – 600130.",
};

export default function ContactPage() {
    return (
        <>
            {/* Hero */}
            <section style={{ padding: "120px 6% 0", background: "linear-gradient(150deg, #fff 0%, rgba(255,248,200,0.5) 100%)" }}>
                <div style={{ maxWidth: "560px", paddingBottom: "60px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "12px" }}>
                        Get In Touch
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
                        Contact Us
                    </h1>
                    <p style={{ marginTop: "20px", fontSize: "1.05rem", color: "#666", lineHeight: 1.75 }}>
                        We&apos;re always a call or message away. Reach out for bookings, enquiries, or corporate packages.
                    </p>
                </div>
            </section>

            {/* Contact Cards + Map */}
            <section style={{ padding: "0 6% 80px", background: "#fff" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "20px",
                        marginBottom: "20px",
                    }}
                    className="contact-top"
                >
                    {/* Phone card */}
                    <div
                        style={{
                            background: "#0A0A0A",
                            borderRadius: "16px",
                            padding: "36px 32px",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div style={{ position: "absolute", top: "-40px", right: "-40px", width: "160px", height: "160px", background: "radial-gradient(circle, rgba(255,215,0,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
                        <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2px", color: "#FFD700", textTransform: "uppercase", marginBottom: "20px" }}>
                            ◆ Phone
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                            <a
                                href={`tel:${PHONE_PRIMARY}`}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "14px",
                                    color: "#fff",
                                    fontFamily: "var(--font-bebas)",
                                    fontSize: "1.8rem",
                                    letterSpacing: "2px",
                                    lineHeight: 1,
                                }}
                            >
                                {PHONE_PRIMARY_DISPLAY}
                            </a>
                            <a
                                href={`tel:${PHONE_SECONDARY}`}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "14px",
                                    color: "rgba(255,255,255,0.5)",
                                    fontFamily: "var(--font-bebas)",
                                    fontSize: "1.8rem",
                                    letterSpacing: "2px",
                                    lineHeight: 1,
                                }}
                            >
                                {PHONE_SECONDARY_DISPLAY}
                            </a>
                        </div>
                        <div style={{ marginTop: "28px", display: "flex", gap: "10px" }}>
                            <a
                                href={`tel:${PHONE_PRIMARY}`}
                                style={{
                                    background: "#FFD700",
                                    color: "#0A0A0A",
                                    fontWeight: 800,
                                    fontSize: "0.82rem",
                                    padding: "11px 20px",
                                    borderRadius: "7px",
                                }}
                            >
                                Call Now
                            </a>
                            <a
                                href={WA_BOOK}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    background: "rgba(255,255,255,0.1)",
                                    color: "#fff",
                                    fontWeight: 700,
                                    fontSize: "0.82rem",
                                    padding: "11px 20px",
                                    borderRadius: "7px",
                                }}
                            >
                                WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Address + hours card */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "16px",
                        }}
                    >
                        <div
                            style={{
                                background: "#F7F7F7",
                                border: "1.5px solid #E8E8E8",
                                borderRadius: "14px",
                                padding: "28px",
                                flex: 1,
                            }}
                        >
                            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2px", color: "#888", textTransform: "uppercase", marginBottom: "12px" }}>
                                Location
                            </div>
                            <div style={{ fontWeight: 700, fontSize: "1rem", color: "#0A0A0A", marginBottom: "6px" }}>SRP Tours and Travels</div>
                            <div style={{ color: "#666", fontSize: "0.9rem", lineHeight: 1.65 }}>{ADDRESS_FULL}</div>
                        </div>
                        <div
                            style={{
                                background: "#F7F7F7",
                                border: "1.5px solid #E8E8E8",
                                borderRadius: "14px",
                                padding: "28px",
                                flex: 0,
                            }}
                        >
                            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2px", color: "#888", textTransform: "uppercase", marginBottom: "12px" }}>
                                Availability
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#22c55e", display: "inline-block", flexShrink: 0 }} />
                                <span style={{ fontWeight: 700, color: "#0A0A0A" }}>We&apos;re Available Right Now</span>
                            </div>
                            <div style={{ color: "#888", fontSize: "0.84rem", marginTop: "6px" }}>Mon – Sun · 24 Hours · 365 Days</div>
                        </div>
                    </div>
                </div>

                {/* Map embed */}
                <div style={{ borderRadius: "16px", overflow: "hidden", border: "1.5px solid #E8E8E8", height: "340px" }}>
                    <iframe
                        src="https://maps.google.com/maps?q=12.8474069,80.2244631&hl=en&z=17&output=embed"
                        width="100%"
                        height="340"
                        style={{ border: 0, display: "block" }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="SRP Tours and Travels – Abdul Kalam Street, Navalur, Chennai"
                    />
                </div>
            </section>

            {/* Booking Form */}
            <BookingForm />

            <style>{`
        @media (max-width: 768px) {
          .contact-top { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </>
    );
}
