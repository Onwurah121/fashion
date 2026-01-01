"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/hero.png" // We will ensure this exists
                    alt="Nigerian Luxury Fashion Model"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 md:bg-black/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto pt-20">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-medium"
                >
                    Tailored in Nigeria · Worn Globally
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight"
                >
                    Elegance Defined <br /> by <span className="text-gold italic">Heritage</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-white/90 text-lg md:text-xl max-w-2xl mb-10 font-light leading-relaxed"
                >
                    Discover bespoke craftsmanship where traditional African aesthetics meet contemporary luxury design.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Button size="lg" className="min-w-[200px]" variant="primary">
                        View Collections
                    </Button>
                    <Button size="lg" className="min-w-[200px] border-white text-white hover:bg-white hover:text-charcoal" variant="outline">
                        Book a Fitting
                    </Button>
                </motion.div>
            </div>
        </div>
    );
}
