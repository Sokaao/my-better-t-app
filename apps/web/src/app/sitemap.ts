import type { MetadataRoute } from "next";
import { getAllGuides } from "@/lib/guides";
import { getActiveCategories } from "@/lib/guides-list";

const siteUrl = "https://www.mysynapsis.fr";

// Pages du nouveau site (refonte 2026). Les anciennes pages (/offres, /methode, /deroulement) redirigent vers l'accueil.
export default function sitemap(): MetadataRoute.Sitemap {
	const routes = ["", "/diagnostic", "/rendez-vous", "/zone-intervention", "/automatisation-pme-nimes", "/automatisation-pme-montpellier", "/automatisation-pme-avignon", "/automatisation-pme-marseille", "/automatisation-pme-aix-en-provence", "/automatisation-pme-beziers", "/guides/organismes-de-formation", "/guides/coach-sportif-espace-client", "/guides", "/mentions-legales", "/politique-confidentialite"];

	const priorities: Record<string, number> = {
		"": 1,
		"/diagnostic": 0.9,
		"/rendez-vous": 0.9,
		"/guides/organismes-de-formation": 0.7,
		"/guides/coach-sportif-espace-client": 0.7,
		"/zone-intervention": 0.6,
		"/automatisation-pme-nimes": 0.8,
		"/automatisation-pme-montpellier": 0.8,
		"/automatisation-pme-avignon": 0.8,
		"/automatisation-pme-marseille": 0.8,
		"/automatisation-pme-aix-en-provence": 0.8,
		"/automatisation-pme-beziers": 0.8,
	};

	const pages: MetadataRoute.Sitemap = routes.map((route) => ({
		url: `${siteUrl}${route}`,
		changeFrequency: route === "" ? "weekly" : "monthly",
		priority: priorities[route] ?? 0.3,
	}));

	// Un guide par fichier JSON de content/guides.
	const guides: MetadataRoute.Sitemap = getAllGuides().map((g) => ({
		url: `${siteUrl}/guides/${g.slug}`,
		lastModified: new Date(`${g.updated}T00:00:00Z`),
		changeFrequency: "monthly",
		priority: 0.6,
	}));

	// Une page par catégorie qui a au moins un article (une catégorie vide n'est pas publiée).
	const categories: MetadataRoute.Sitemap = getActiveCategories().map((c) => ({
		url: `${siteUrl}/guides/${c.slug}`,
		changeFrequency: "monthly",
		priority: 0.5,
	}));

	return [...pages, ...categories, ...guides];
}
