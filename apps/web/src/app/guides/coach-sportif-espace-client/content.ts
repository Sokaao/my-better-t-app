import type { NicheContent } from "@/components/site2026/niche/types";

// Page « coach sportif » (17/12/2026).
// Requêtes visées : « application coach sportif », « logiciel coach sportif » (docs/seo-log.md).
// On n'écrit que ce que Fred a dit : cinq parties de l'espace, retours de la coach et de ses coachés.
// Pas de chiffre, de tarif, de logiciel concurrent ni de conseil nutritionnel ou médical.
const CAPTURES_COACH = {
	accueil: { src: "/images/guides/coach/espace-accueil-v2.webp", alt: "Écran d'accueil de l'espace d'une coachée : la séance du jour « Haut du corps » avec le bouton pour la commencer, le bilan à remplir, trois habitudes du jour et le conseil de la coach." },
	seance: { src: "/images/guides/coach/espace-seance.webp", alt: "Écran de séance : un exercice avec sa vidéo, la consigne 3 × 12, le détail des séries à cocher et un minuteur de repos en bas de l'écran." },
	circuit: { src: "/images/guides/coach/espace-circuit-v2.webp", alt: "Écran de séance en circuit : trois exercices à enchaîner, trois tours à cocher et une note de la coach pour adapter un mouvement en cas de gêne au genou." },
	bilan: { src: "/images/guides/coach/espace-bilan.webp", alt: "Écran du bilan hebdomadaire de la coachée : poids du matin, puis énergie, sommeil et motivation notés de 1 à 5." },
};

const PHOTO_COACH = {
	src: "/images/guides/coach/coach-box-squat-hero.webp",
	alt: "Deux sportives en squat sur des box en bois dans une salle d'entraînement, devant des rangées de kettlebells et de barres",
	width: 2240,
	height: 1437,
	credit: "Meghan Holmes",
	creditUrl: "https://unsplash.com/@yellowteapot",
	unsplashUrl: "https://unsplash.com/photos/des-personnes-effectuant-des-saut-en-boite-wy_L8W0zcpI",
};

export const COACH: NicheContent = {
	slug: "guides/coach-sportif-espace-client",
	niche: "coach-sportif",
	breadcrumb: "Coach sportif : l'espace de vos coachés",
	title: "Application pour coach sportif : l'espace de vos coachés",
	description:
		"Un espace pour suivre vos coachés : informations, menus et calories, messagerie, séances avec photos et vidéos des exercices. Un cas réel.",
	// Liste /guides : catégorie, titre et photo de la vignette.
	listing: { category: "coachs-sportifs", title: "Coachs sportifs : l'espace de vos coachés pour suivre séances, menus et messages", cover: PHOTO_COACH },
	heroPhoto: PHOTO_COACH,
	eyebrow: "Coachs sportifs",
	h1: "Application sur mesure pour coach sportif : l'espace de vos coachés",
	intro:
		"Les informations de vos coachés sont éparpillées, et le coaché est seul pendant sa séance. Je construis un espace où vous gardez le suivi, les menus, les messages et les séances, et où vos coachés suivent leur séance depuis leur téléphone.",

	situations: {
		h2: "Le suivi de vos coachés, aujourd'hui",
		items: [
			"Les informations de chaque coaché sont éparpillées.",
			"Les programmes, les menus et les messages ne sont pas rassemblés.",
			"Le coaché est seul pendant sa séance, surtout quand vous n'êtes pas là.",
		],
	},

	tools: {
		h2: "Vos séances, vos menus et vos coachés dans un seul espace",
		intro:
			"L'espace réunit les parties dont vous avez besoin pour suivre vos coachés. Le contenu est le vôtre : vous préparez et validez vous-même les séances et vous proposez les menus.",
		links: [
			"Le suivi de chaque coaché, avec toutes ses informations.",
			"L'alimentation : vous proposez des menus et les calories se calculent.",
			"Une messagerie entre vous et chaque coaché.",
			"Les séances, que vous préparez et validez, avec l'exercice en photo et en vidéo pendant la séance.",
		],
	},

	beforeAfter: {
		h2: "Ce que l'espace apporte",
		labels: { before: "Sans espace dédié", after: "Avec l'espace" },
		rows: [
			{ before: "Les informations d'un coaché se trouvent à plusieurs endroits.", after: "Le suivi de chaque coaché rassemble toutes ses informations." },
			{ before: "Les menus se proposent et se calculent à part.", after: "Les menus et le calcul des calories sont dans l'espace." },
			{ before: "Chaque séance se prépare au cas par cas.", after: "Les séances prédéfinies se réutilisent et forment une bibliothèque." },
			{ before: "Le coaché suit sa séance sans voir l'exercice.", after: "Le coaché voit l'exercice en photo et en vidéo sur son téléphone." },
		],
	},

	caseStudy: {
		h2: "Un cas réel",
		paragraphs: [
			"J'ai travaillé avec une coach sportive sur son espace. Il réunit le suivi de chaque coaché, l'alimentation avec des menus proposés et un calcul des calories, une messagerie entre elle et chaque coaché, et les séances, qu'elle prépare et valide elle-même. Pendant la séance, le coaché voit l'exercice en photo et en vidéo.",
			"Ses coachés utilisent l'espace sur leur téléphone, sous la forme d'une web app.",
		],
		resultsLabel: "Ce qu'elle et ses coachés m'ont dit :",
		results: [
			"tout est centralisé au même endroit ;",
			"les séances prédéfinies lui font gagner beaucoup de temps ;",
			"les coachés sont heureux d'avoir le déroulé sous les yeux pendant la séance et de ne pas se sentir seuls, même sans coach.",
		],
		note: "Cliente anonymisée.",
	},

	captures: {
		situations: CAPTURES_COACH.accueil,
		tools: CAPTURES_COACH.seance,
		caseStudy: [CAPTURES_COACH.circuit, CAPTURES_COACH.bilan],
		caption: "Écran de l'espace d'une coach sportive (maquette, nom masqué)",
		captionRow: "Écrans de l'espace d'une coach sportive (maquette, nom masqué)",
	},

	faq: [
		{
			q: "Mes coachés doivent-ils installer une application ?",
			a: "Ils n'ont pas à passer par un store. L'espace est une web app, que vos coachés utilisent sur leur téléphone.",
		},
		{
			q: "Fournissez-vous des menus ou des conseils nutritionnels ?",
			a: "Non. Le contenu et les conseils sont les vôtres. L'espace sert à proposer vos menus et à calculer les calories.",
		},
		{
			q: "Que voit le coaché pendant sa séance ?",
			a: "L'exercice, en photo et en vidéo, sur son téléphone. Il a le déroulé sous les yeux, même quand vous n'êtes pas là.",
		},
		{
			q: "Puis-je réutiliser mes séances ?",
			a: "Oui. Les séances que vous préparez et validez sont prédéfinies, et elles forment une bibliothèque au fil du temps.",
		},
		{
			q: "Combien de temps faut-il pour démarrer ?",
			a: "Cela dépend de ce que vous voulez y mettre. Je ne donne pas de durée ici : le calendrier est fixé avec vous pendant l'audit de 30 minutes, après un diagnostic de 3 minutes.",
		},
	],

	cta: {
		h2: "Où se perd le suivi de vos coachés ?",
		text: "Le diagnostic prend 3 minutes, sans e-mail. Ensuite, 30 minutes ensemble en visio : vous repartez avec un plan complet, que vous travailliez avec moi ou non.",
		label: "Faire mon diagnostic",
	},
};
