import type { CategorySlug, Photo } from "@/lib/guides";

// Écran de téléphone (capture de maquette) : image dans public/, texte alternatif descriptif.
export type Capture = { src: string; alt: string };

// Contenu d'une page métier (une page par niche), consommé par NichePage.
export type NicheContent = {
	slug: string;
	niche: string;
	breadcrumb: string;
	title: string;
	description: string;
	// Photo d'en-tête facultative, rendue comme celle des pages de ville (sous le bouton du hero).
	heroPhoto?: Photo;
	eyebrow: string;
	h1: string;
	intro: string;
	situations: { h2: string; items: string[] };
	tools: { h2: string; intro: string; links: string[] };
	beforeAfter: { h2: string; rows: { before: string; after: string }[]; labels?: { before: string; after: string } };
	caseStudy: {
		h2: string;
		paragraphs: string[];
		resultsLabel: string;
		results: string[];
		note: string;
	};
	faq: { q: string; a: string }[];
	cta: { h2: string; text: string; label: string };
	// Phrase de fin de page (zone d'intervention) ; absente = texte par défaut (2 h autour de Nîmes, visio partout) ; false = rien.
	zone?: { text: string; linkLabel: string } | false;
	// Place dans la liste /guides : catégorie, titre de la vignette, photo facultative (même format que « cover » d'un guide ;
	// sans photo, la vignette montre un visuel de remplacement).
	listing?: { category: CategorySlug; title: string; cover?: Photo };
	// Maquettes animées facultatives (décoratives) ; absentes = rien d'affiché.
	illustrations?: { hero?: "suivi-stagiaires"; tools?: "visite-mobile" };
	// Captures d'écrans de téléphone facultatives : une dans la colonne de droite de chacune des deux premières sections, une rangée dans le cas réel.
	captures?: { situations?: Capture; tools?: Capture; caseStudy?: Capture[]; caption: string; captionRow?: string };
};
