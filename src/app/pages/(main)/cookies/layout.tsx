import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'Cookie Policy | Crashify',
    description:
        'The cookies used on www.crashify.com.au. Crashify sets no advertising, analytics or tracking cookies. The only cookies are for security and staff sign-in.',
    alternates: { canonical: '/pages/cookies' },
    openGraph: {
        title: 'Cookie Policy | Crashify',
        description:
            'The cookies used on www.crashify.com.au. Crashify sets no advertising, analytics or tracking cookies. The only cookies are for security and staff sign-in.',
        url: '/pages/cookies',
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
