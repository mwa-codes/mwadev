import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceSeo from '@/components/seo/ServiceSeo';

export const metadata: Metadata = {
    title: 'Hire a Supabase Developer for Multi-Tenant SaaS | Muhammed Waqar Ahmed',
    description:
        'Hire a Supabase and PostgreSQL developer for auth, row-level security, and multi-tenant SaaS backends. Production experience with tenant-scoped data isolation.',
    alternates: {
        canonical: '/services/supabase-development',
    },
};

export default function SupabaseDevelopmentPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Supabase Development Service</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Hire a Supabase Developer for Multi-Tenant SaaS
                </h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
                    I&apos;m Muhammed Waqar Ahmed — a full-stack developer specializing in Supabase and PostgreSQL for production SaaS. If you&apos;re building a multi-tenant app where different customers should never see each other&apos;s data, this is what I do. Row-level security enforced at the database, not the application. Auth wired correctly the first time. Schemas that don&apos;t rot as you scale.
                </p>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">What I build with Supabase</h2>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Multi-tenant architecture</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Consulinq — an immigration case management platform with 5 user roles (admins, vendors, resellers, team members, clients) and strict tenant isolation. Tenant identity flows through JWT claims into row-level security policies, so a query from a client account physically cannot return data from another tenant, even if the app layer has a bug.
                            </p>
                            <Link href="/projects/conslinq" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-semibold">Read the Consulinq case study →</Link>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Auth systems &amp; user roles</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Supabase Auth wired to your product: email/password, magic link, OAuth providers, plus role-based access control mapped to database policies. Not just &quot;is the user logged in&quot; but &quot;which specific rows can they read and write, and why.&quot;
                            </p>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Schema &amp; data modeling</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Normalized PostgreSQL schemas that reflect how your business actually works, with proper foreign keys, indexes, and constraints. Migrations that are reversible. Seed data that lets a new developer run the app locally in one command.
                            </p>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Security audits</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Existing Supabase project? I audit RLS policies, look for the classic gaps (missing policies on write operations, service-role keys leaked into client bundles, JWT claims not verified), and write tests so access control stays correct as the app changes.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Row-level security, done right</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        Most SaaS security bugs I&apos;ve seen come from one pattern: developers enforce access at the application layer (an <code className="text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded">if user.tenant_id === row.tenant_id</code> check) and forget that any bug in that check leaks data. RLS moves the check into the database itself — the database refuses to return rows the user isn&apos;t allowed to see, no matter what the app does.
                    </p>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        How I set it up:
                    </p>
                    <ul className="mt-3 space-y-2 text-gray-600 dark:text-gray-300 list-disc pl-5">
                        <li>Every tenant-scoped table has RLS <em>enabled</em> (not just declared — Supabase makes this easy to forget)</li>
                        <li>Policies are written for every operation: SELECT, INSERT, UPDATE, DELETE. Missing a policy is the #1 real-world hole</li>
                        <li>Tenant identity comes from a JWT claim, not from a header or a request body — those can be forged</li>
                        <li>The service-role key stays server-side, always. Never shipped to the browser</li>
                        <li>Automated tests verify that user A cannot read user B&apos;s data, even after schema changes</li>
                    </ul>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My database stack</h2>
                    <ul className="mt-4 space-y-3 text-gray-600 dark:text-gray-300">
                        <li><strong className="text-gray-900 dark:text-white">Database:</strong> PostgreSQL (via Supabase or standalone). pgvector for embeddings, PostGIS if geo, standard extensions where useful.</li>
                        <li><strong className="text-gray-900 dark:text-white">Auth:</strong> Supabase Auth with JWT + RLS. Auth0 or Clerk when the identity model is more complex (SSO, SCIM).</li>
                        <li><strong className="text-gray-900 dark:text-white">ORM:</strong> Prisma when I want schema-first migrations and type safety, direct SQL via <code className="text-sm bg-gray-100 dark:bg-gray-800 px-1 rounded">postgres.js</code> when I want zero abstraction.</li>
                        <li><strong className="text-gray-900 dark:text-white">Realtime:</strong> Supabase Realtime for live dashboards and multi-user collaboration UIs.</li>
                        <li><strong className="text-gray-900 dark:text-white">Storage:</strong> Supabase Storage or S3-compatible, with signed URLs for private uploads.</li>
                        <li><strong className="text-gray-900 dark:text-white">Edge Functions:</strong> Supabase Edge Functions (Deno) for low-latency serverless logic. FastAPI on Railway when the backend gets heavier.</li>
                    </ul>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Pricing</h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Backend setup</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$2,500</strong> · 2–3 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Multi-tenant SaaS backend</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$5,000</strong> · 4–6 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Security audit</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$1,500</strong> · 1 week</p>
                        </div>
                    </div>
                </section>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/#contact" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
                        Discuss a Supabase project
                    </Link>
                    <Link href="/services" className="rounded-lg border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Back to all services
                    </Link>
                </div>

                <ServiceSeo
                    slug="supabase-development"
                    serviceName="Supabase and PostgreSQL Architecture"
                    serviceDescription="Authentication, row-level security, and multi-tenant PostgreSQL backends for production SaaS, delivered remotely for US startups."
                    serviceType="Database Architecture"
                    breadcrumbLabel="Supabase Development"
                    faqs={[
                        {
                            question: 'What is row-level security and why does it matter?',
                            answer: 'Row-level security (RLS) is a PostgreSQL feature that filters query results based on the current user\'s identity — enforced by the database itself, not the application. In a multi-tenant SaaS this is the difference between "our security depends on every developer remembering to add a WHERE tenant_id = ? clause" and "the database physically refuses to return other tenants\' data." For anything handling regulated or customer data, RLS is table stakes.',
                        },
                        {
                            question: 'Is Supabase suitable for a real production SaaS?',
                            answer: 'Yes — I run it in production for Consulinq, a live immigration case management platform serving multiple business roles. It gives you managed PostgreSQL, auth, storage, realtime, and edge functions in one platform, so you don\'t stitch together five services on day one. The typical concern I hear is "can it scale?" — the answer is yes, it\'s just PostgreSQL under the hood, and PostgreSQL scales to companies bigger than yours will ever be.',
                        },
                        {
                            question: 'Supabase vs Firebase vs building on plain PostgreSQL?',
                            answer: 'Supabase gives you PostgreSQL with SQL, foreign keys, and RLS — Firebase gives you NoSQL and eventual regret when you need joins. Plain PostgreSQL (on RDS, Neon, or self-hosted) gives you more control but you\'ll spend weeks re-implementing what Supabase gives you free: auth, storage, edge functions, realtime. I recommend Supabase for 90% of new SaaS builds and plain PostgreSQL when you need very specific configuration or already have an ops team.',
                        },
                        {
                            question: 'Can you audit or fix my existing Supabase project?',
                            answer: 'Yes, and I do this regularly. Common findings: RLS enabled on some tables but not others, policies defined for SELECT but forgotten on INSERT/UPDATE/DELETE, service-role keys accidentally exposed to the browser, tenant claims trusted from client-supplied headers instead of JWT. I\'ll deliver a written audit with severity ratings, then fix the critical items. Audits start at $1,500 for a typical single-app project.',
                        },
                        {
                            question: 'Do you handle database migrations without downtime?',
                            answer: 'For most schema changes yes. Adding columns, adding indexes concurrently, backfilling data in batches — all doable while the app stays live. For breaking changes (renaming columns, changing types) I\'ll walk you through the multi-step migration pattern that keeps old and new versions running side-by-side until the deploy completes. Standard stuff for production PostgreSQL, but not every developer has done it.',
                        },
                        {
                            question: 'What about vector search for AI features?',
                            answer: 'Supabase supports pgvector natively, which means you can store embeddings and do semantic search from the same PostgreSQL database as your app data — no separate vector DB to run. I\'ve shipped this pattern in production (QPDF) and it\'s the right choice up to millions of embeddings. Beyond that, we move to Pinecone or Qdrant.',
                        },
                        {
                            question: 'Do you work with plain PostgreSQL, not just Supabase?',
                            answer: 'Yes. Same modeling, indexing, and security patterns apply to standalone PostgreSQL on RDS, Neon, Railway, Fly, or self-hosted. The auth and edge-function pieces are what change — for non-Supabase setups I typically pair PostgreSQL with Clerk or Auth0 for auth and FastAPI or Next.js API routes for the backend.',
                        },
                        {
                            question: 'How do we get started?',
                            answer: 'Reach out through the contact form with a short description of your app and where you are in the build. After a free 30-minute scoping call, you get a written plan and estimate within 24 hours. Most projects start within a week of the first email.',
                        },
                    ]}
                />
            </main>
            <Footer />
        </div>
    );
}
