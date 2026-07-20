import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceSeo from '@/components/seo/ServiceSeo';

export const metadata: Metadata = {
    title: 'Supabase and PostgreSQL Development Services',
    description: 'Hire a Supabase expert for authentication, row-level security, database design, and scalable app backends.',
    alternates: {
        canonical: '/services/supabase-development',
    },
};

export default function SupabaseDevelopmentPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Supabase Service</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Hire a Supabase Expert for Database and Auth Architecture
                </h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
                    I design backend data layers for apps that need secure auth, row-level security, and long-term database stability.
                </p>

                <section className="mt-10 grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Best for</h2>
                        <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300 list-disc pl-5">
                            <li>Auth systems and user roles</li>
                            <li>Tenant-aware applications</li>
                            <li>Row-level security policies</li>
                            <li>Data modeling and migrations</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What you achieve</h2>
                        <ul className="mt-4 space-y-2 text-gray-600 dark:text-gray-300 list-disc pl-5">
                            <li>Safer multi-user data access</li>
                            <li>Cleaner app architecture</li>
                            <li>Less backend guesswork later</li>
                            <li>Higher trust with technical buyers</li>
                        </ul>
                    </div>
                </section>

                <section className="mt-10 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
                    <h2 className="text-2xl font-bold">Relevant proof</h2>
                    <p className="mt-3 text-blue-100">
                        Conslinq is a strong example of tenant-aware architecture and Supabase-backed access control.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Link href="/projects/conslinq" className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-700">
                            Conslinq case study
                        </Link>
                        <Link href="/projects/resumecraft" className="rounded-lg border border-white px-4 py-2 font-semibold text-white">
                            ResumeCraft case study
                        </Link>
                    </div>
                </section>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/#contact" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
                        Discuss a Supabase project
                    </Link>
                    <Link href="/services" className="rounded-lg border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Back to services hub
                    </Link>
                </div>

                <ServiceSeo
                    slug="supabase-development"
                    serviceName="Supabase and PostgreSQL Architecture"
                    serviceDescription="Authentication, row-level security, data modeling, and scalable Supabase and PostgreSQL backends, delivered remotely for US startups and SaaS teams."
                    serviceType="Database Architecture"
                    breadcrumbLabel="Supabase Development"
                    faqs={[
                        {
                            question: 'Do you set up Supabase for US-based SaaS products?',
                            answer: 'Yes. I work remotely with US founders and teams to design Supabase and PostgreSQL backends, collaborating in English with async-friendly hours that fit US time zones.',
                        },
                        {
                            question: 'What Supabase work do you handle?',
                            answer: 'Authentication and user roles, row-level security policies, tenant-aware multi-user data models, and database migrations that keep your schema stable as you grow.',
                        },
                        {
                            question: 'Can you secure an existing Supabase project?',
                            answer: 'Yes. I review existing row-level security policies and access rules, close gaps that could expose data across tenants, and add tests so access control stays correct as the app changes.',
                        },
                        {
                            question: 'Do you work with plain PostgreSQL too, not just Supabase?',
                            answer: 'Yes. The same data modeling, indexing, and security practices apply to standalone PostgreSQL, whether hosted on Supabase, a cloud provider, or your own infrastructure.',
                        },
                        {
                            question: 'How do we get started?',
                            answer: 'Reach out through the contact form with a short description of your app. After a scoping call I send a written plan and estimate, and most projects can begin within a few days.',
                        },
                    ]}
                />
            </main>
            <Footer />
        </div>
    );
}
