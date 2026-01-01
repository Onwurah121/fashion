import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Collections | Bridal, Bespoke & Ready-to-Wear",
    description: "Explore our latest collections. From exquisite bridal wear to sharp bespoke suits.",
};

const allCollections = [
    {
        id: "bridal",
        title: "Bridal",
        image: "/images/bridal.png",
        description: "The dream wedding dress, custom made for you.",
    },
    {
        id: "bespoke",
        title: "Bespoke Suits",
        image: "/images/bespoke.png",
        description: "Sartorial excellence for the modern gentleman.",
    },
    {
        id: "ready-to-wear",
        title: "Ready to Wear",
        image: "/images/ready-to-wear.png",
        description: "Everyday luxury for effortless style.",
    },
    {
        id: "traditional",
        title: "Traditional Attire",
        image: "/images/hero.png", // Reuse hero for traditional
        description: "Modern interpretations of classic African wear.",
    },
];

export default function CollectionsPage() {
    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title="Our Collections"
                    subtitle="A showcase of versatility and elegance."
                />

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {allCollections.map((col) => (
                                <Link key={col.id} href={`/collections/${col.id}`} className="group relative block h-[400px] overflow-hidden">
                                    <Image
                                        src={col.image}
                                        alt={col.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                                        <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2">{col.title}</h3>
                                        <p className="text-white/80 font-light max-w-sm">{col.description}</p>
                                        <span className="mt-6 border border-white text-white px-6 py-2 uppercase text-xs tracking-widest hover:bg-white hover:text-charcoal transition-colors">
                                            View Collection
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
