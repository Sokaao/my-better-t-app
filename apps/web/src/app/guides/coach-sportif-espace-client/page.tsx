import type { Metadata } from "next";
import NichePage from "@/components/site2026/niche/NichePage";
import { COACH } from "./content";

export const metadata: Metadata = {
	title: { absolute: COACH.title },
	description: COACH.description,
	alternates: { canonical: "/guides/coach-sportif-espace-client" },
	openGraph: {
		type: "website",
		siteName: "Synapsis",
		locale: "fr_FR",
		title: COACH.title,
		description: COACH.description,
		url: "/guides/coach-sportif-espace-client",
		images: ["/opengraph-image"],
	},
	twitter: { card: "summary_large_image", title: COACH.title, description: COACH.description },
};

export default function CoachSportifPage() {
	return <NichePage content={COACH} />;
}
