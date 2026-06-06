'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturedUniversities from "@/components/home/FeaturedUniversities";
import ComparePreview from "@/components/home/ComparePreview";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const router = useRouter();

useEffect(() => {
  try {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/sign-in");
    }
  } catch {
    // localStorage unavailable during SSR/prerender
  }
}, []);
  return (
    <main>
      {/* Dark Cinematic Hero */}
      <HeroSection />

      {/* Light SaaS Sections */}
      <StatsSection />
      <FeaturedUniversities />

      {/* Dark Contrast Section */}
      <ComparePreview />

      {/* Black Minimal Footer */}
      <Footer />
    </main>
  );
}
