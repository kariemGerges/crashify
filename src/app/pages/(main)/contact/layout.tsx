import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'Contact Crashify | Book a Motor Vehicle Assessment',
    description:
        'Contact Crashify to book a motor vehicle assessment. Call 1300 655 106 or email info@crashify.com.au. We reply to enquiries within one business day.',
    alternates: { canonical: '/pages/contact' },
    openGraph: {
        title: 'Contact Crashify | Book a Motor Vehicle Assessment',
        description:
            'Contact Crashify to book a motor vehicle assessment. Call 1300 655 106 or email info@crashify.com.au. We reply to enquiries within one business day.',
        url: '/pages/contact',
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
