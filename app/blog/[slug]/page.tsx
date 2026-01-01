import { PageHeader } from "@/components/ui/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const title = slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

    return (
        <>
            <Header />
            <main>
                <PageHeader
                    title={title}
                    subtitle="Fashion Insights"
                />

                <Section>
                    <Container className="max-w-3xl">
                        <article className="prose prose-lg prose-gold mx-auto">
                            <p className="lead text-xl text-gray-600 mb-8 font-light">
                                (This is a placeholder for the blog post content. In a real application, this would differ based on the slug: {slug})
                            </p>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <h3 className="font-serif text-2xl mt-8 mb-4">The Future of Nigerian Fashion</h3>
                            <p>
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                        </article>

                        <div className="mt-12 pt-8 border-t border-gray-200">
                            <Link href="/blog">
                                <Button variant="outline">Back to Journal</Button>
                            </Link>
                        </div>
                    </Container>
                </Section>
            </main>
            <Footer />
        </>
    );
}
