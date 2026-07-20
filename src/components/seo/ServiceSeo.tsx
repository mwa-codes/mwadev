import Script from 'next/script';

export type Faq = { question: string; answer: string };

type ServiceSeoProps = {
    /** Service page slug, e.g. "nextjs-development" */
    slug: string;
    /** Human-readable service name for schema, e.g. "Next.js Full-Stack Development" */
    serviceName: string;
    /** Short service description for schema */
    serviceDescription: string;
    /** Service type keyword, e.g. "Web Development" */
    serviceType: string;
    /** Breadcrumb label shown as the leaf, e.g. "Next.js Development" */
    breadcrumbLabel: string;
    /** FAQs rendered both as visible content and FAQPage schema */
    faqs: Faq[];
};

const SITE_URL = 'https://mwadev.me';

/**
 * Renders Service + FAQPage + BreadcrumbList JSON-LD and a visible FAQ block.
 * FAQ schema is the strongest lever for AI answer engines (Google AI Overviews,
 * ChatGPT, Perplexity) and for FAQ rich results in classic search.
 */
export default function ServiceSeo({
    slug,
    serviceName,
    serviceDescription,
    serviceType,
    breadcrumbLabel,
    faqs,
}: ServiceSeoProps) {
    const pageUrl = `${SITE_URL}/services/${slug}`;

    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceName,
        description: serviceDescription,
        serviceType,
        url: pageUrl,
        provider: {
            '@type': 'Person',
            name: 'Muhammed Waqar Ahmed',
            url: SITE_URL,
        },
        areaServed: [
            { '@type': 'Country', name: 'United States' },
            'Worldwide',
        ],
        availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${SITE_URL}/#contact`,
            availableLanguage: ['English'],
        },
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
            },
        })),
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
            { '@type': 'ListItem', position: 3, name: breadcrumbLabel, item: pageUrl },
        ],
    };

    const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

    return (
        <>
            <Script id={`service-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(serviceSchema) }} />
            <Script id={`faq-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(faqSchema) }} />
            <Script id={`breadcrumb-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(breadcrumbSchema) }} />

            <section className="mt-16" aria-labelledby="faq-heading">
                <h2 id="faq-heading" className="text-3xl font-bold text-gray-900 dark:text-white">
                    Frequently asked questions
                </h2>
                <div className="mt-6 divide-y divide-gray-200 dark:divide-gray-800 rounded-2xl border border-gray-200 dark:border-gray-800">
                    {faqs.map((f) => (
                        <details key={f.question} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-gray-900 dark:text-white">
                                {f.question}
                                <span className="text-blue-600 transition-transform group-open:rotate-45 dark:text-blue-400" aria-hidden="true">
                                    +
                                </span>
                            </summary>
                            <p className="mt-3 text-gray-600 dark:text-gray-300">{f.answer}</p>
                        </details>
                    ))}
                </div>
            </section>
        </>
    );
}
