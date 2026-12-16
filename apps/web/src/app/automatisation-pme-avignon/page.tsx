import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { AVIGNON } from "./content";

const path = "/automatisation-pme-avignon";

export const metadata: Metadata = {
	title: { absolute: AVIGNON.title },
	description: AVIGNON.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: AVIGNON.title,
		description: AVIGNON.description,
		url: path,
		images: AVIGNON.hero ? [{ url: AVIGNON.hero.src, width: AVIGNON.hero.width, height: AVIGNON.hero.height, alt: AVIGNON.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: AVIGNON.title, description: AVIGNON.description },
};

export default function AutomatisationPmeAvignonPage() {
	return (
		<ArticleGuide
			guide={AVIGNON}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
