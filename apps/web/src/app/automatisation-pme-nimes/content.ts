import type { Guide } from "@/lib/guides";

// Page locale Nîmes (15/12/2026), construite sur le gabarit des guides (ArticleGuide) mais hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune de Nîmes (établissements employeurs fin 2024). N'en ajouter aucun autre sans source.
// Espaces insécables : U+00A0 dans « 6 470 », U+202F avant « % ».
export const NIMES: Guide = {
	slug: "automatisation-pme-nimes",
	title: "Automatisation pour PME à Nîmes : agence IA locale | Synapsis",
	description:
		"Synapsis est à Nîmes. J'automatise les tâches répétitives entre les outils des PME de 5 à 49 personnes, sur place jusqu'à 2 h de route et en visio.",
	h1: "Automatisation et IA pour les PME de Nîmes",
	author: "Frédéric Mallet",
	published: "2026-12-15",
	updated: "2026-12-15",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/nimes-arenes-hero.webp",
		alt: "Les arènes de Nîmes, amphithéâtre romain en pierre claire à deux étages d'arcades, vu depuis la place",
		width: 2240,
		height: 1489,
		credit: "Photo : Krzysztof Golik, Wikimedia Commons, CC BY-SA 4.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Arenes_de_Nimes_(7).jpg",
	},
	audience: "Pour les dirigeants de PME nîmoises",
	summary: [
		"Les chiffres des PME de Nîmes et les zones où elles se trouvent.",
		"Cinq métiers de la région : le problème que je rencontre le plus souvent et ce que j'automatise.",
		"Comment je travaille depuis Nîmes : sur place ou en visio.",
	],
	promise: "Savoir si votre métier a des tâches que je sais automatiser, et comment on commence.",
	intro: [
		"Je suis basé à Nîmes. Je travaille pour des PME de 5 à 49 personnes.",
		"J'automatise les tâches répétitives entre leurs outils, pour que votre équipe arrête de recopier les mêmes informations d'un logiciel à l'autre.",
	],
	blocks: [
		{ type: "h2", id: "pme-de-nimes-en-chiffres", text: "Les PME de Nîmes en chiffres" },
		{
			type: "p",
			text: "Le tissu économique nîmois est fait de petites structures. Les activités les plus représentées sont le commerce, le transport et la restauration, suivis des services aux entreprises.",
		},
		{
			type: "ul",
			items: [
				"**6 470** établissements employeurs à Nîmes fin 2024.",
				"**85 %** d'entre eux emploient entre 1 et 49 salariés.",
				"**23,9 %** sont dans le commerce, le transport et la restauration.",
				"**20,4 %** sont dans les services aux entreprises.",
			],
		},
		{
			type: "p",
			text: "Les entreprises se concentrent dans quelques zones d'activité : Actiparc Mitra, à côté de l'aéroport de Garons, Magna Porta, autour de la gare TGV de Nîmes-Pont-du-Gard à Manduel, et les zones de Grézan et Georges-Besse, presque pleines.",
		},
		{ type: "note", text: "Source : INSEE, dossier complet de la commune de Nîmes (établissements employeurs fin 2024)." },

		{ type: "h2", id: "taches-frequentes", text: "Les tâches que je rencontre le plus souvent" },
		{
			type: "p",
			text: "Voici cinq métiers très présents autour de Nîmes. Pour chacun, le problème que je rencontre le plus souvent et ce que j'automatise.",
		},
		{ type: "h3", text: "Négoce et distribution" },
		{ type: "p", text: "**Le problème :** Les commandes sont ressaisies : du temps perdu, et une occasion de se tromper de référence." },
		{
			type: "p",
			text: "**Ce que j'automatise :** La commande reçue par e-mail est lue et préparée dans votre outil. Vous vérifiez, vous validez : la préparation et la facture suivent.",
		},
		{ type: "h3", text: "Transport et logistique" },
		{ type: "p", text: "**Le problème :** Les bons de livraison retardent la facture : il en manque, ou ils sont ressaisis en fin de mois." },
		{
			type: "p",
			text: "**Ce que j'automatise :** Le bon signé est photographié à la livraison et rangé dans la fiche de la course. La facture se prépare, et vous la validez.",
		},
		{ type: "h3", text: "E-commerce" },
		{ type: "p", text: "**Le problème :** Le service client cherche les réponses dans plusieurs outils quand un client demande où en est sa commande." },
		{
			type: "p",
			text: "**Ce que j'automatise :** La réponse est préparée avec le suivi à jour de la commande. Le service client relit et l'envoie en un clic.",
		},
		{ type: "h3", text: "Installation, maintenance, dépannage" },
		{ type: "p", text: "**Le problème :** Les rapports d'intervention sont ressaisis au bureau avant la facture, et les demandes du soir attendent." },
		{
			type: "p",
			text: "**Ce que j'automatise :** Le technicien remplit son rapport sur place, depuis son téléphone, et la facture se prépare toute seule. Vous la validez.",
		},
		{ type: "h3", text: "Formation" },
		{ type: "p", text: "**Le problème :** Le même stagiaire est saisi à chaque document : convention, convocation, émargement, attestation, facture." },
		{
			type: "p",
			text: "**Ce que j'automatise :** Le stagiaire est saisi une fois, à l'inscription. Les documents se remplissent seuls et vous relisez avant l'envoi. Je détaille cette méthode pour les [organismes de formation](/guides/organismes-de-formation).",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Je viens sur place, dans vos locaux, jusqu'à 2 h de route autour de Nîmes, pour voir comment l'information circule vraiment dans votre équipe. Le reste du travail se fait en visio. [Ma zone d'intervention](/zone-intervention) liste les villes concernées.",
		},
		{
			type: "p",
			text: "J'ai visité les arènes de Nîmes et je les ai adorées. L'amphithéâtre romain a été construit à la fin du Ier siècle, il mesure environ 133 mètres sur 101 et il est classé monument historique depuis 1840. On entre dedans, on lève la tête, et on comprend qu'on est dans une ville qui a de la mémoire.",
		},
	],
	faq: [
		{
			q: "Vous déplacez-vous à Nîmes ?",
			a: "Oui. Je viens dans vos locaux, jusqu'à 2 h de route autour de Nîmes, pour voir comment l'information circule dans votre équipe. Le reste du travail se fait en visio, ce qui évite de vous mobiliser longtemps.",
		},
		{
			q: "Travaillez-vous avec des PME du Gard en dehors de Nîmes ?",
			a: "Oui. Je travaille avec des PME de tout le Gard et de l'Occitanie. Je viens sur place jusqu'à 2 h de route ; ailleurs, nous travaillons en visio.",
		},
		{
			q: "Comment se passe un premier échange ?",
			a: "Il commence par le diagnostic en ligne, gratuit : vous décrivez vos outils et votre façon de travailler, et vous voyez où l'information se perd. Si vous le souhaitez, nous en parlons ensuite lors d'un échange gratuit de 30 minutes.",
		},
		{
			q: "Avec quels outils travaillez-vous ?",
			a: "Avec ceux que vous avez déjà : messagerie, agenda, facturation, tableur, logiciel métier. Je les relie sans vous en faire changer. Le diagnostic permet de voir lesquels vous utilisez.",
		},
		{
			q: "Faut-il être à Nîmes même pour faire appel à vous ?",
			a: "Non. Je travaille aussi avec des entreprises plus éloignées, surtout en visio. Il suffit que votre entreprise ait entre 5 et 49 personnes.",
		},
	],
	cta: {
		h2: "Voyons où vos outils ne se parlent pas",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
