import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { MARSEILLE } from "./content";

const path = "/automatisation-pme-marseille";

export const metadata: Metadata = {
	title: { absolute: MARSEILLE.title },
	description: MARSEILLE.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: MARSEILLE.title,
		description: MARSEILLE.description,
		url: path,
		images: MARSEILLE.hero ? [{ url: MARSEILLE.hero.src, width: MARSEILLE.hero.width, height: MARSEILLE.hero.height, alt: MARSEILLE.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: MARSEILLE.title, description: MARSEILLE.description },
};

export default function AutomatisationPmeMarseillePage() {
	return (
		<ArticleGuide
			guide={MARSEILLE}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
