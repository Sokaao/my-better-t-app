import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { NIMES } from "./content";

const path = "/automatisation-pme-nimes";

export const metadata: Metadata = {
	title: { absolute: NIMES.title },
	description: NIMES.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: NIMES.title,
		description: NIMES.description,
		url: path,
		images: NIMES.hero ? [{ url: NIMES.hero.src, width: NIMES.hero.width, height: NIMES.hero.height, alt: NIMES.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: NIMES.title, description: NIMES.description },
};

export default function AutomatisationPmeNimesPage() {
	return (
		<ArticleGuide
			guide={NIMES}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
