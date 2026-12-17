import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoMarketingPage } from "@/components/seo/SeoMarketingPage";
import { SEO_PAGES, absoluteUrl, seoPageBySlug, siteUrl } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

/** Only the SEO topic slugs — unknown paths 404 instead of soft-rendering. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = seoPageBySlug(slug);
  if (!page) return {};

  const url = absoluteUrl(`/${page.slug}`);
  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      type: "article",
      url,
      siteName: "Keyboard Adventure",
      title: page.title,
      description: page.description,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function SeoTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const page = seoPageBySlug(slug);
  if (!page) notFound();

  // Touch siteUrl so builds keep the same origin helper path warm for OG.
  void siteUrl();

  return <SeoMarketingPage page={page} />;
}
