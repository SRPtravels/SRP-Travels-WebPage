"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.134.558 4.133 1.532 5.875L0 24l6.302-1.513A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.373l-.36-.213-3.728.895.928-3.633-.235-.374A9.818 9.818 0 1 1 12 21.818z" />
    </svg>
);

const CheckIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </svg>
);

const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#FAFAFA",
    border: "1.5px solid #E8E8E8",
    color: "#0A0A0A",
    fontFamily: "var(--font-jakarta), sans-serif",
    fontSize: "0.92rem",
    padding: "13px 16px",
    borderRadius: "8px",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.8px",
    color: "#444",
    textTransform: "uppercase",
    marginBottom: "8px",
};

export default function BookingForm() {
    const [form, setForm] = useState({
        name: "",
        phone: "",
        trip: "Local (Within City)",
        date: "",
        from: "",
        to: "",
    });
    const [sent, setSent] = useState(false);
    const [focused, setFocused] = useState<string | null>(null);

    const handleSubmit = () => {
        const msg = `Hi SRP Travels! I would like to book a ride.\n\n*Name:* ${form.name || "Not provided"}\n*Phone:* ${form.phone || "Not provided"}\n*Trip Type:* ${form.trip}\n*Date:* ${form.date || "Not specified"}\n*Pickup:* ${form.from || "Not specified"}\n*Drop:* ${form.to || "Not specified"}\n\nPlease confirm availability. Thank you!`;
        window.open(
            "https://wa.me/918056079886?text=" + encodeURIComponent(msg),
            "_blank"
        );
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    const focusStyle = (field: string): React.CSSProperties => ({
        ...inputStyle,
        borderColor: focused === field ? "#FFD700" : "#E8E8E8",
        boxShadow:
            focused === field ? "0 0 0 3px rgba(255,215,0,0.2)" : "none",
        background: focused === field ? "#fff" : "#FAFAFA",
    });

    return (
        <section
            id="booking"
            style={{ background: "#FAFAFA", padding: "100px 6%" }}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
                    Quick Booking
                </div>
                <h2
                    style={{
                        fontFamily: "var(--font-bebas)",
                        fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                        letterSpacing: "1px",
                        lineHeight: 1,
                        color: "#0A0A0A",
                        marginBottom: "10px",
                    }}
                >
                    Reserve Your Ride
                </h2>
                <p style={{ color: "#888", fontSize: "0.95rem", marginBottom: "40px" }}>
                    Fill in the details and we&#39;ll connect you directly on WhatsApp to
                    confirm.
                </p>

                <div
                    style={{
                        background: "#fff",
                        border: "1.5px solid #E8E8E8",
                        borderRadius: "18px",
                        padding: "48px",
                        boxShadow: "0 8px 48px rgba(0,0,0,0.06)",
                    }}
                    className="form-card"
                >
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                            gap: "20px",
                        }}
                    >
                        {/* Name */}
                        <div>
                            <label style={labelStyle}>Your Name</label>
                            <input
                                suppressHydrationWarning
                                type="text"
                                placeholder="Enter full name"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                onFocus={() => setFocused("name")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("name")}
                            />
                        </div>
                        {/* Phone */}
                        <div>
                            <label style={labelStyle}>Phone Number</label>
                            <input
                                suppressHydrationWarning
                                type="tel"
                                placeholder="+91 9XXXXXXXXX"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                onFocus={() => setFocused("phone")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("phone")}
                            />
                        </div>
                        {/* Trip */}
                        <div>
                            <label style={labelStyle}>Trip Type</label>
                            <select
                                suppressHydrationWarning
                                value={form.trip}
                                onChange={(e) => setForm({ ...form, trip: e.target.value })}
                                onFocus={() => setFocused("trip")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("trip")}
                            >
                                <option>Local (Within City)</option>
                                <option>Outstation – All India</option>
                                <option>Airport Transfer</option>
                                <option>Corporate Travel</option>
                                <option>Pilgrimage Tour</option>
                                <option>Group / Tempo Traveller</option>
                                <option>Bus / Coach Hire</option>
                            </select>
                        </div>
                        {/* Date */}
                        <div>
                            <label style={labelStyle}>Pickup Date</label>
                            <input
                                suppressHydrationWarning
                                type="date"
                                value={form.date}
                                onChange={(e) => setForm({ ...form, date: e.target.value })}
                                onFocus={() => setFocused("date")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("date")}
                            />
                        </div>
                        {/* From */}
                        <div>
                            <label style={labelStyle}>Pickup Location</label>
                            <input
                                suppressHydrationWarning
                                type="text"
                                placeholder="Your pickup address"
                                value={form.from}
                                onChange={(e) => setForm({ ...form, from: e.target.value })}
                                onFocus={() => setFocused("from")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("from")}
                            />
                        </div>
                        {/* To */}
                        <div>
                            <label style={labelStyle}>Drop Location</label>
                            <input
                                suppressHydrationWarning
                                type="text"
                                placeholder="Destination address"
                                value={form.to}
                                onChange={(e) => setForm({ ...form, to: e.target.value })}
                                onFocus={() => setFocused("to")}
                                onBlur={() => setFocused(null)}
                                style={focusStyle("to")}
                            />
                        </div>
                    </div>

                    <motion.button
                        suppressHydrationWarning
                        whileHover={{ scale: 1.015, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSubmit}
                        style={{
                            width: "100%",
                            marginTop: "28px",
                            background: sent ? "#22c55e" : "#FFD700",
                            color: "#0A0A0A",
                            fontFamily: "var(--font-jakarta), sans-serif",
                            fontSize: "1rem",
                            fontWeight: 800,
                            padding: "18px",
                            border: "none",
                            borderRadius: "10px",
                            cursor: "pointer",
                            boxShadow: sent
                                ? "0 4px 22px rgba(34,197,94,0.35)"
                                : "0 4px 22px rgba(255,215,0,0.35)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "10px",
                            transition: "background 0.3s, box-shadow 0.3s",
                        }}
                    >
                        {sent ? <CheckIcon /> : <WhatsAppIcon />}
                        {sent ? "Opening WhatsApp..." : "Send Booking Request via WhatsApp"}
                    </motion.button>
                    <p
                        style={{
                            marginTop: "12px",
                            fontSize: "0.8rem",
                            color: "#aaa",
                            textAlign: "center",
                        }}
                    >
                        Opens WhatsApp with your details pre-filled. We confirm within
                        minutes.
                    </p>
                </div>
            </motion.div>

            <style>{`
        @media (max-width: 600px) {
          .form-card { padding: 24px !important; }
        }
      `}</style>
        </section>
    );
}
