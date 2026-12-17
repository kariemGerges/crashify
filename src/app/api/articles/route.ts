// Create and Fetch Articles API Route

import { NextResponse } from 'next/server';
import dbConnect from '@/server/config/mongoDb';
import Article from '@/server/models/Article';
import {
    fileArticleSummaries,
    teaserForDatabaseArticle,
    withoutEmDashes,
} from '@/server/content/articles';

// --- CREATE a new article ---
// Article upload through this address is turned off.
// New articles are added as files in content/articles.
export async function POST() {
    return NextResponse.json(
        { message: 'Article upload is turned off' },
        { status: 405 }
    );
}
export const revalidate = 3600;

// --- FETCH all articles ---
// The list holds the articles in the database plus the articles kept as files.
export async function GET() {
    const fromFiles = fileArticleSummaries();
    let fromDatabase: {
        slug: string;
        publicationDate: string | Date;
        summary?: string;
    }[] = [];
    let databaseFailed = false;

    try {
        await dbConnect();

        // .select(): Only fetches the fields we need for a list view (improves performance)
        fromDatabase = (await Article.find({})
            .select('title slug publicationDate author summary')
            .lean()
            .limit(50)) as unknown as typeof fromDatabase;
    } catch (error) {
        console.error(error);
        databaseFailed = true;
    }

    // Database articles: no em dashes, and a card line where there is no summary.
    fromDatabase = fromDatabase.map((article) => {
        const plain = withoutEmDashes(JSON.parse(JSON.stringify(article)));
        return {
            ...plain,
            slug: article.slug,
            summary: plain.summary ?? teaserForDatabaseArticle(article.slug),
        };
    });

    // A database article wins when a file has the same slug.
    const databaseSlugs = new Set(fromDatabase.map((a) => a.slug));
    const articles = [
        ...fromDatabase,
        ...fromFiles.filter((a) => !databaseSlugs.has(a.slug)),
    ].sort(
        (a, b) =>
            new Date(b.publicationDate).getTime() -
            new Date(a.publicationDate).getTime()
    );

    if (databaseFailed && articles.length === 0) {
        return NextResponse.json(
            { message: 'An error occurred while fetching articles' },
            { status: 500 }
        );
    }

    return NextResponse.json(articles, {
        status: 200,
        headers: {
            'Cache-Control':
                'public, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
