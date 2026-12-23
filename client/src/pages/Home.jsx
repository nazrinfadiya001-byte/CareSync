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
      <HeroSection />
      <AboutSection />
      <MetricsSection />
      <DoctorDirectory />
      <BookingSection />
      <SubscriptionPlans />
      <SpecialCareSection />
      <Testimonials />
    </main>
  );
}