
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import MetricsSection from "../components/MetricsSection";
import DoctorDirectory from "../components/DoctorDirectory";
import BookingSection from "../components/BookingSection";
import SubscriptionPlans from "../components/SubscriptionPlans";
import SpecialCareSection from "../components/SpecialCareSection";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <main>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. About CareSync */}
      <AboutSection />

      {/* 3. CareSync Statistics */}
      <MetricsSection />

      {/* 4. Doctors - Show only once */}
      <DoctorDirectory />

      {/* 5. Appointment Booking */}
      <BookingSection />

      {/* 6. Doctor Subscription Plans */}
      <SubscriptionPlans />

      {/* 7. Special Care */}
      <SpecialCareSection />

      {/* 8. Testimonials */}
      <Testimonials />
    </main>
  );
}
