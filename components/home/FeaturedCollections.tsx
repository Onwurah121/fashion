"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion"; // Add motion if we want scroll animations
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "lucide-react";

const collections = [
    {
        id: "bridal",
        title: "Bridal Couture",
        image: "/images/bridal.png",
        href: "/collections/bridal",
        description: "Timeless elegance for your special day."
    },
    {
        id: "bespoke",
        title: "Bespoke Tailoring",
        image: "/images/bespoke.png",
        href: "/collections/bespoke",
        description: "Impeccably fit suits and traditional attire."
    },
    {
        id: "ready-to-wear",
        title: "Ready to Wear",
        image: "/images/ready-to-wear.png",
        href: "/collections/ready-to-wear",
        description: "Contemporary styles for the modern individual."
    },
];

export function FeaturedCollections() {
    return (
        <Section className="bg-soft-gray">
            <Container>
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <span className="text-gold uppercase tracking-widest text-sm font-bold">Collections</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal mt-2">Curated luxury</h2>
                    </div>
                    <Link href="/collections" className="group flex items-center gap-2 text-charcoal hover:text-gold transition-colors mt-4 md:mt-0 font-medium uppercase tracking-wider text-sm">
                        View All Collections
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {collections.map((collection) => (
                        <Link key={collection.id} href={collection.href} className="group block relative overflow-hidden">
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-200">
                                <Image
                                    src={collection.image}
                                    alt={collection.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                {/* Gradient Overlay on Hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                            </div>

                            <div className="mt-6">
                                <h3 className="text-2xl font-serif font-bold text-charcoal mb-2">{collection.title}</h3>
                                <p className="text-gray-600 font-light">{collection.description}</p>
                                <span className="inline-block mt-4 text-xs font-bold uppercase tracking-widest text-gold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                    Discover
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
