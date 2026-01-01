import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Scissors, Heart, Briefcase, Eye } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Services | Bespoke Tailoring & Fashion Consultation",
    description: "Expert fashion services including bespoke tailoring, bridal consultations, and corporate styling.",
};

const services = [
    {
        icon: Scissors,
        title: "Bespoke Tailoring",
        description: "Experience the ultimate luxury of a made-to-measure suit or outfit. We take over 20 measurements to ensure a flawless fit that complements your physique.",
    },
    {
        icon: Heart,
        title: "Bridal Couture",
        description: "From the initial sketch to the final fitting, we walk with you to create the dress of your dreams. Traditional or white wedding, we do it all.",
    },
    {
        icon: Briefcase,
        title: "Corporate Staffing",
        description: "Elevate your brand image with stylish, professional uniforms designed to reflect your corporate identity.",
    },
    {
        icon: Eye,
        title: "Fashion Consultation",
        description: "Not sure what to wear? Our expert stylists will guide you through current trends and what works best for your personal style.",
    },
];

export default function ServicesPage() {
    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title="Our Services"
                    subtitle="Comprehensive design services tailored to your needs."
                />

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {services.map((service, idx) => (
                                <div key={idx} className="flex gap-6 p-6 border border-gray-100 hover:border-gold/30 hover:shadow-lg transition-all group">
                                    <div className="shrink-0">
                                        <div className="w-12 h-12 bg-charcoal text-gold flex items-center justify-center rounded-full group-hover:bg-gold group-hover:text-white transition-colors">
                                            <service.icon size={24} />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-serif font-bold text-charcoal mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                                        <p className="text-gray-600 font-light leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
