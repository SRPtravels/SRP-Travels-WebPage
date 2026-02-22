"use client";

const items = [
    "Local Rentals",
    "Outstation Trips",
    "Call Driver Available",
    "Airport Transfers",
    "AC Vehicles",
    "24×7 Service",
    "Corporate Travel",
    "Pilgrimage Tours",
];

export default function TrustBar() {
    const doubled = [...items, ...items];

    return (
        <div
            style={{
                background: "#0A0A0A",
                padding: "14px 0",
                overflow: "hidden",
                position: "relative",
            }}
        >
            <div
                className="animate-marquee"
                style={{
                    display: "flex",
                    width: "max-content",
                    gap: "48px",
                    alignItems: "center",
                }}
            >
                {doubled.map((item, i) => (
                    <div
                        key={i}
                        style={{
                            color: "rgba(255,255,255,0.7)",
                            fontWeight: 600,
                            fontSize: "0.82rem",
                            letterSpacing: "0.5px",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            whiteSpace: "nowrap",
                        }}
                    >
                        <span
                            style={{
                                color: "#FFD700",
                                fontWeight: 800,
                                fontSize: "1rem",
                                lineHeight: 1,
                            }}
                        >
                            ◆
                        </span>
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}
