import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { projects } from '@/data/projects';
import ProjectCaseStudy from '@/components/sections/ProjectCaseStudy';

export const metadata: Metadata = {
    title: 'Consulinq — Multi-Tenant Case Management Platform',
    description:
        'Consulinq is a live, tenant-aware immigration case management platform built with Next.js, FastAPI, Supabase PostgreSQL, Railway, and Vercel.',
    alternates: { canonical: '/projects/conslinq' },
    openGraph: {
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'MWA Dev – AI Full-Stack Developer',
            },
        ],
    },
};

const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Consulinq',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
        'A secure, tenant-aware immigration operations platform for managing cases, users, products, documents, and approvals across multiple business roles.',
    url: 'https://mwadev.me/projects/conslinq',
    author: {
        '@type': 'Person',
        name: 'Muhammed Waqar Ahmed',
        url: 'https://mwadev.me',
    },
    featureList: [
        'Multi-role Authentication and Authorization',
        'Tenant-aware Routing and Data Isolation',
        'Supabase Row-level Security with JWT Claims',
        'FastAPI Backend',
        'Next.js Frontend',
        'Railway and Vercel Deployment',
        'Diagnostics and Health Endpoints',
    ],
};

export default function Page() {
    const project = projects.find((p) => p.slug === 'conslinq');

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            {project && (
                <ProjectCaseStudy
                    project={project}
                    eyebrow="Case Study"
                    intro="A multi-tenant immigration operations platform where admins, vendors, resellers, team members, and clients all work in one system — without ever seeing each other's data."
                    challengeTitle="The challenge"
                    challengeBody="Immigration firms handle regulated client data, run multi-stage case workflows, and coordinate across vendors and resellers. Each tenant needs full isolation, five distinct roles need different views, and any leak of another tenant's data is a compliance incident — not a bug."
                    solutionTitle="The approach"
                    solutionBody="Next.js frontend on Vercel, FastAPI backend on Railway, Supabase PostgreSQL with row-level security tied to JWT claims. Tenant identity is enforced at the database layer, so every query is scoped whether the caller is a UI, API, or admin script. Diagnostics endpoints expose connectivity and auth state without leaking data — critical for shipping and debugging in production."
                    outcomeTitle="What shipped"
                    outcomeBullets={[
                        'Live production platform serving 5 distinct user roles with strict tenant isolation',
                        'Row-level security policies enforcing tenant boundaries at the database layer, not the app layer',
                        'Split frontend/backend deploy (Vercel + Railway) — each scales and rolls back independently',
                        'End-to-end delivery solo: auth, schema, API, UI, and deploy pipeline',
                    ]}
                    primaryCtaLabel="Need a similar multi-tenant product?"
                    primaryCtaHref="/#contact"
                    proofLinks={[
                        { label: 'View the Next.js service page', href: '/services/nextjs-development' },
                        { label: 'View the Supabase service page', href: '/services/supabase-development' },
                    ]}
                />
            )}
            <Footer />
            <Script
                id="schema-softwareapp-conslinq"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
            />
        </div>
    );
}
