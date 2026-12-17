// Articles kept as files in content/articles.
// They are shown on the site together with the articles stored in the database,
// so a new article goes live when its file is merged.

import adasCalibration from '../../../content/articles/adas-calibration-in-modern-collision-repair.json';
import physicsDoesntLie from '../../../content/articles/physics-doesnt-lie.json';
import evRepairPremium from '../../../content/articles/the-ev-repair-premium.json';
import otherSideOfTheStory from '../../../content/articles/the-other-side-of-the-story.json';
import silentRiskInClaims from '../../../content/articles/the-silent-risk-in-claims.json';
import silentSabotage from '../../../content/articles/the-silent-sabotage.json';
import workforceSqueeze from '../../../content/articles/the-workforce-squeeze.json';
import virtualVersusLocal from '../../../content/articles/virtual-versus-local.json';

type FileArticle = {
    title: string;
    slug: string;
    publicationDate: string;
    author: { name: string; followers?: number };
    summary?: string;
    teaser?: string;
    [key: string]: unknown;
};

const files = [
    adasCalibration,
    physicsDoesntLie,
    evRepairPremium,
    otherSideOfTheStory,
    silentRiskInClaims,
    silentSabotage,
    workforceSqueeze,
    virtualVersusLocal,
] as unknown as FileArticle[];

// Each file article gets the fields a database article has.
export const fileArticles = files.map((article) => ({
    ...article,
    _id: `file-${article.slug}`,
    createdAt: article.publicationDate,
    updatedAt: article.publicationDate,
}));

export function findFileArticle(slug: string) {
    return fileArticles.find((article) => article.slug === slug) ?? null;
}

// The short details the blog list and the sitemap need.
// The card line is the article's teaser if it has one, otherwise its summary.
export function fileArticleSummaries() {
    return fileArticles.map((article) => ({
        _id: article._id,
        title: article.title,
        slug: article.slug,
        publicationDate: article.publicationDate,
        author: article.author,
        summary: article.teaser ?? article.summary,
    }));
}

// Card lines for the older articles stored in the database, which have no summary.
const databaseArticleTeasers: Record<string, string> = {
    'Beyond FNOL: How Crashify Transforms Claims into Settlements':
        'Insurers focus on the first notice of loss, but customers want a settlement. How faster damage assessment closes that gap.',
    'A Dynamic Duo in Motor Insurance Damage Assessment':
        "AI can give a quick preliminary estimate, but assessing vehicle damage still needs an assessor's judgement. Why the two work best together.",
    'The Near-Future Integration of Image Recognition and Automated Quote Generation':
        'How image recognition combined with automated quote generation could speed up claims and free assessors for complex cases.',
    'The Rush for AI in Auto Damage Assessment':
        'Why insurers and AI developers need solid data, training and industry expertise before deploying AI for vehicle damage assessment.',
};

export function teaserForDatabaseArticle(slug: string) {
    return databaseArticleTeasers[slug];
}

// Search titles must stay within 70 characters. The heading on the page keeps the full title.
const shortSearchTitles: Record<string, string> = {
    'The Near-Future Integration of Image Recognition and Automated Quote Generation':
        'Image Recognition and Automated Quote Generation | Crashify',
};

export function searchTitleForArticle(title: string) {
    const withName = `${title} | Crashify`;
    if (withName.length <= 70) return withName;
    if (shortSearchTitles[title]) return shortSearchTitles[title];
    if (title.length <= 70) return title;
    const beforeColon = title.split(':')[0].trim();
    return `${beforeColon} | Crashify`;
}

// Site style uses no em dashes. Database articles are shown with each em dash
// replaced by a comma. The stored article is not changed.
export function withoutEmDashes<T>(value: T): T {
    if (typeof value === 'string') {
        return value.replace(/\s*—\s*/g, ', ') as T;
    }
    if (Array.isArray(value)) {
        return value.map((item) => withoutEmDashes(item)) as T;
    }
    if (value && typeof value === 'object' && value.constructor === Object) {
        return Object.fromEntries(
            Object.entries(value).map(([key, item]) => [
                key,
                withoutEmDashes(item),
            ])
        ) as T;
    }
    return value;
}

// The older articles stored in the database, with their publication dates.
// The sitemap lists them even when the database cannot be read.
export const olderDatabaseArticles = [
    {
        slug: 'Beyond FNOL: How Crashify Transforms Claims into Settlements',
        publicationDate: '2025-05-29',
    },
    {
        slug: 'A Dynamic Duo in Motor Insurance Damage Assessment',
        publicationDate: '2025-04-30',
    },
    {
        slug: 'The Near-Future Integration of Image Recognition and Automated Quote Generation',
        publicationDate: '2025-03-31',
    },
    {
        slug: 'The Rush for AI in Auto Damage Assessment',
        publicationDate: '2024-11-28',
    },
];
