// Fetch a Single Article by Slug API Route

import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/server/config/mongoDb';
import Article from '@/server/models/Article';
import { findFileArticle, withoutEmDashes } from '@/server/content/articles';

// --- FETCH a single article by its slug ---
export async function GET(
    request: NextRequest,
    context: { params: Promise<{ slug: string }> }
) {
    // Get the slug from the URL parameters
    const { slug } = await context.params;
    if (!slug) {
        return NextResponse.json(
            { message: 'Slug is required' },
            { status: 400 }
        );
    }

    // Articles kept as files are used when the database has no article
    // with this slug, or cannot be reached.
    const fileArticle = findFileArticle(slug);

    try {
        await dbConnect();

        // Find the single article in the database
        // This time, we do NOT use .select() because we want all the content
        const article = await Article.findOne({ slug: slug });
        if (article) {
            // Shown without em dashes. The stored article is not changed.
            const plain = withoutEmDashes(JSON.parse(JSON.stringify(article)));
            return NextResponse.json(
                { ...plain, slug: article.slug },
                { status: 200 }
            );
        }
    } catch (error) {
        console.error(error);
        if (!fileArticle) {
            return NextResponse.json(
                { message: 'An error occurred while fetching the article' },
                { status: 500 }
            );
        }
    }

    if (fileArticle) {
        return NextResponse.json(fileArticle, { status: 200 });
    }

    // If no article is found, return a 404
    return NextResponse.json(
        { message: 'Article not found' },
        { status: 404 }
    );
}
