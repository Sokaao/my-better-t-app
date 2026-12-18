import { CATEGORIES, getAllGuides, type Category, type CategorySlug, type Photo } from "@/lib/guides";
import { COACH } from "@/app/guides/coach-sportif-espace-client/content";
import { FORMATION } from "@/app/guides/organismes-de-formation/content";
import type { NicheContent } from "@/components/site2026/niche/types";

// Pages métier statiques qui figurent dans la liste : celles dont le content.ts déclare un « listing ».
const PAGES_METIER: readonly NicheContent[] = [FORMATION, COACH];

// Espace insécable avant « : », « ; », « ? » et « ! » : un titre ne commence jamais une ligne par ce signe. Affichage seulement, les JSON restent intacts.
const nbsp = (t: string) => t.replace(/\s+([:;?!])/g, "\u00A0$1");
// Pour les données structurées : espaces ordinaires.
export const sansNbsp = (t: string) => t.replace(/\u00A0/g, " ");

// Une entrée des pages de liste (/guides et catégories) : un guide JSON ou la page métier statique.
export type ListItem = {
	href: string;
	title: string;
	sentence: string; // « promise » du guide si présent, sinon sa description
	category?: CategorySlug;
	date?: string; // YYYY-MM-DD ; absent pour la page métier
	readingMinutes?: number;
	cover?: Photo;
	isGuide: boolean; // false : page métier
};

// Du plus récent au plus ancien ; la page métier, sans date, ferme la liste.
export function getListItems(): ListItem[] {
	const guides: ListItem[] = getAllGuides().map((g) => ({
		href: `/guides/${g.slug}`,
		title: nbsp(g.h1),
		sentence: nbsp(g.promise ?? g.description),
		category: g.category,
		date: g.published,
		readingMinutes: g.readingMinutes,
		cover: g.cover ?? g.hero, // sans photo de liste : la photo d'en-tête, celle que pose l'automatisation
		isGuide: true,
	}));
	const metier: ListItem[] = PAGES_METIER.flatMap((p) =>
		p.listing
			? [
					{
						href: `/${p.slug}`,
						title: nbsp(p.listing.title),
						sentence: nbsp(p.description),
						category: p.listing.category,
						cover: p.listing.cover,
						isGuide: false,
					},
				]
			: [],
	);
	return [...guides, ...metier];
}

export function itemsOfCategory(slug: CategorySlug): ListItem[] {
	return getListItems().filter((it) => it.category === slug);
}

// Catégories qui ont au moins un article, avec leur effectif : seules celles-là sont affichées et publiées.
export function getActiveCategories(): (Category & { count: number })[] {
	const items = getListItems();
	return CATEGORIES.map((c) => ({ ...c, count: items.filter((it) => it.category === c.slug).length })).filter((c) => c.count > 0);
}
