import type { Metadata } from "next";
import { TESTIMONIALS, WA_BOOK, VEHICLES } from "@/lib/constants";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about SRP Tours and Travels — over 10 years serving OMR and Chennai. Founded by R. Dhanasekar. Sedan, SUV, Tempo Traveller, Coach and Bus available all over India.",
};

const values = [
    { icon: "◆", title: "Punctuality First", desc: "We understand that time is precious. Our drivers are always on time, every time." },
    { icon: "◆", title: "Safe & Verified Drivers", desc: "All drivers are background-checked, licensed, and trained for professional conduct." },
    { icon: "◆", title: "Transparent Pricing", desc: "No hidden charges. What we quote is what you pay — always." },
    { icon: "◆", title: "24×7 Availability", desc: "Early morning flights or late-night functions — we're one call away, always." },
    { icon: "◆", title: "Well-Maintained Fleet", desc: "Clean, air-conditioned vehicles serviced regularly for your comfort and safety." },
    { icon: "◆", title: "Local Expertise", desc: "Deep knowledge of Navalur, OMR, and Chennai routes ensures efficient, stress-free travel." },
];

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section style={{ padding: "120px 6% 80px", background: "linear-gradient(150deg, #fff 0%, rgba(255,248,200,0.5) 100%)" }}>
                <div style={{ maxWidth: "700px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "12px" }}>
                        Our Story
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
                        About SRP Tours<br />and Travels
                    </h1>
                    <p style={{ marginTop: "22px", fontSize: "1.05rem", color: "#555", lineHeight: 1.8, maxWidth: "560px" }}>
                        Founded by <strong>R. Dhanasekar</strong>, SRP Tours and Travels has been the trusted travel partner for families, professionals, and corporates across OMR and Chennai for over a decade. We started with a single car and a commitment to reliability — and grew into a full fleet covering all of India.
                    </p>
                    <div style={{ marginTop: "28px", display: "inline-flex", alignItems: "center", gap: "10px", background: "#0A0A0A", color: "#FFD700", padding: "10px 18px", borderRadius: "8px", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "1px" }}>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="#fff" style={{ flexShrink: 0 }}>
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg> Founded by R. Dhanasekar
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: "0 6%", background: "#fff" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "0",
                        border: "1.5px solid #E8E8E8",
                        borderRadius: "16px",
                        overflow: "hidden",
                        marginBottom: "80px",
                    }}
                    className="stat-row"
                >
                    {[
                        { num: "10+", label: "Years of Service" },
                        { num: "20+", label: "Happy Customers" },
                        { num: "24/7", label: "Availability" },
                        { num: "All India", label: "Service Coverage" },
                    ].map((s, i, arr) => (
                        <div
                            key={s.label}
                            style={{
                                padding: "40px 24px",
                                textAlign: "center",
                                borderRight: i < arr.length - 1 ? "1.5px solid #E8E8E8" : "none",
                            }}
                            className="stat-cell"
                        >
                            <div style={{ fontFamily: "var(--font-bebas)", fontSize: s.num.length > 4 ? "1.8rem" : "3rem", color: "#0A0A0A", lineHeight: 1 }}>{s.num}</div>
                            <div style={{ marginTop: "8px", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "1px", color: "#888", textTransform: "uppercase" }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Our Values */}
            <section style={{ padding: "0 6% 80px", background: "#fff" }}>
                <div style={{ marginBottom: "40px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "10px" }}>
                        What Drives Us
                    </div>
                    <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem, 4vw, 3.4rem)", letterSpacing: "0.5px", color: "#0A0A0A" }}>
                        Our Values
                    </h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px" }} className="val-grid">
                    {values.map((v) => (
                        <div
                            key={v.title}
                            style={{
                                background: "#F7F7F7",
                                border: "1.5px solid #EBEBEB",
                                borderRadius: "14px",
                                padding: "30px 26px",
                            }}
                        >
                            <div style={{ color: "#FFD700", fontSize: "0.9rem", marginBottom: "12px" }}>{v.icon}</div>
                            <div style={{ fontWeight: 800, fontSize: "1rem", color: "#0A0A0A", marginBottom: "8px" }}>{v.title}</div>
                            <div style={{ color: "#666", fontSize: "0.86rem", lineHeight: 1.7 }}>{v.desc}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Fleet Section */}
            <section style={{ padding: "0 6% 80px", background: "#fff" }}>
                <div style={{ marginBottom: "36px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "10px" }}>Our Fleet</div>
                    <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem, 4vw, 3.4rem)", letterSpacing: "0.5px", color: "#0A0A0A" }}>Vehicles Available</h2>
                    <p style={{ color: "#888", fontSize: "0.9rem", marginTop: "8px" }}>All vehicles are AC, well-maintained, and available all over India. Pricing is negotiable.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "14px" }} className="fleet-grid">
                    {VEHICLES.map((v) => (
                        <div
                            key={v.type}
                            style={{
                                background: "#F7F7F7",
                                border: "1.5px solid #EBEBEB",
                                borderRadius: "14px",
                                padding: "24px 20px",
                                textAlign: "center",
                            }}
                        >
                            <div style={{ fontSize: "2rem", marginBottom: "10px" }}>{v.icon}</div>
                            <div style={{ fontFamily: "var(--font-bebas)", fontSize: "1.1rem", letterSpacing: "0.5px", color: "#0A0A0A", marginBottom: "4px" }}>{v.type}</div>
                            <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#888", letterSpacing: "0.5px" }}>{v.capacity} seater</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Dark mission section */}
            <section style={{ background: "#0A0A0A", padding: "80px 6%", position: "relative", overflow: "hidden" }}>
                <div
                    style={{
                        position: "absolute", top: "-80px", right: "5%",
                        width: "400px", height: "400px",
                        background: "radial-gradient(circle, rgba(255,215,0,0.12) 0%, transparent 70%)",
                        pointerEvents: "none",
                    }}
                />
                <div style={{ maxWidth: "680px", position: "relative" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "rgba(255,215,0,0.6)", textTransform: "uppercase", marginBottom: "14px" }}>Our Mission</div>
                    <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.4rem, 5vw, 4.2rem)", letterSpacing: "1px", color: "#fff", lineHeight: 1, marginBottom: "24px" }}>
                        Ride With Confidence, Every Time.
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "32px" }}>
                        SRP Tours and Travels — founded by R. Dhanasekar — is built on one principle: every customer deserves a safe, comfortable, and punctual journey. Whether you need a Sedan for a quick city trip or a Coach for a large group tour across India, we have the vehicle and the team to deliver.
                    </p>
                    <a
                        href={WA_BOOK}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            background: "#FFD700",
                            color: "#0A0A0A",
                            fontWeight: 800,
                            fontSize: "0.92rem",
                            padding: "14px 30px",
                            borderRadius: "8px",
                            display: "inline-block",
                        }}
                    >
                        Book Your Ride →
                    </a>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: "80px 6%", background: "#FAFAFA" }}>
                <div style={{ textAlign: "center", marginBottom: "48px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "3px", color: "#888", textTransform: "uppercase", marginBottom: "10px" }}>
                        Customer Reviews
                    </div>
                    <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", letterSpacing: "0.5px", color: "#0A0A0A" }}>
                        What Our Riders Say
                    </h2>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "18px" }} className="test-grid">
                    {TESTIMONIALS.slice(0, 3).map((r) => (
                        <div
                            key={r.author}
                            style={{
                                background: "#fff",
                                border: "1.5px solid #E8E8E8",
                                borderRadius: "14px",
                                padding: "30px",
                            }}
                        >
                            <div style={{ marginBottom: "14px", display: "flex", gap: "2px" }}>
                                {Array.from({ length: r.stars }).map((_, i) => (
                                    <span key={i} style={{ color: "#FFD700", fontSize: "1rem" }}>★</span>
                                ))}
                            </div>
                            <p style={{ color: "#555", fontSize: "0.9rem", lineHeight: 1.75, fontStyle: "italic", marginBottom: "18px" }}>
                                &quot;{r.text}&quot;
                            </p>
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#0A0A0A", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFD700", fontFamily: "var(--font-bebas)", fontSize: "1rem", flexShrink: 0 }}>
                                    {r.author[0]}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: "0.85rem" }}>{r.author}</div>
                                    <div style={{ fontSize: "0.75rem", color: "#aaa" }}>{r.location}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
        @media (max-width: 900px) {
          .stat-row { grid-template-columns: repeat(2, 1fr) !important; }
          .stat-cell:nth-child(2) { border-right: none !important; }
          .stat-cell:nth-child(3), .stat-cell:nth-child(4) { border-top: 1.5px solid #E8E8E8; }
          .val-grid, .test-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .fleet-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .stat-row { grid-template-columns: 1fr 1fr !important; }
          .val-grid, .test-grid { grid-template-columns: 1fr !important; }
          .fleet-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
        </>
    );
}
