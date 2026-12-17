import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'Desktop and Onsite Motor Assessing, Australia-wide | Crashify',
    description:
        'Desktop assessments, onsite inspections, total loss, third party fair and reasonable, rectification and post-repair inspections. Australia-wide.',
    alternates: { canonical: '/pages/services' },
    openGraph: {
        title: 'Desktop and Onsite Motor Assessing, Australia-wide | Crashify',
        description:
            'Desktop assessments, onsite inspections, total loss, third party fair and reasonable, rectification and post-repair inspections. Australia-wide.',
        url: '/pages/services',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Crashify logo',
            },
        ],
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
