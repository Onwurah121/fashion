import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Fashion Blog | Trends & Style Tips from Lagos",
    description: "Read the latest updates on Nigerian fashion trends, bridal tips, and luxury lifestyle.",
};

const posts = [
    {
        slug: "top-nigerian-fashion-trends-2025",
        title: "Top Nigerian Fashion Trends in 2025",
        excerpt: "From bold Ankara prints to minimalist luxury, discover what will define the fashion scene in Lagos this year.",
        category: "Trends",
        date: "Jan 1, 2026",
    },
    {
        slug: "how-to-choose-bridal-designer-lagos",
        title: "How to Choose a Bridal Designer in Lagos",
        excerpt: "Planning a wedding? Here are the key factors to consider when selecting a bespoke designer for your big day.",
        category: "Bridal",
        date: "Dec 28, 2025",
    },
    {
        slug: "maintenance-luxury-fabrics",
        title: "Caring for Your Bespoke Suits and Lace",
        excerpt: "Expert tips on maintaining the quality and longevity of your premium garments.",
        category: "Lifestyle",
        date: "Dec 15, 2025",
    },
];

export default function BlogPage() {
    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title="The Journal"
                    subtitle="Insights on style, culture, and craftsmanship."
                />

                <Section>
                    <Container>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {posts.map((post) => (
                                <article key={post.slug} className="group bg-white border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
                                    <div className="text-gold text-xs font-bold uppercase tracking-widest mb-3">
                                        {post.category} — {post.date}
                                    </div>
                                    <h3 className="text-2xl font-serif font-bold text-charcoal mb-4 group-hover:text-gold transition-colors">
                                        <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                                            <span className="absolute inset-0" aria-hidden="true" />
                                            {post.title}
                                        </Link>
                                    </h3>
                                    <p className="text-gray-600 font-light mb-6 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <span className="text-sm font-medium text-charcoal underline decoration-gold/50 group-hover:decoration-gold transition-all">
                                        Read Article
                                    </span>
                                </article>
                            ))}
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
