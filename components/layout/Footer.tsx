import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-charcoal text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-2xl font-bold">NIGERIAN<span className="text-gold">LUXURY</span></h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Redefining African luxury with bespoke tailoring and contemporary elegance. Made in Nigeria, worn globally.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <Link href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></Link>
                            <Link href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></Link>
                            <Link href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-4">Explore</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/collections" className="hover:text-gold transition-colors">Collections</Link></li>
                            <li><Link href="/services" className="hover:text-gold transition-colors">Services</Link></li>
                            <li><Link href="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
                            <li><Link href="/blog" className="hover:text-gold transition-colors">Journal</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-4">Visit Us</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="mt-1 text-gold" />
                                <span>123 Victoria Island,<br />Lagos, Nigeria</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-gold" />
                                <span>+234 800 123 4567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-gold" />
                                <span>contact@nigerianluxury.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-4">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates on new arrivals and exclusive events.</p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/10 border border-white/20 px-4 py-2 text-sm text-white focus:outline-none focus:border-gold"
                            />
                            <button className="bg-gold text-white px-4 py-2 text-sm uppercase tracking-widest hover:bg-gold-dark transition-colors font-medium">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {currentYear} Nigerian Luxury Fashion. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
