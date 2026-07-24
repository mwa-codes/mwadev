import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/components/layout/Header';
import { projects } from '@/data/projects';
import Footer from '@/components/layout/Footer';
import ProjectCaseStudy from '@/components/sections/ProjectCaseStudy';

export const metadata: Metadata = {
    title: 'AI PDF Chatbot — Chat With Any PDF | QPDF Case Study',
    description:
        'QPDF is an AI PDF chatbot that lets you chat with and ask questions about any PDF. Built with Next.js, FastAPI, PostgreSQL, and OpenAI embeddings for semantic search.',
    alternates: { canonical: '/projects/qpdf' },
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
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "QPDF",
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web",
    "description": "AI PDF chatbot enabling natural-language Q&A over documents using embeddings and semantic search.",
    "url": "https://mwadev.me/projects/qpdf",
    "author": {
        "@type": "Person",
        "name": "Muhammed Waqar Ahmed",
        "url": "https://mwadev.me"
    }
};

export default function Page() {
    const project = projects.find(p => p.slug === 'qpdf');
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            {project && (
                <ProjectCaseStudy
                    project={project}
                    eyebrow="Case Study"
                    intro="An AI PDF chatbot that lets users ask questions in plain English and get answers grounded in the exact document — built end-to-end: ingestion pipeline, vector search, chat UI, and deploy."
                    challengeTitle="The challenge"
                    challengeBody="Users don't want to read a 60-page PDF to find one answer. But naive LLM approaches hallucinate, and dumping the whole PDF into a prompt is expensive and slow. The product needed reliable retrieval, low-latency chat, and answers grounded in the source — not made up."
                    solutionTitle="The approach"
                    solutionBody="FastAPI ingestion pipeline chunks PDFs and stores OpenAI embeddings in PostgreSQL for semantic search. On query, the closest chunks are retrieved and passed as context to the model, so answers stay grounded in the actual document. Next.js frontend handles upload, streaming chat, and multi-document sessions."
                    outcomeTitle="What shipped"
                    outcomeBullets={[
                        'Production RAG pipeline: chunking, embeddings, vector search, and grounded generation',
                        'Sub-second retrieval on typical documents with PostgreSQL as the vector store — no separate infra',
                        'Streaming chat interface with context-aware follow-ups',
                        'End-to-end delivery solo: backend, vector search, LLM integration, frontend, and deploy',
                    ]}
                    primaryCtaLabel="Need a document AI product?"
                    primaryCtaHref="/#contact"
                    proofLinks={[
                        { label: 'View the AI development service page', href: '/services/ai-development' },
                        { label: 'View the FastAPI service page', href: '/services/fastapi-development' },
                    ]}
                />
            )}
            <Footer />
            <Script id="schema-softwareapp-qpdf" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        </div>
    );
}
