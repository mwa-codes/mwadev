import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { posts } from "@/data/posts";

const post = posts.find((entry) => entry.slug === "cursor-vs-github-copilot-vs-claude")!;

export const metadata: Metadata = {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
        title: post.ogTitle,
        description: post.description,
        type: "article",
        url: `https://mwadev.me/blog/${post.slug}`,
        images: [
            {
                url: `/og?title=${encodeURIComponent(post.ogTitle ?? post.title)}&subtitle=${encodeURIComponent(post.ogSubtitle ?? "AI coding tools compared • 2026")}`,
                width: 1200,
                height: 630,
                alt: post.title,
            },
        ],
    },
};

export default function Page() {
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.description,
        author: {
            "@type": "Person",
            name: "Muhammed Waqar Ahmed",
            url: "https://mwadev.me",
        },
        datePublished: post.publishedAt,
        dateModified: post.modifiedAt ?? post.publishedAt,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://mwadev.me/blog/${post.slug}`,
        },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
            {
                "@type": "Question",
                name: "Is Cursor better than GitHub Copilot?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "It depends on how you work. Copilot is an assistant inside your existing IDE (VS Code, JetBrains, Neovim), so it's the least disruptive to adopt. Cursor is a standalone AI-first editor built around chat and repo-wide edits, and it lets you choose the underlying model — including Claude. If you want deep, multi-file changes driven by AI, Cursor tends to feel more capable; if you want lightweight inline completions in the editor you already use, Copilot is simpler.",
                },
            },
            {
                "@type": "Question",
                name: "Where does Claude fit compared to Cursor and Copilot?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Claude is a model family (Opus 4.8, Sonnet 5, Haiku 4.5) rather than an editor. It powers agentic coding through Claude Code (terminal, desktop, web, and IDE extensions) and through editors like Cursor. Developers reach for Claude when a task needs strong reasoning, large context, or reliable multi-file agentic work — the harder problems where completion-style tools struggle.",
                },
            },
            {
                "@type": "Question",
                name: "Which AI coding tool is best for privacy?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "For strict data isolation or on-premise deployment, Tabnine and enterprise plans of the major tools offer the strongest controls. Copilot Business and Claude's enterprise plans do not train on your code. Cursor lets you configure privacy mode. Always confirm data-retention terms against your compliance requirements before rolling a tool out.",
                },
            },
        ],
    };

    return (
        <>
            <Script id="article-schema-cursor-copilot-claude" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }} />
            <Script id="faq-schema-cursor-copilot-claude" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
            <div className="min-h-screen bg-white dark:bg-gray-900">
                <Header />
                <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <article className="space-y-6">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Blog • Updated Jul 2026</p>
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Cursor vs GitHub Copilot vs Claude: Which to Use in 2026</h1>

                        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                            These three names come up in almost every &quot;which AI coding tool should I use&quot; conversation in 2026 — but they aren&apos;t the same kind of thing. Copilot and Cursor are editors (or editor add-ons); Claude is the model that increasingly sits underneath them. Here&apos;s how I actually think about picking between them for day-to-day work.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">The short version</h2>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                            <li><strong className="text-gray-900 dark:text-white">GitHub Copilot</strong> — the least disruptive to adopt. It lives in the IDE you already use and shines at inline completion.</li>
                            <li><strong className="text-gray-900 dark:text-white">Cursor</strong> — an AI-first editor built for chat-driven, repo-wide edits. You can point it at the model you prefer, including Claude.</li>
                            <li><strong className="text-gray-900 dark:text-white">Claude</strong> — the model many developers now reach for on the hard problems: complex reasoning, large context, and multi-file agentic changes.</li>
                        </ul>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">GitHub Copilot: the default in-IDE assistant</h2>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            Copilot&apos;s biggest advantage is that it meets you where you already work — VS Code, JetBrains, Neovim, Visual Studio — with strong inline suggestions across 40+ languages. For teams that want a productivity bump without changing tools, it&apos;s the safest starting point. Pricing is $10/month for individuals and $19/month for business, and Copilot Business doesn&apos;t retain or train on your code.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Cursor: the AI-first editor</h2>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            Cursor is a VS Code fork rebuilt around AI. Instead of just completing lines, it&apos;s designed for describing a change in chat and letting the tool apply it across many files with full codebase awareness. Crucially, Cursor lets you choose the underlying model — so you can run <strong className="text-gray-900 dark:text-white">Claude</strong> inside it and get Claude&apos;s reasoning with Cursor&apos;s editing UX. Free tier, $20/month Pro, and custom Business plans.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Claude: the model for the hard problems</h2>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            Claude (from Anthropic) isn&apos;t an editor — it&apos;s a model family: <strong className="text-gray-900 dark:text-white">Opus 4.8</strong> for the deepest reasoning, <strong className="text-gray-900 dark:text-white">Sonnet 5</strong> for a balance of speed and cost, and <strong className="text-gray-900 dark:text-white">Haiku 4.5</strong> for fast, low-cost work. It powers agentic coding through <strong className="text-gray-900 dark:text-white">Claude Code</strong> — available in the terminal, desktop and web apps, and as VS Code and JetBrains extensions — as well as through the API and editors like Cursor. In my own work I reach for Claude when a task needs to hold a lot of context and reason carefully across many files, which is exactly where autocomplete-style tools tend to fall short.
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">How to choose</h2>
                        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
                            <li>Want a low-friction boost inside your current IDE? Start with <strong className="text-gray-900 dark:text-white">Copilot</strong>.</li>
                            <li>Want an AI-native editor for large, chat-driven refactors? Use <strong className="text-gray-900 dark:text-white">Cursor</strong> — and run Claude inside it.</li>
                            <li>Working on genuinely hard, multi-file, reasoning-heavy tasks? Lean on <strong className="text-gray-900 dark:text-white">Claude</strong> via Claude Code or Cursor.</li>
                            <li>Need on-premise or strict data isolation? Evaluate enterprise plans and privacy modes before rolling anything out.</li>
                        </ul>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                            These tools aren&apos;t mutually exclusive. A common setup in 2026 is Copilot for quick completions, Cursor as the editor, and Claude as the model doing the heavy lifting. For the wider landscape — testing, CI/CD, and security tooling — see my {" "}
                            <Link href="/blog/ultimate-guide-ai-development-tools" className="text-blue-600 dark:text-blue-400 hover:underline">guide to the best AI development tools in 2026</Link>.
                        </p>

                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Want AI built into your product or workflow?</h2>
                            <p className="mt-2 text-gray-700 dark:text-gray-300">
                                I build AI-powered products and developer workflows with Next.js, FastAPI, and Claude.
                            </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <Link href="/services/ai-development" className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition-colors">AI development service</Link>
                                <Link href="/blog" className="rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Read more articles</Link>
                                <Link href="/#contact" className="rounded-lg border border-gray-300 dark:border-gray-700 px-4 py-2 font-semibold text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Contact me</Link>
                            </div>
                        </div>
                    </article>
                </main>
                <Footer />
            </div>
        </>
    );
}
