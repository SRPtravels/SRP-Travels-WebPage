"use client";

import Image from "next/image";
import { PHONE_PRIMARY } from "@/lib/constants";

const vehicles = [
    {
        type: "Mini / Sedan",
        capacity: "4+1",
        tag: "City & Outstation",
        image: "/vehicles/user-sedan.jpg",
        features: ["AC", "4 passengers", "City rides", "Outstation"],
        msg: "Hi SRP Tours and Travels! I'd like to enquire about booking a *Mini / Sedan* (4+1 seater). Please share availability and pricing.",
    },
    {
        type: "SUV",
        capacity: "6+1 · 7+1 · 9+1",
        tag: "Outstation & Corporate",
        image: "/vehicles/user-suv.jpg",
        features: ["AC", "Up to 9 passengers", "Outstation", "Corporate"],
        msg: "Hi SRP Tours and Travels! I'd like to enquire about booking an *SUV* (6+1 / 7+1 / 9+1 seater). Please share availability and pricing.",
    },
    {
        type: "Tempo Traveller",
        capacity: "12+1 · 14+1",
        tag: "Group Tours",
        image: "/vehicles/user-tempo-v4.jpg",
        features: ["AC", "12–14 passengers", "Group tours", "All India"],
        msg: "Hi SRP Tours and Travels! I'd like to enquire about booking a *Tempo Traveller* (12+1 / 14+1 seater). Please share availability and pricing.",
    },
    {
        type: "Coach",
        capacity: "21+1 · 25+1",
        tag: "Events & Pilgrimages",
        image: "/vehicles/user-coach-v3.png",
        features: ["AC", "21–25 passengers", "Pilgrimages", "Events"],
        msg: "Hi SRP Tours and Travels! I'd like to enquire about booking a *Coach* (21+1 / 25+1 seater). Please share availability and pricing.",
    },
    {
        type: "Full-Size Bus",
        capacity: "40+ seats",
        tag: "Large Groups",
        image: "/vehicles/user-bus.jpg",
        features: ["AC", "40+ passengers", "Large events", "All India"],
        msg: "Hi SRP Tours and Travels! I'd like to enquire about booking a *Full-Size Bus* (40+ seater). Please share availability and pricing.",
    },
];

function waLink(msg: string) {
    return `https://wa.me/91${PHONE_PRIMARY}?text=${encodeURIComponent(msg)}`;
}

export default function FleetSection() {
    return (
        <section id="fleet" style={{ background: "#F7F7F7", padding: "80px 6%" }}>
            {/* Heading row */}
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
                <div>
                    <div
                        style={{
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            letterSpacing: "3px",
                            color: "#888",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Our Fleet
                    </div>
                    <h2
                        style={{
                            fontFamily: "var(--font-bebas)",
                            fontSize: "clamp(2.4rem, 4.5vw, 4rem)",
                            letterSpacing: "1px",
                            color: "#0A0A0A",
                            lineHeight: 1,
                            margin: 0,
                        }}
                    >
                        Vehicles Available
                    </h2>
                </div>
                <p
                    style={{
                        color: "#888",
                        fontSize: "0.88rem",
                        margin: 0,
                        maxWidth: "300px",
                        lineHeight: 1.65,
                        textAlign: "right",
                    }}
                >
                    All vehicles AC &amp; well-maintained. Prices are&nbsp;negotiable — enquire instantly on&nbsp;WhatsApp.
                </p>
            </div>

            {/* Grid */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                }}
                className="fleet-home-grid"
            >
                {vehicles.map((v) => (
                    <div
                        key={v.type}
                        style={{
                            background: "#fff",
                            border: "1.5px solid #EBEBEB",
                            borderRadius: "18px",
                            overflow: "hidden",
                            display: "flex",
                            flexDirection: "column",
                            transition: "box-shadow 0.25s, transform 0.25s",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
                            (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(0,0,0,0.1)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                            (e.currentTarget as HTMLElement).style.boxShadow = "none";
                        }}
                    >
                        {/* Vehicle photo */}
                        <div
                            style={{
                                position: "relative",
                                width: "100%",
                                height: "220px",
                                background: "#111",
                                overflow: "hidden",
                            }}
                        >
                            <Image
                                src={v.image}
                                alt={`${v.type} available at SRP Tours and Travels`}
                                fill
                                style={{ objectFit: "cover", opacity: 0.9 }}
                                sizes="(max-width: 700px) 100vw, 33vw"
                            />
                            {/* Tag badge over image */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "12px",
                                    left: "12px",
                                    background: "rgba(10,10,10,0.75)",
                                    backdropFilter: "blur(8px)",
                                    color: "#FFD700",
                                    fontSize: "0.62rem",
                                    fontWeight: 800,
                                    letterSpacing: "0.8px",
                                    padding: "4px 10px",
                                    borderRadius: "100px",
                                    textTransform: "uppercase",
                                }}
                            >
                                {v.tag}
                            </div>
                        </div>

                        {/* Content */}
                        <div
                            style={{
                                padding: "20px 18px 18px",
                                display: "flex",
                                flexDirection: "column",
                                gap: "10px",
                                flex: 1,
                            }}
                        >
                            {/* Name + capacity */}
                            <div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-bebas)",
                                        fontSize: "1.45rem",
                                        letterSpacing: "0.5px",
                                        color: "#0A0A0A",
                                        lineHeight: 1.1,
                                    }}
                                >
                                    {v.type}
                                </div>
                                <div
                                    style={{
                                        marginTop: "3px",
                                        fontSize: "0.75rem",
                                        fontWeight: 700,
                                        color: "#888",
                                        letterSpacing: "0.3px",
                                    }}
                                >
                                    {v.capacity} seater
                                </div>
                            </div>

                            {/* Features */}
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    margin: 0,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "4px",
                                    flex: 1,
                                }}
                            >
                                {v.features.map((f) => (
                                    <li
                                        key={f}
                                        style={{
                                            fontSize: "0.78rem",
                                            color: "#555",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "7px",
                                        }}
                                    >
                                        <span
                                            style={{
                                                width: "5px",
                                                height: "5px",
                                                borderRadius: "50%",
                                                background: "#0A0A0A",
                                                flexShrink: 0,
                                            }}
                                        />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA */}
                            <a
                                href={waLink(v.msg)}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    marginTop: "6px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "7px",
                                    background: "#FFD700",
                                    color: "#0A0A0A",
                                    fontWeight: 800,
                                    fontSize: "0.82rem",
                                    padding: "12px 14px",
                                    borderRadius: "9px",
                                    textDecoration: "none",
                                    letterSpacing: "0.2px",
                                    transition: "background 0.2s, transform 0.15s",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "#E6BE00";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "#FFD700";
                                }}
                            >
                                <svg viewBox="0 0 24 24" width="14" height="14" fill="#0A0A0A">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.134.558 4.133 1.532 5.875L0 24l6.302-1.513A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.373l-.36-.213-3.728.895.928-3.633-.235-.374A9.818 9.818 0 1 1 12 21.818z" />
                                </svg>
                                Enquire Now
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <style>{`
        @media (max-width: 900px) {
          .fleet-home-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 420px) {
          .fleet-home-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
