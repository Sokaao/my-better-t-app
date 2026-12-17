import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { getAllGuides, getGuide } from "@/lib/guides";

export const dynamicParams = false;

export function generateStaticParams() {
	return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) return {};
	const url = `/guides/${guide.slug}`;
	return {
		title: { absolute: guide.title },
		description: guide.description,
		alternates: { canonical: url },
		openGraph: {
			type: "article",
			siteName: "Synapsis",
			locale: "fr_FR",
			// image : opengraph-image.tsx de ce dossier (une image par guide)
			title: guide.title,
			description: guide.description,
			url,
			publishedTime: guide.published,
			modifiedTime: guide.updated,
			authors: [guide.author],
		},
		// card répété : l'objet twitter d'une page remplace celui du layout en entier
		twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
	};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) notFound();
	return <ArticleGuide guide={guide} path={`/guides/${guide.slug}`} trail={[{ name: "Guides", path: "/guides" }]} />;
}
