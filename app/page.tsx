import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { Testimonials } from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedCollections />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
