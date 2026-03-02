import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFD700",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "SRP Tours and Travels – Car Rentals & Taxi | Navalur, OMR, Chennai",
    template: "%s | SRP Tours and Travels",
  },
  description:
    "SRP Tours and Travels — trusted car rental, outstation trips, airport transfers, group tours & corporate travel from Navalur, OMR, Chennai. Sedan, SUV, Tempo Traveller, Coach & Bus available 24×7 across India. Call 80560 79886.",
  keywords: [
    "car rental Chennai",
    "cab service OMR Chennai",
    "outstation taxi Chennai",
    "airport transfer Chennai",
    "tempo traveller hire Chennai",
    "bus hire Chennai",
    "group tour Chennai",
    "corporate travel OMR",
    "SRP Tours and Travels",
    "all India car rental",
    "taxi Navalur",
    "taxi OMR",
    "car rental Navalur",
    "travels Navalur Chennai",
    "R Dhanasekar travels",
  ],
  authors: [{ name: "SRP Tours and Travels" }],
  creator: "SRP Tours and Travels",
  openGraph: {
    title: "SRP Tours and Travels – Car Rentals & Taxi | Navalur, OMR, Chennai",
    description:
      "Reliable 24×7 cab, car rental, tempo traveller and bus hire from Navalur, OMR, Chennai — covering all of India. Call 80560 79886.",
    type: "website",
    locale: "en_IN",
    siteName: "SRP Tours and Travels",
  },
  twitter: {
    card: "summary_large_image",
    title: "SRP Tours and Travels – Car Rentals & Taxi | Navalur, OMR, Chennai",
    description:
      "Reliable 24×7 cab, car rental, tempo traveller and bus hire from Navalur, OMR, Chennai.",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://srptravelsomr.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://srptravelsomr.com",
  name: "SRP Tours and Travels",
  description:
    "SRP Tours and Travels offers reliable car rental, outstation trips, airport transfers, group tours and corporate travel across India from Navalur, OMR, Chennai.",
  url: "https://srptravelsomr.com",
  telephone: ["+918056079886", "+919566058118"],
  email: "srptravels@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Abdul Kalam Street",
    addressLocality: "Navalur",
    addressRegion: "Tamil Nadu",
    postalCode: "600130",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.8406,
    longitude: 80.2276,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI, Bank Transfer",
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  founder: {
    "@type": "Person",
    name: "R. Dhanasekar",
  },
  knowsAbout: [
    "Car Rental",
    "Taxi Service",
    "Outstation Trips",
    "Airport Transfers",
    "Tempo Traveller Hire",
    "Bus Hire",
    "Corporate Travel",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${bebas.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

