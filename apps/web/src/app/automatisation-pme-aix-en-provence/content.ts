import type { Guide } from "@/lib/guides";

// Page locale Aix-en-Provence (16/12/2026), même gabarit que la page de Nîmes (ArticleGuide), hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune d'Aix-en-Provence (établissements employeurs fin 2024). N'en ajouter aucun autre sans source.
// « Plus de 1 600 entreprises » (Les Milles / La Duranne) : ordre de grandeur d'une plaquette non datée, à présenter comme tel.
// Espaces insécables : U+00A0 dans « 8 580 », U+202F avant « % ».
export const AIX: Guide = {
	slug: "automatisation-pme-aix-en-provence",
	title: "Automatisation pour PME à Aix-en-Provence | Synapsis",
	description:
		"Depuis Nîmes, j'automatise les tâches répétitives entre les outils des PME de 5 à 49 personnes d'Aix-en-Provence : cabinets et bureaux d'études en tête.",
	h1: "Automatisation et IA pour les PME d'Aix-en-Provence",
	author: "Frédéric Mallet",
	published: "2026-12-16",
	updated: "2026-12-16",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/aix-mirabeau-hero.webp",
		alt: "Vue aérienne du cours Mirabeau à Aix-en-Provence, grande allée de platanes entourée de toits de tuiles ocre",
		width: 1600,
		height: 1067,
		credit: "Photo : FrogsLegs71, Wikimedia Commons, CC BY-SA 3.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Cours_Mirabeau_in_Aix_en_Provence.jpg",
	},
	audience: "Pour les dirigeants de PME aixoises",
	summary: [
		"Les chiffres des PME d'Aix-en-Provence et leurs zones d'activité.",
		"Quatre profils d'entreprises aixoises, avec pour chacun un exemple de tâche.",
		"Aix-en-Provence depuis Nîmes : 1 h 05 par l'A54, ou en visio.",
	],
	promise: "Repérer dans votre activité le travail de préparation que l'automatisation peut reprendre.",
	intro: [
		"Je suis basé à Nîmes et je travaille pour des PME de 5 à 49 personnes. Aix-en-Provence est à 1 h 05 par l'A54.",
		"Je prépare, entre vos outils, les documents et les relances qui reviennent à chaque mission.",
	],
	blocks: [
		{ type: "h2", id: "pme-d-aix-en-provence-en-chiffres", text: "Les PME d'Aix-en-Provence en chiffres" },
		{
			type: "p",
			text: "Les services aux entreprises pèsent plus à Aix qu'à Montpellier (22,9 %) ou à Nîmes (20,4 %). Ce sont des structures qui vendent du temps et du savoir-faire, et dont le travail passe beaucoup par les documents et les e-mails.",
		},
		{
			type: "ul",
			items: [
				"**8 580** établissements employeurs à Aix-en-Provence fin 2024.",
				"**85 %** d'entre eux emploient entre 1 et 49 salariés.",
				"**26,4 %** sont dans les services aux entreprises.",
			],
		},
		{
			type: "p",
			text: "Une partie de ces entreprises se trouve dans le pôle d'activités des Milles et de La Duranne, qui compte plus de 1 600 entreprises (un ordre de grandeur, d'après la présentation du pôle, qui n'est pas datée). Le technopôle de l'Arbois, tourné vers les technologies propres, accueille d'autres entreprises plus techniques.",
		},
		{ type: "note", text: "Source : INSEE, dossier complet de la commune d'Aix-en-Provence (établissements employeurs fin 2024) ; présentations des zones d'activité du territoire." },

		{ type: "h2", id: "taches-frequentes", text: "Les tâches qui reviennent le plus souvent" },
		{
			type: "p",
			text: "Les services aux entreprises dominent à Aix. Voici quatre profils d'entreprises, avec un exemple de tâche pour chacun.",
		},
		{ type: "h3", text: "Cabinets de conseil" },
		{
			type: "p",
			text: "**La tâche :** Chaque mission demande une proposition, un suivi du temps et une facture, rédigés à partir d'informations dispersées.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La fiche de mission se remplit une fois, et les documents qui en dépendent se préparent à partir d'elle. Le consultant relit et complète, il ne repart pas d'une page blanche.",
		},
		{ type: "h3", text: "Bureaux d'études et entreprises techniques" },
		{
			type: "p",
			text: "**La tâche :** Les versions d'un document se multiplient par e-mail, et personne ne sait avec certitude laquelle est la dernière envoyée au client.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Chaque envoi est rangé automatiquement dans le dossier du projet, avec sa date et son destinataire. En cas de doute, la réponse est dans le dossier.",
		},
		{ type: "h3", text: "Agences et prestataires de services" },
		{
			type: "p",
			text: "**La tâche :** Les factures impayées ne sont relancées que lorsque quelqu'un y pense, souvent trop tard.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les relances sont préparées au bon moment, avec le bon message. Vous les validez. Je détaille la méthode dans mon guide sur la [relance d'une facture impayée](/guides/relance-facture-impayee).",
		},
		{ type: "h3", text: "Cabinets de recrutement et services RH" },
		{
			type: "p",
			text: "**La tâche :** Les candidatures reçues par e-mail sont recopiées dans un fichier, puis chaque candidat est informé de l'avancement à la main.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La candidature est enregistrée dès sa réception, et le message d'avancement de chaque étape est préparé. Le recruteur relit avant l'envoi.",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Aix-en-Provence est à environ 106 km de Nîmes, soit 1 h 05 par l'A54. Je peux venir aux Milles, à La Duranne ou à l'Arbois le temps d'une matinée, puis nous continuons en visio.",
		},
		{
			type: "p",
			text: "[Ma zone d'intervention](/zone-intervention) liste les villes où je me déplace. Le reste du travail se fait à distance, à votre rythme.",
		},
	],
	faq: [
		{
			q: "Pouvez-vous venir aux Milles, à La Duranne ou à l'Arbois ?",
			a: "Oui. Depuis Nîmes, comptez environ 1 h 05 par l'A54. Je viens quand voir votre équipe au travail aide à choisir quoi automatiser en premier.",
		},
		{
			q: "Je dirige un cabinet de conseil : que pouvez-vous faire pour moi ?",
			a: "Je prépare ce qui se répète entre la proposition et la facture : fiche de mission, suivi du temps et relances. Vous gardez le contenu et la relation avec le client ; je retire la recopie.",
		},
		{
			q: "Mes équipes devront-elles apprendre un nouvel outil ?",
			a: "En général, elles gardent leurs outils habituels : l'automatisation fonctionne entre eux. Si un geste change pour elles, je forme l'équipe au lancement.",
		},
		{
			q: "Que se passe-t-il si une automatisation se trompe ?",
			a: "Rien ne part chez vos clients sans que vous l'ayez validé. Une erreur est donc vue avant l'envoi, et elle se corrige d'un clic.",
		},
		{
			q: "Faut-il être disponible longtemps pendant la mise en place ?",
			a: "Peu. Une visite pour voir votre façon de travailler, quelques échanges en visio, puis votre validation à chaque étape.",
		},
	],
	cta: {
		h2: "Voyons ce qui se recopie encore chez vous",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
