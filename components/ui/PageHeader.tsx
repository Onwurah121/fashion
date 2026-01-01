import React from "react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export function PageHeader({ title, subtitle, className }: PageHeaderProps) {
    return (
        <Section className="bg-soft-gray pt-32 pb-16 md:pt-40 md:pb-24">
            <Container className="text-center">
                <h1 className="text-4xl md:text-6xl font-serif font-bold text-charcoal mb-4 fade-in">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-light">
                        {subtitle}
                    </p>
                )}
            </Container>
        </Section>
    );
}
