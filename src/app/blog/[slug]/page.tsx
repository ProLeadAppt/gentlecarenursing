import "../../premium-editorial.css";
import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { INTEGRATIONS } from "@/config/integrations";
import { getArticleSchema } from "@/lib/schema";
import { BlogPostLayout } from "@/components/sections/BlogPostLayout";
import { getAllBlogPosts, getBlogDateModified, getBlogPostBySlug } from "@/content/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

const META_TITLES: Record<string, string> = {
  "understanding-ndis-in-home-nursing": "NDIS In-Home Nursing Guide",
  "choosing-the-right-home-care-provider": "Choosing Home Care in Sydney",
  "what-families-should-know-about-aged-care": "Aged Care at Home Guide",
  "supporting-a-loved-one-after-hospital": "Hospital Discharge Guide",
  "tips-for-family-carers-avoiding-burnout": "Signs of Carer Burnout",
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const dateModified = getBlogDateModified(post);

  return createMetadata({
    title: META_TITLES[slug] ?? post.title,
    description: post.excerpt,
    canonical: `${INTEGRATIONS.siteUrl}/blog/${slug}`,
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: dateModified,
      images: [{ url: `${INTEGRATIONS.siteUrl}/blog/${slug}/opengraph-image`, width: 1200, height: 630, alt: post.title }],
    },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://gentlecarenursing.com.au";

  const articleSchema = getArticleSchema({
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    updatedAt: getBlogDateModified(post),
    author: post.author,
    featuredImageSrc: post.featuredImageSrc,
    url: `${siteUrl}/blog/${post.slug}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="premium-article">
        <BlogPostLayout post={post} />
      </div>
    </>
  );
}

// Only the explicitly generated content URLs are valid in this route family.
export const dynamicParams = false;
