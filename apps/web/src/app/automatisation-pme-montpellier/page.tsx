import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { MONTPELLIER } from "./content";

const path = "/automatisation-pme-montpellier";

export const metadata: Metadata = {
	title: { absolute: MONTPELLIER.title },
	description: MONTPELLIER.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: MONTPELLIER.title,
		description: MONTPELLIER.description,
		url: path,
		images: MONTPELLIER.hero ? [{ url: MONTPELLIER.hero.src, width: MONTPELLIER.hero.width, height: MONTPELLIER.hero.height, alt: MONTPELLIER.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: MONTPELLIER.title, description: MONTPELLIER.description },
};

export default function AutomatisationPmeMontpellierPage() {
	return (
		<ArticleGuide
			guide={MONTPELLIER}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
