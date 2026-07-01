import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPost, buildBlogJsonLd } from "@/components/BlogPost";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { BLOG_CONTENT } from "@/lib/blog-content";
import blogOg from "@/assets/blog-og-cover.jpg";

const OG_URL = `https://renameseofiles.in${blogOg}`;

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const meta = BLOG_POSTS.find((p) => p.slug === params.slug);
    const content = BLOG_CONTENT[params.slug];
    if (!meta || !content) throw notFound();
    return { meta };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return { meta: [] };
    const { meta } = loaderData;
    const url = `https://renameseofiles.in/blog/${params.slug}`;
    const content = BLOG_CONTENT[params.slug];
    return {
      meta: [
        { title: `${meta.title} | Rename SEO Files` },
        { name: "description", content: meta.description },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: OG_URL },
        { property: "article:published_time", content: meta.datePublished },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        { name: "twitter:image", content: OG_URL },
        { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            buildBlogJsonLd({
              title: meta.title,
              description: meta.description,
              url,
              datePublished: meta.datePublished,
              breadcrumbName: meta.title,
              faqs: content?.faqs,
            }),
          ),
        },
      ],
    };
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Post not found</h1>
      <p className="mt-4 text-muted-foreground">
        The post you’re looking for doesn’t exist. <a href="/blog" className="text-accent underline">Browse all posts</a>.
      </p>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Couldn’t load this post</h1>
      <p className="mt-4 text-muted-foreground">{error.message}</p>
    </div>
  ),
});

function BlogPostPage() {
  const { meta } = Route.useLoaderData();
  const content = BLOG_CONTENT[meta.slug];
  const url = `https://renameseofiles.in/blog/${meta.slug}`;
  return (
    <BlogPost
      title={meta.title}
      description={meta.description}
      url={url}
      datePublished={meta.datePublished}
      readingMinutes={meta.readingMinutes}
    >
      {content.body}
    </BlogPost>
  );
}
