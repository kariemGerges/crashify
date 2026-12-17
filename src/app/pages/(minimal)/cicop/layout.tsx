import type { Metadata } from 'next';

// Staff page: kept out of search results. No visual change.
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
