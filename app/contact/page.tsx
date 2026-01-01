import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Book a Fitting",
    description: "Visit our Lagos studio or book an appointment online. We are ready to bring your fashion dreams to life.",
};

export default function ContactPage() {
    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title="Contact Us"
                    subtitle="We'd love to hear from you. Book a consultation or visit our studio."
                />

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                            {/* Contact Info */}
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-charcoal mb-8">Get in Touch</h2>
                                <div className="space-y-8 mb-12">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="text-gold mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-charcoal">Studio Location</h4>
                                            <p className="text-gray-600 font-light">123 Victoria Island, Lagos, Nigeria</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Phone className="text-gold mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-charcoal">Phone / WhatsApp</h4>
                                            <p className="text-gray-600 font-light">+234 800 123 4567</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Mail className="text-gold mt-1" size={24} />
                                        <div>
                                            <h4 className="font-bold text-charcoal">Email</h4>
                                            <p className="text-gray-600 font-light">bookings@nigerianluxury.com</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Map Embed */}
                                <div className="w-full h-[300px] bg-gray-200 grayscale hover:grayscale-0 transition-all">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7289893708!2d3.418!3d6.431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8ac3e8435d67%3A0x!2sVictoria%20Island%2C%20Lagos!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        title="Studio Location"
                                    ></iframe>
                                </div>
                            </div>

                            {/* Form */}
                            <div className="bg-soft-gray p-8 md:p-12">
                                <h3 className="text-2xl font-serif font-bold text-charcoal mb-6">Send a Message</h3>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                            <input type="text" className="w-full p-3 border border-gray-300 focus:border-gold focus:outline-none bg-white" placeholder="John" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                            <input type="text" className="w-full p-3 border border-gray-300 focus:border-gold focus:outline-none bg-white" placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input type="email" className="w-full p-3 border border-gray-300 focus:border-gold focus:outline-none bg-white" placeholder="john@example.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Service Interested In</label>
                                        <select className="w-full p-3 border border-gray-300 focus:border-gold focus:outline-none bg-white">
                                            <option>Bespoke Tailoring</option>
                                            <option>Bridal Consultation</option>
                                            <option>Corporate Uniforms</option>
                                            <option>General Inquiry</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                        <textarea rows={4} className="w-full p-3 border border-gray-300 focus:border-gold focus:outline-none bg-white" placeholder="How can we help you?"></textarea>
                                    </div>
                                    <Button type="submit" className="w-full">
                                        Send Message
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
