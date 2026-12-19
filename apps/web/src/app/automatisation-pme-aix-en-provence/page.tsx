import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { AIX } from "./content";

const path = "/automatisation-pme-aix-en-provence";

export const metadata: Metadata = {
	title: { absolute: AIX.title },
	description: AIX.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: AIX.title,
		description: AIX.description,
		url: path,
		images: AIX.hero ? [{ url: AIX.hero.src, width: AIX.hero.width, height: AIX.hero.height, alt: AIX.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: AIX.title, description: AIX.description },
};

export default function AutomatisationPmeAixEnProvencePage() {
	return (
		<ArticleGuide
			guide={AIX}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
