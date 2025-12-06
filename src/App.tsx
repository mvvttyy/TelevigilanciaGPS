import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Benefits } from "./components/Benefits";
import { ImageCarousel } from "./components/ImageCarousel";
import { ClientLogos } from "./components/ClientLogos";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";

export default function App() {
  return (
    <div className="min-h-screen bg-white scroll-smooth overflow-x-hidden">
      <Navigation />
      <Hero />
      <Features />
      <Benefits />
      <ImageCarousel />
      <ClientLogos />
      <CTA />
      <Footer />
    </div>
  );
}