import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Benefits } from "./components/Benefits";
import { ImageCarousel } from "./components/ImageCarousel";
import { ClientLogos } from "./components/ClientLogos";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import { useEffect, useState } from "react";

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  // Redirect specific paths to the main route
  useEffect(() => {
    const redirectPaths = new Set([
      "/flotas",
      "/autos",
      "/beneficios",
      "/servicios",
      "/soporte",
      "/contacto",
    ]);
    if (redirectPaths.has(window.location.pathname)) {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  useEffect(() => {
    const handleLoad = () => setIsLoaded(true);
    window.addEventListener("load", handleLoad);
    const fallback = setTimeout(() => setIsLoaded(true), 6000);
    return () => {
      window.removeEventListener("load", handleLoad);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white scroll-smooth overflow-x-hidden">
      {/* Loading overlay to ensure everything appears loaded */}
      {!isLoaded && (
        <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent" />
        </div>
      )}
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