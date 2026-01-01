import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function CollectionDetailPage({ params }: PageProps) {
    const { slug } = await params;
    // In a real app, fetch data based on slug
    // For demo, we just capitalize the slug
    const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

    // Reuse images for demo gallery
    const galleryImages = [
        "/images/hero.png",
        "/images/bridal.png",
        "/images/bespoke.png",
        "/images/ready-to-wear.png",
        "/images/bridal.png", // duplicate for grid
        "/images/bespoke.png", // duplicate for grid
    ];

    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title={title}
                    subtitle={`Explore our exclusive ${title} collection.`}
                />

                <Section>
                    <Container>
                        <div className="masonry-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {galleryImages.map((src, idx) => (
                                <div key={idx} className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 group">
                                    <Image
                                        src={src}
                                        alt={`${title} look ${idx + 1}`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors pointer-events-none" />
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 text-center">
                            <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">Interested in this collection?</h3>
                            <p className="text-gray-600 mb-8 max-w-md mx-auto">Book a private viewing or consultation with our designers.</p>
                            <Link href="/contact">
                                <Button size="lg" variant="primary">Book Appointment</Button>
                            </Link>
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
