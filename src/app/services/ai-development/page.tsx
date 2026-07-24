import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ServiceSeo from '@/components/seo/ServiceSeo';

export const metadata: Metadata = {
    title: 'Hire an AI Developer for Production LLM Features | Muhammed Waqar Ahmed',
    description:
        'Hire an AI developer who ships LLM features into production. RAG systems, OpenAI/Claude integrations, document AI, and chatbots — end-to-end from prompt to deploy.',
    alternates: {
        canonical: '/services/ai-development',
    },
};

export default function AiDevelopmentPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-900">
            <Header />
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">AI Development Service</p>
                <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Hire an AI Developer Who Ships LLM Features to Production
                </h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl">
                    I&apos;m Muhammed Waqar Ahmed — a full-stack AI developer building production LLM features for US startups. Not demos on Streamlit. Not YouTube-tutorial chatbots. Real RAG systems, document AI, and OpenAI integrations that live inside your product, handle cost and latency, and don&apos;t hallucinate their way into a support ticket.
                </p>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">What I actually build</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        Every AI product below is live in production. If you&apos;re trying to figure out what an &quot;AI feature&quot; actually looks like end-to-end, this is the honest picture:
                    </p>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">RAG systems &amp; document AI</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                QPDF — a PDF question-answering product with a FastAPI ingestion pipeline, OpenAI embeddings stored in PostgreSQL for vector search, and a streaming Next.js chat UI. Grounded answers, no hallucination on questions the document doesn&apos;t cover, sub-second retrieval.
                            </p>
                            <Link href="/projects/qpdf" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-semibold">Read the QPDF case study →</Link>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">AI-powered SaaS features</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                AI Kit Tools — 10+ OpenAI-powered career utilities (cover letter writer, ATS resume checker, interview prep) shipped as a free browser SaaS. ResumeCraft — a resume analysis product with guest mode, user history, and exportable outputs. All built solo, all in production.
                            </p>
                            <Link href="/projects/aikittools" className="mt-3 inline-block text-blue-600 hover:underline text-sm font-semibold">Read the AI Kit Tools case study →</Link>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Chatbots &amp; agents</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                Streaming chat interfaces with grounded context, memory, tool use, and structured outputs. Whether you need a customer-facing support agent, an internal knowledge chatbot, or a tool-using agent that actually does something, this is my main lane.
                            </p>
                        </article>
                        <article className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Content &amp; workflow automation</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">
                                LLM-powered pipelines for content classification, extraction, summarization, and structured data generation. Everything you used to hand off to a human reviewer, prompted and batched with cost controls.
                            </p>
                        </article>
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My AI stack</h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                        I match the tool to the job. Here&apos;s what&apos;s in the toolbox and when I reach for each:
                    </p>
                    <ul className="mt-4 space-y-3 text-gray-600 dark:text-gray-300">
                        <li><strong className="text-gray-900 dark:text-white">Models:</strong> OpenAI (GPT-5, GPT-4o) as the default. Claude Opus/Sonnet when reasoning or long context matters. Open-weight models via Ollama or a hosted inference API when data can&apos;t leave the environment.</li>
                        <li><strong className="text-gray-900 dark:text-white">RAG:</strong> OpenAI embeddings + PostgreSQL with pgvector, or Pinecone/Qdrant when scale calls for it. Chunking, retrieval scoring, and re-ranking tuned to the document type — not one-size-fits-all defaults.</li>
                        <li><strong className="text-gray-900 dark:text-white">Framework:</strong> FastAPI for the AI backend (Python plays well with everything AI). Next.js for the UI, streaming responses over Server-Sent Events. LangChain only where it earns its weight — mostly I write the orchestration directly.</li>
                        <li><strong className="text-gray-900 dark:text-white">Prompt engineering:</strong> Structured outputs via JSON schema or tool calls, few-shot examples curated from real user data, evaluation harnesses so you know when a prompt change makes things worse.</li>
                        <li><strong className="text-gray-900 dark:text-white">Cost &amp; latency:</strong> Response caching, prompt caching where the provider supports it, smaller models for cheap paths, streaming so users see output while it&apos;s still generating.</li>
                        <li><strong className="text-gray-900 dark:text-white">Guardrails:</strong> Input validation, output moderation, PII redaction, retry logic on API failures, budget alerts before the OpenAI bill surprises anyone.</li>
                    </ul>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">How I approach AI projects</h2>
                    <ol className="mt-4 space-y-4 text-gray-600 dark:text-gray-300">
                        <li>
                            <strong className="text-gray-900 dark:text-white">Frame the outcome first.</strong> Before touching a model, we define what &quot;done&quot; looks like: what does the user ask, what do they get back, and how do we know it&apos;s good? An AI feature without an eval set is a wish, not a product.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Prototype the ugly path.</strong> First working version in a few days — often just a script that returns the right answer on 3 real examples. If the model can&apos;t do the job at all, we find out cheap.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Wire it into the product.</strong> Retrieval, streaming, error handling, cost caps, logging. This is where most tutorials stop and where real work starts.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Measure and iterate.</strong> A small eval set (10–50 real examples) that runs on every prompt change. Latency, cost, and accuracy dashboards. When we ship a prompt change, we know if it regressed something.
                        </li>
                        <li>
                            <strong className="text-gray-900 dark:text-white">Hand off cleanly.</strong> Docs on how to change prompts, how the retrieval works, and how to monitor costs. Your team can iterate without me.
                        </li>
                    </ol>
                </section>

                <section className="mt-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Pricing</h2>
                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI feature integration</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$3,500</strong> · 3–5 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">RAG / document AI</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300">From <strong>$5,000</strong> · 4–8 weeks</p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Ongoing / retainer</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300"><strong>$120/hr</strong> or weekly retainer</p>
                        </div>
                    </div>
                </section>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/#contact" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
                        Discuss an AI project
                    </Link>
                    <Link href="/services" className="rounded-lg border border-gray-300 dark:border-gray-700 px-5 py-3 font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Back to all services
                    </Link>
                </div>

                <ServiceSeo
                    slug="ai-development"
                    serviceName="AI Chatbot and Automation Development"
                    serviceDescription="OpenAI-powered chatbots, RAG pipelines, document AI, and LLM features shipped into production for US startups and businesses."
                    serviceType="AI Development"
                    breadcrumbLabel="AI Development"
                    faqs={[
                        {
                            question: 'What is RAG and do I need it?',
                            answer: 'RAG (Retrieval-Augmented Generation) means fetching the relevant snippets of your data at query time and feeding them to the LLM as context, so answers are grounded in facts rather than hallucinated. You need it any time the model should answer from your specific documents, product knowledge base, or customer data — not from what it learned at training time. If a user could get burned by a hallucinated answer, you need RAG.',
                        },
                        {
                            question: 'OpenAI, Claude, or an open-weight model — which should I use?',
                            answer: 'OpenAI (GPT-5, GPT-4o) is the fastest default — great tooling, good structured outputs, best-in-class function calling. Claude (Opus, Sonnet) wins when reasoning depth, long context, or careful instruction-following matter — many teams pick it for support chatbots because it hallucinates less on edge cases. Open-weight models (Llama, Mistral via Ollama or a hosted inference API) make sense when data can\'t leave your environment or when volume makes token costs prohibitive. I benchmark on your actual data before locking in.',
                        },
                        {
                            question: 'How do you keep AI costs predictable?',
                            answer: 'Four levers: (1) route cheap paths to smaller models, (2) cache responses that are likely to repeat, (3) use prompt caching where the provider supports it (Anthropic and OpenAI both do), and (4) set hard budget alerts before the bill surprises anyone. On QPDF for example, aggressive chunk selection and caching keeps typical Q&A under $0.01 per query.',
                        },
                        {
                            question: 'How do you handle hallucinations?',
                            answer: 'Three defenses. First, grounding — retrieve the actual source and pass it as context, then prompt the model to answer strictly from that context and say "I don\'t know" otherwise. Second, structured outputs — force the model to return JSON with a schema so downstream code can validate before displaying. Third, an eval set — 20–50 real questions with known good answers that we run on every prompt change so regressions get caught before deploy.',
                        },
                        {
                            question: 'Do you build agents or tool-using AI?',
                            answer: 'Yes. Tool-use agents (via OpenAI function calling or Claude tool use) that can search a database, call an API, or execute a workflow step. Multi-step agents work well when the steps are constrained and observable — I steer clear of "give the AI arbitrary powers" architectures because they\'re hard to debug and expensive to run. I\'ll tell you honestly whether an agent is the right tool for your problem or if a simpler pipeline works better.',
                        },
                        {
                            question: 'Can you integrate AI into my existing product?',
                            answer: 'Yes, and this is often faster than a new build. I can add AI features into existing Next.js, React, Django, Rails, or Node.js apps. Common integrations: an AI copilot inside a dashboard, a support chatbot on a marketing site, document upload and analysis in a SaaS product, or an internal tool for your ops team.',
                        },
                        {
                            question: 'What about data privacy and compliance?',
                            answer: 'For sensitive data (healthcare, legal, financial), I use OpenAI\'s enterprise data policy (no training on your data), or Anthropic Claude (same guarantee), or a self-hosted open-weight model when data absolutely can\'t leave your environment. I handle PII redaction before sending prompts, log responses without user identifiers, and set up the auth/access patterns that HIPAA-adjacent work needs. I\'m not a compliance officer — I\'ll flag when you need one — but I know how to build the technical layer correctly.',
                        },
                        {
                            question: 'How do I know your AI feature will actually be good?',
                            answer: 'Because we agree on the definition of "good" before I write code. In week one I put together a small eval set of 10–50 real examples with expected outputs, and every prompt or model change gets scored against it. You see the numbers move — accuracy, latency, cost — with every iteration. "It seems to work" isn\'t a shipping standard.',
                        },
                        {
                            question: 'How do we start an AI project?',
                            answer: 'Share the use case through the contact form — even a rough description works. I\'ll reply within 24 hours to book a free scoping call (~30 min), and within another 24 hours you\'ll have a written plan, a rough cost estimate, and a realistic timeline. Most AI projects can start within a week of the first email.',
                        },
                    ]}
                />
            </main>
            <Footer />
        </div>
    );
}
