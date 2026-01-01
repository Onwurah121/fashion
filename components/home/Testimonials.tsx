import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

const testimonials = [
    {
        quote: "The attention to detail is unmatched. My wedding dress was a masterpiece.",
        author: "Amara Okeke",
        role: "Bride",
    },
    {
        quote: "Nigerian Luxury brings a modern twist to traditional wears that stands out globally.",
        author: "BellaNaija Style",
        role: "Press",
    },
    {
        quote: "Exquisite craftsmanship. I wear their suits to every board meeting.",
        author: "Tunde Adebayo",
        role: "CEO, TechPoint",
    },
];

export function Testimonials() {
    return (
        <Section className="bg-charcoal text-white">
            <Container>
                <div className="text-center mb-16">
                    <span className="text-gold uppercase tracking-widest text-sm font-bold">Testimonials</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mt-2">Client Love</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {testimonials.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-6 border border-white/10 hover:border-gold/50 transition-colors">
                            <div className="text-gold text-4xl font-serif mb-4">“</div>
                            <p className="text-lg font-light italic mb-6 text-gray-300 min-h-[80px]">
                                {item.quote}
                            </p>
                            <div>
                                <h4 className="font-bold text-white uppercase tracking-wider text-sm">{item.author}</h4>
                                <span className="text-xs text-gold mt-1 block">{item.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
