import Hero from "@/components/Hero";
import FleetSection from "@/components/FleetSection";
import BookingForm from "@/components/BookingForm";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CTAStrip from "@/components/CTAStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FleetSection />
      <BookingForm />
      <Services />
      <WhyUs />
      <Testimonials />
      <CTAStrip />
    </>
  );
}
