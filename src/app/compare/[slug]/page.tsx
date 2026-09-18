import { notFound } from "next/navigation";
import { getComparisonBySlug, getAllComparisonSlugs } from "@/data/comparisons";
import { ComparisonArticle } from "@/components/ComparisonArticle";
import { comparisonPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllComparisonSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) return {};
  return comparisonPageMetadata(slug, comparison.seoTitle, comparison.metaDescription);
}

export default async function ComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const comparison = getComparisonBySlug(slug);
  if (!comparison) notFound();
  return <ComparisonArticle page={comparison} />;
}
