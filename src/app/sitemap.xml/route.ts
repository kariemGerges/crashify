// app/sitemap.xml/route.ts

import dbConnect from '@/server/config/mongoDb';
import Article from '@/server/models/Article';
import {
    fileArticleSummaries,
    olderDatabaseArticles,
} from '@/server/content/articles';

const BASE_URL = 'https://www.crashify.com.au';

// Static core pages
const staticPages = [
    { path: '/', priority: 1.0, lastmod: '2026-12-12' },
    { path: '/pages/services', priority: 0.8, lastmod: '2026-12-12' },
    { path: '/pages/about', priority: 0.7, lastmod: '2026-12-12' },
    { path: '/pages/blog', priority: 0.7, lastmod: '2026-12-12' },
    { path: '/pages/contact', priority: 0.6, lastmod: '2026-12-12' },
    { path: '/pages/privacy', priority: 0.4, lastmod: '2026-12-12' },
    { path: '/pages/terms', priority: 0.4, lastmod: '2026-12-12' },
    { path: '/pages/cookies', priority: 0.4, lastmod: '2026-12-12' },
];

// Every article on the blog: the database articles plus the articles kept as files.
async function fetchPosts() {
    const dates = new Map<string, string>();
    for (const article of olderDatabaseArticles) {
        dates.set(article.slug, article.publicationDate);
    }
    for (const article of fileArticleSummaries()) {
        dates.set(article.slug, String(article.publicationDate).slice(0, 10));
    }
    try {
        await dbConnect();
        const stored = await Article.find({})
            .select('slug publicationDate')
            .lean()
            .limit(200);
        for (const article of stored) {
            dates.set(
                article.slug,
                new Date(article.publicationDate).toISOString().slice(0, 10)
            );
        }
    } catch {
        // If the database cannot be read, the sitemap still lists the file articles
        // and the older articles named above.
    }
    return [...dates].map(([slug, lastmod]) => ({
        slug: encodeURIComponent(slug),
        lastmod,
    }));
}

function buildUrl({
    path,
    lastmod,
    priority,
}: {
    path: string;
    lastmod?: string;
    priority?: number;
}) {
    return `<url>
    <loc>${BASE_URL}${path}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>weekly</changefreq>
    <priority>${(priority ?? 0.7).toFixed(2)}</priority>
  </url>`;
}

export async function GET() {
    const posts = await fetchPosts();
    const postUrls = posts
        .map((p) =>
            buildUrl({
                path: `/pages/blog/${p.slug}`,
                lastmod: p.lastmod,
                priority: 0.6,
            })
        )
        .join('\n');

    const staticUrls = staticPages.map((p) => buildUrl(p)).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${staticUrls}
    ${postUrls}
  </urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            // cache for 1 day, allow stale while revalidate for one week
            'Cache-Control':
                'public, s-maxage=86400, stale-while-revalidate=604800',
        },
    });
}
