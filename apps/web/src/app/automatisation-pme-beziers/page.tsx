import type { Metadata } from "next";
import ArticleGuide from "@/components/site2026/guides/ArticleGuide";
import { BEZIERS } from "./content";

const path = "/automatisation-pme-beziers";

export const metadata: Metadata = {
	title: { absolute: BEZIERS.title },
	description: BEZIERS.description,
	alternates: { canonical: path },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: BEZIERS.title,
		description: BEZIERS.description,
		url: path,
		images: BEZIERS.hero ? [{ url: BEZIERS.hero.src, width: BEZIERS.hero.width, height: BEZIERS.hero.height, alt: BEZIERS.hero.alt }] : undefined,
	},
	twitter: { card: "summary_large_image", title: BEZIERS.title, description: BEZIERS.description },
};

export default function AutomatisationPmeBeziersPage() {
	return (
		<ArticleGuide
			guide={BEZIERS}
			path={path}
			trail={[{ name: "Zone d'intervention", path: "/zone-intervention" }]}
			schema="page"
			afficherTempsLecture={false}
			libelleSommaire="Dans cette page"
		/>
	);
}
