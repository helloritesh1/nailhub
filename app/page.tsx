import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ColorMatcher from "@/components/ColorMatcher";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import EmailCapture from "@/components/EmailCapture";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ColorMatcher />
      <HowItWorks />
      <About />
      <Testimonials />
      <EmailCapture />
      <Footer />
    </main>
  );
}
