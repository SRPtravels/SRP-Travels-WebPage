// ─── Business Info ────────────────────────────────────────────────────────────
export const COMPANY_NAME = "SRP Tours and Travels";
export const COMPANY_NAME_FULL = "SRP Tours and Travels";
export const FOUNDER = "R. Dhanasekar";
export const SERVICE_AREA = "All over India";

// ─── Contact Info ────────────────────────────────────────────────────────────
export const PHONE_PRIMARY = "8056079886";
export const PHONE_SECONDARY = "9566058118";
export const PHONE_PRIMARY_DISPLAY = "80560 79886";
export const PHONE_SECONDARY_DISPLAY = "95660 58118";

export const ADDRESS = "Abdul Kalam Street, Navalur, Chennai – 600130";
export const ADDRESS_SHORT = "Navalur, Chennai";
export const ADDRESS_FULL = "Abdul Kalam Street, Navalur, Chennai, Tamil Nadu 600130";

// ─── WhatsApp Links ───────────────────────────────────────────────────────────
const WA_BASE = "https://wa.me/91";
export const WA_BOOK =
    `${WA_BASE}${PHONE_PRIMARY}?text=${encodeURIComponent(
        "Hi SRP Tours and Travels! I would like to book a ride. Please confirm availability."
    )}`;
export const WA_ENQUIRY = `${WA_BASE}${PHONE_PRIMARY}?text=${encodeURIComponent(
    "Hi SRP Tours and Travels! I have an enquiry."
)}`;

// ─── Vehicle Fleet ────────────────────────────────────────────────────────────
export const VEHICLES = [
    { type: "Mini / Sedan", capacity: "4+1", icon: "🚗" },
    { type: "SUV", capacity: "6+1 / 7+1 / 9+1", icon: "🚙" },
    { type: "Tempo Traveller", capacity: "12+1 / 14+1", icon: "🚐" },
    { type: "Coach", capacity: "21+1 / 25+1", icon: "🚌" },
    { type: "Bus", capacity: "Full size", icon: "🚌" },
] as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
] as const;

// ─── Services Data ────────────────────────────────────────────────────────────
export const SERVICES = [
    {
        id: "local",
        title: "Local Rentals",
        tag: "City-wide",
        shortDesc:
            "Hourly and full-day packages within Chennai. Perfect for office commutes, errands, and city tours.",
        fullDesc:
            "Our local rental service gives you complete flexibility within Chennai. Choose from hourly packages or full-day bookings. Available vehicles: Mini/Sedan (4+1) and SUV (6+1, 7+1). Experienced drivers, clean AC vehicles, transparent pricing.",
    },
    {
        id: "outstation",
        title: "Outstation Trips",
        tag: "All India",
        shortDesc:
            "Travel anywhere across India — one-way or round trip. Sedan, SUV, Tempo Traveller & Bus available.",
        fullDesc:
            "Heading anywhere in India? We cover all major destinations — Pondicherry, Coimbatore, Bangalore, Madurai, Ooty, Delhi, Mumbai and beyond. Our fleet includes Sedan (4+1), SUV (6+1/7+1/9+1), Tempo Traveller (12+1/14+1) and Coach (21+1/25+1). Prices are negotiable.",
    },
    {
        id: "airport",
        title: "Airport Transfers",
        tag: "24/7",
        shortDesc:
            "Timely pickups & drops to Chennai Airport. Flight-tracked, available 24×7 with any vehicle size.",
        fullDesc:
            "Never miss a flight. We track your flight in real time and ensure our driver is ready before you land. Available round the clock, 365 days a year. Both domestic and international terminals covered. Sedan to SUV options.",
    },
    {
        id: "driver",
        title: "Call Driver Service",
        tag: "Flexible",
        shortDesc:
            "Use your own car, hire our experienced driver. Ideal for events, late nights, and long journeys.",
        fullDesc:
            "Have your own car but need a reliable driver? Our call driver service lets you hire a professional chauffeur. Perfect for late-night events, weddings, corporate functions, or when you want to sit back and relax.",
    },
    {
        id: "corporate",
        title: "Corporate Travel",
        tag: "OMR IT Parks",
        shortDesc:
            "Monthly packages for IT companies on OMR. Dedicated fleet — Sedan to SUV, GPS tracked, punctual.",
        fullDesc:
            "Trusted by multiple IT companies along the OMR tech corridor. We offer monthly contracts with dedicated vehicles (Sedan, SUV), GPS-tracked fleets, and consistent driver allocation. MIS reports and billing support available.",
    },
    {
        id: "group",
        title: "Group & Tour Packages",
        tag: "12–50 Seats",
        shortDesc:
            "Tempo Travellers (12+1, 14+1), Coaches (21+1, 25+1), and full-size buses for groups and tours.",
        fullDesc:
            "Planning a group trip, pilgrimage, college tour, or corporate outing? Our Tempo Travellers (12+1, 14+1), Coaches (21+1, 25+1), and full-size buses are available all over India. Tirupati, Rameswaram, Velankanni, Ooty, and beyond — prices are negotiable.",
    },
] as const;

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
    {
        stars: 5,
        text: "Booked SRP for our Tirupati trip with a Tempo Traveller. Flawless experience — driver was on time, very polite, and the vehicle was spotless.",
        author: "Ramesh K.",
        location: "Sholinganallur",
    },
    {
        stars: 5,
        text: "Our office uses SRP for daily employee drops along OMR. Reliable, professional, and very affordable. Best travels company in the area.",
        author: "Priya M.",
        location: "IT Manager, OMR",
    },
    {
        stars: 5,
        text: "Called them at 4am for an airport drop and they were at my doorstep within 20 minutes. Incredible service, truly 24×7!",
        author: "Arun S.",
        location: "Navalur",
    },
    {
        stars: 5,
        text: "Hired a Coach (25+1) for our college tour to Ooty. Very professional, punctual, and the price was very reasonable. Will book again!",
        author: "Karthik V.",
        location: "Kelambakkam",
    },
    {
        stars: 5,
        text: "Used their SUV for a Bangalore outstation trip. Smooth ride, great driver, fair price. Highly recommended for all-India travel.",
        author: "Meera R.",
        location: "Perungudi",
    },
    {
        stars: 5,
        text: "Best airport transfer service in Chennai. They tracked my delayed flight and still had the driver ready on time!",
        author: "Sunitha N.",
        location: "Padur",
    },
] as const;
