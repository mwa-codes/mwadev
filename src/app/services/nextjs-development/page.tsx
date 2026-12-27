import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceSeo from '@/components/seo/ServiceSeo';

export const metadata: Metadata = {
    title: 'Hire a Next.js Developer for Production SaaS | Muhammed Waqar Ahmed',
    description:
        'Hire a Next.js developer who ships production SaaS solo. Multi-tenant apps, AI features, dashboards, and MVPs on Next.js 15 + App Router. US-friendly timezone, weekly demos.',
    alternates: {
        canonical: '/services/nextjs-development',
    },
};

export default function NextjsDevelopmentPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Next.js Development Service</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Hire a Next.js Developer for Production SaaS
                </h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
                    I&apos;m Muhammed Waqar Ahmed — a full-stack developer who ships production Next.js applications end-to-end. Not tutorials. Not prototypes. Real multi-tenant SaaS with auth, payments, and paying users. If you&apos;re a US startup or founder who needs a Next.js developer who can deliver a live product instead of a Figma-perfect landing page, this is what I do.
                </p>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">What I actually build with Next.js</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        Every project on my portfolio is a live, deployed Next.js app — not a case study I wrote after the fact. Concrete recent work:
                    </p>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Multi-tenant SaaS platforms</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Consulinq — an immigration case management platform with 5 distinct user roles, tenant-scoped data isolation via row-level security, and Next.js frontend deployed to Vercel talking to a FastAPI backend on Railway. Auth, tenancy, and access control done right at the database layer.
                            </p>
                            <Link href="/projects/conslinq" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-semibold">Read the Consulinq case study →</Link>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">AI-powered products</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                QPDF — a document Q&amp;A product using Next.js for the streaming chat UI and FastAPI + PostgreSQL vector search for retrieval. AI Kit Tools — 10+ browser-based OpenAI utilities shipped as a free SaaS. If you have an AI feature you want in production, I&apos;ve built it.
                            </p>
                            <Link href="/projects/qpdf" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-semibold">Read the QPDF case study →</Link>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">MVPs for founders</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Next.js 15 App Router, TypeScript, Tailwind, Supabase or PostgreSQL, deployed to Vercel. Fixed scope, weekly demos, a live URL in 2–6 weeks. Perfect if you need to validate a product with real users before committing to a full engineering team.
                            </p>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Marketing sites that actually rank</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                This site is one of them. Next.js 15 with proper metadata, dynamic OG images, JSON-LD schema (Service, FAQPage, BreadcrumbList), sitemap generation, and RSS. Not a template. If you want Core Web Vitals in the green and a page Google can actually index, this is the stack.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Next.js stack</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        I use a deliberately small, boring stack because it ships faster and hands off cleaner. Every choice below is one I&apos;ve run in production:
                    </p>
                    <ul className="mt-4 space-y-3 text-gray-600 dark:text-gray-300">
                        <li><strong className="text-gray-900 dark:text-white">Framework:</strong> Next.js 15 with the App Router, React 19, TypeScript strict mode.</li>
                        <li><strong className="text-gray-900 dark:text-white">Styling:</strong> Tailwind CSS v4, with Framer Motion for interaction where it earns its weight.</li>
                        <li><strong className="text-gray-900 dark:text-white">Data layer:</strong> Supabase PostgreSQL with row-level security, or Prisma + PostgreSQL when I need more schema control.</li>
                        <li><strong className="text-gray-900 dark:text-white">Backend:</strong> Next.js API routes for lightweight needs, FastAPI on Railway when the logic gets heavy or Python-native (AI, data pipelines).</li>
                        <li><strong className="text-gray-900 dark:text-white">Auth:</strong> Supabase Auth with JWT + RLS policies, or NextAuth when the identity model is simpler.</li>
                        <li><strong className="text-gray-900 dark:text-white">Deploy:</strong> Vercel for the frontend, Railway or Render for the backend, both connected to GitHub for continuous deploys.</li>
                        <li><strong className="text-gray-900 dark:text-white">AI:</strong> OpenAI SDK, streaming responses, vector search in PostgreSQL when embeddings are involved.</li>
                    </ul>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">How I work</h2>
                    <ol className="mt-4 space-y-4 text-gray-600 dark:text-gray-300">
                        <li>
                            <strong className="text-gray-900 dark:text-white">Week 0 — Scoping call (free, ~30 min).</strong> We talk through what you&apos;re building, who it&apos;s for, and where it needs to run. I send a written scope and fixed-price quote within 24 hours.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">50% deposit.</strong> Standard for freelance work, no surprises. The remaining 50% comes on delivery.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Weekly demos on a real URL.</strong> Every Friday you get a live staging link with what shipped that week. Not a screenshot deck.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Async-first, Slack-friendly.</strong> I write more than I talk. You&apos;ll get daily written updates and a scheduled sync when useful.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Handoff, not lock-in.</strong> The code lives in your GitHub. Clear README, environment docs, and a walkthrough call so your next developer isn&apos;t decoding my brain.
                        </li>
                    </ol>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Pricing</h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">MVPs &amp; landing pages</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$2,500</strong> · 2–4 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Full-stack SaaS</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$5,000</strong> · 4–8 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Ongoing / retainer</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300"><strong>$120/hr</strong> or weekly retainer</p>
                        </div>
                    </div>
                </section>

                <section className="mt-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                    <h2 className="text-2xl font-bold">When I&apos;m the right hire (and when I&apos;m not)</h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <div>
                            <h3 className="font-semibold">Good fit:</h3>
                            <ul className="mt-2 list-disc pl-5 text-blue-100 space-y-1">
                                <li>You need a working product, not a design deliverable</li>
                                <li>You want one accountable person, not a team of 5</li>
                                <li>You value shipping over pixel-perfection at week 1</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold">Not a fit:</h3>
                            <ul className="mt-2 list-disc pl-5 text-blue-100 space-y-1">
                                <li>Pure design or brand work — hire a designer</li>
                                <li>Mobile-native apps (React Native isn&apos;t my main stack)</li>
                                <li>Anything under $2k — real scoping takes real time</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/#contact" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
                        Discuss a Next.js project
                    </Link>
                    <Link href="/services" className="rounded-lg border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Back to all services
                    </Link>
                </div>

                <ServiceSeo
                    slug="nextjs-development"
                    serviceName="Next.js Full-Stack Development"
                    serviceDescription="Production Next.js websites, SaaS apps, dashboards, and conversion-focused landing pages built for performance and SEO, delivered remotely for US clients."
                    serviceType="Web Development"
                    breadcrumbLabel="Next.js Development"
                    faqs={[
                        {
                            question: 'Which Next.js version do you use — App Router or Pages Router?',
                            answer: 'Next.js 15 with the App Router for every new project. It gives us React Server Components, streaming, and better data-fetching patterns out of the box. I still maintain Pages Router codebases when clients hire me for existing apps, but I recommend migrating incrementally when it makes sense.',
                        },
                        {
                            question: 'Can you migrate my existing site to Next.js?',
                            answer: 'Yes. Common migrations I handle: WordPress or Webflow marketing sites to Next.js for speed and SEO, Create React App SPAs to Next.js for better rendering and Core Web Vitals, and older Next.js Pages Router apps to the App Router. Migrations start at $2,500 depending on the source stack and content volume.',
                        },
                        {
                            question: 'Do you handle SEO and Core Web Vitals in Next.js builds?',
                            answer: 'Every Next.js build I ship includes: proper metadata and OpenGraph tags, dynamic OG image generation, JSON-LD schema (Article, Service, FAQPage, BreadcrumbList as appropriate), a real sitemap.ts, RSS feed if it\'s a content site, and Core Web Vitals passing in green. This site is a working example — audit it yourself.',
                        },
                        {
                            question: 'Do you build the backend too, or just frontend?',
                            answer: 'Full-stack. My typical stack is Next.js frontend + Supabase or PostgreSQL for data, with Next.js API routes for lightweight backends and FastAPI on Railway when the logic gets heavy (AI, data pipelines, complex business rules). I ship one accountable, deployed product — not a frontend that needs a separate backend hire.',
                        },
                        {
                            question: 'How do you handle authentication in Next.js apps?',
                            answer: 'Supabase Auth for most projects — it gives me JWT tokens I can wire directly into PostgreSQL row-level security policies, so multi-tenancy is enforced at the database layer, not just in application code. NextAuth for simpler identity needs. Both are production-grade patterns I\'ve run in real client work like Consulinq.',
                        },
                        {
                            question: 'Do you work with US-based startups and founders?',
                            answer: 'Yes — US clients are my main focus. I work in flexible hours with strong overlap for the US business day (typically 10am–6pm ET is easy for me), all communication in English, and async-first over Slack and email. Most US clients say the collaboration feels no different than a local hire.',
                        },
                        {
                            question: 'What if I already have a design in Figma?',
                            answer: 'Perfect — that speeds things up. I convert Figma designs to Next.js + Tailwind implementations, matching your design tokens (colors, spacing, typography) and adding the interaction states, responsiveness, and accessibility your designer probably didn\'t spec.',
                        },
                        {
                            question: 'How do you price Next.js projects?',
                            answer: 'Fixed-scope pricing for well-defined builds: MVPs and landing pages from $2,500 (2–4 weeks), full-stack SaaS from $5,000 (4–8 weeks). Hourly at $120/hr for ongoing work or unclear scope. After a free 30-minute scoping call I send a written estimate within 24 hours — no surprises later.',
                        },
                        {
                            question: 'What happens after the project ships?',
                            answer: 'Two options. Either full handoff — clear README, environment docs, and a walkthrough call so your team can take it from there — or an ongoing retainer for maintenance, feature work, and on-call support. Retainers start at $500/month for light maintenance and scale up to fractional-CTO engagements.',
                        },
                    ]}
                />
            </main>
            <Footer />
        </div>
    );
}
