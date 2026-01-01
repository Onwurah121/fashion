import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Nigerian Luxury Fashion Designer",
    description: "Discover the story behind our brand, rooted in Nigerian heritage and crafted for the global stage.",
};

export default function AboutPage() {
    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title="Our Story"
                    subtitle="Redefining African Luxury through impeccable craftsmanship and timeless design."
                />

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="relative h-[600px] w-full bg-gray-200">
                                {/* Placeholder for Designer Image - reusing Hero for now or creating a new one ideally */}
                                <Image
                                    src="/images/hero.png"
                                    alt="Designer at work"
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            </div>
                            <div>
                                <span className="text-gold uppercase tracking-widest text-sm font-bold mb-2 block">The Designer</span>
                                <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal mb-6">
                                    Crafted with Passion,<br />Inspired by Culture
                                </h2>
                                <div className="space-y-4 text-gray-600 font-light leading-relaxed">
                                    <p>
                                        Founded in Lagos, Nigeria, our brand represents the pinnacle of African luxury fashion. We believe that true luxury lies in the details—the precise stitch of a bespoke suit, the delicate embellishment of a bridal gown, and the story woven into every fabric.
                                    </p>
                                    <p>
                                        With over a decade of experience dressing the elite, we merge traditional Nigerian aesthetics with modern sartorial techniques. Our goal is not just to make clothes, but to create art that adorns the body.
                                    </p>
                                    <p>
                                        Every piece is tailored in our Lagos studio by a team of master artisans dedicated to perfection.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Container>
                </Section>

                <Section className="bg-charcoal text-white">
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div className="p-6">
                                <h3 className="text-gold text-xl font-serif font-bold mb-4">Values</h3>
                                <p className="text-gray-400 font-light">Integrity, Excellence, and a commitment to showcasing the best of Africa to the world.</p>
                            </div>
                            <div className="p-6 border-l border-r border-white/10">
                                <h3 className="text-gold text-xl font-serif font-bold mb-4">Vision</h3>
                                <p className="text-gray-400 font-light">To be the global reference point for luxury African fashion tailored with world-class standards.</p>
                            </div>
                            <div className="p-6">
                                <h3 className="text-gold text-xl font-serif font-bold mb-4">Process</h3>
                                <p className="text-gray-400 font-light">From sketch to final fitting, our bespoke process ensures a garment that feels like a second skin.</p>
                            </div>
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
