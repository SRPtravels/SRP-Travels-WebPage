"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const WA_LINK =
    "https://wa.me/918056079886?text=Hi%20SRP%20Travels!%20I%20would%20like%20to%20book%20a%20ride.%20Please%20confirm%20availability.";

const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.134.558 4.133 1.532 5.875L0 24l6.302-1.513A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.007-1.373l-.36-.213-3.728.895.928-3.633-.235-.374A9.818 9.818 0 1 1 12 21.818z" />
    </svg>
);

export default function FloatingWhatsApp() {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            style={{
                position: "fixed",
                bottom: "28px",
                right: "28px",
                zIndex: 999,
                display: "flex",
                alignItems: "center",
                gap: "12px",
            }}
        >
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        initial={{ opacity: 0, x: 10, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 10, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        style={{
                            background: "#0A0A0A",
                            color: "#fff",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            padding: "8px 14px",
                            borderRadius: "8px",
                            whiteSpace: "nowrap",
                            letterSpacing: "0.3px",
                        }}
                    >
                        Chat with us on WhatsApp
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setHovered(true)}
                onHoverEnd={() => setHovered(false)}
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "#0A0A0A",
                    border: "2.5px solid #FFD700",
                    textDecoration: "none",
                    boxShadow: "0 6px 28px rgba(0,0,0,0.22)",
                }}
            >
                <WhatsAppIcon />
            </motion.a>
        </div>
    );
}
