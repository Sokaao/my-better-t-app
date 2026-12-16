import type { Guide } from "@/lib/guides";

// Page locale Béziers (16/12/2026), même gabarit que la page de Nîmes (ArticleGuide), hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune de Béziers (établissements employeurs fin 2024) ; parcs d'activité (Arthur Loyd, 2022) ;
// arènes (Ministère de la Culture, base POP). N'en ajouter aucun autre sans source.
// Espaces insécables : U+00A0 dans « 3 530 » et « 13 000 », U+202F avant « % ».
export const BEZIERS: Guide = {
	slug: "automatisation-pme-beziers",
	title: "Automatisation pour PME à Béziers, depuis Nîmes | Synapsis",
	description:
		"Béziers est à 1 h 10 de Nîmes par l'A9. J'automatise les tâches répétitives entre les outils des PME de 5 à 49 personnes, sur place ou en visio.",
	h1: "Automatisation et IA pour les PME de Béziers",
	author: "Frédéric Mallet",
	published: "2026-12-16",
	updated: "2026-12-16",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/beziers-cathedrale-orb-hero.webp",
		alt: "Le Pont-Vieux de Béziers et ses arches de pierre se reflétant dans l'Orb, avec la cathédrale Saint-Nazaire sur la colline",
		width: 2240,
		height: 1493,
		credit: "Photo : Christian Ferrer, Wikimedia Commons, CC BY-SA 4.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Pont_Vieux_et_Cath%C3%A9drale_Saint-Nazaire_de_B%C3%A9ziers_cf01.jpg",
	},
	audience: "Pour les dirigeants de PME biterroises",
	summary: [
		"Les chiffres des PME de Béziers : une place importante pour le bâtiment et l'industrie.",
		"Quatre métiers de terrain de Béziers, avec un exemple de tâche pour chacun.",
		"Béziers depuis Nîmes, et un mot sur les arènes.",
	],
	promise: "Voir quelles tâches de bureau je peux vous retirer, et comment on commence.",
	intro: [
		"Je travaille depuis Nîmes, avec des PME de 5 à 49 personnes du Gard et de l'Occitanie. Béziers est à 1 h 10 par l'A9.",
		"Je relie les outils que vous utilisez déjà, pour qu'un devis accepté devienne une commande puis une facture sans être retapé.",
	],
	blocks: [
		{ type: "h2", id: "pme-de-beziers-en-chiffres", text: "Les PME de Béziers en chiffres" },
		{
			type: "p",
			text: "À Béziers, la construction et l'industrie tiennent une place importante, et l'information-communication une place réduite. Beaucoup de ces entreprises travaillent sur chantier ou à l'atelier plutôt qu'au bureau.",
		},
		{
			type: "ul",
			items: [
				"**3 530** établissements employeurs à Béziers fin 2024.",
				"**85 %** d'entre eux emploient entre 1 et 49 salariés.",
				"**13,0 %** sont dans la construction.",
				"**9,0 %** sont dans l'industrie.",
				"**1,8 %** sont dans l'information et la communication.",
			],
		},
		{
			type: "p",
			text: "Les parcs d'activité du Capiscol, de Mercorent et de la Montagnette concentrent environ 80 % de la demande de locaux d'entreprise, d'après une étude de 2022. Béziers est aussi connue pour les écluses de Fonseranes, sur le Canal du Midi, classé à l'UNESCO en 1996.",
		},
		{ type: "note", text: "Source : INSEE, dossier complet de la commune de Béziers (établissements employeurs fin 2024) ; Arthur Loyd, 2022, pour les parcs d'activité." },

		{ type: "h2", id: "taches-frequentes", text: "Les tâches que je rencontre le plus souvent" },
		{
			type: "p",
			text: "Quatre métiers de terrain très présents à Béziers. Pour chacun, un exemple de tâche et ce que l'automatisation en fait.",
		},
		{ type: "h3", text: "Artisans du bâtiment" },
		{
			type: "p",
			text: "**La tâche :** Le soir, après le chantier, il reste à faire les devis et à relancer ceux qui n'ont pas répondu.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Le devis part d'un modèle rempli à partir de la demande du client, et les relances sont préparées toutes seules. Vous validez depuis votre téléphone. Voyez mon guide sur la [relance d'un devis resté sans réponse](/guides/relance-devis-sans-reponse).",
		},
		{ type: "h3", text: "Entreprises du second œuvre et de l'installation" },
		{
			type: "p",
			text: "**La tâche :** Quand la date d'une intervention est fixée, il faut prévenir le client et l'équipe, chacun avec un message différent.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La date saisie une fois prépare les deux messages. Vous les relisez, puis ils partent.",
		},
		{ type: "h3", text: "Industrie et sous-traitance" },
		{
			type: "p",
			text: "**La tâche :** Une commande client arrive par e-mail, et il faut la reporter dans le planning de production, puis dans la facturation.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La commande est saisie une seule fois, et les autres outils reçoivent l'information. L'atelier voit ce qu'il doit produire, le bureau voit ce qui part.",
		},
		{ type: "h3", text: "Commerce et négoce de matériaux" },
		{
			type: "p",
			text: "**La tâche :** Les professionnels commandent par téléphone ou par e-mail, et chaque demande de chiffrage repart de zéro.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La demande est enregistrée, une réponse est proposée à partir de votre catalogue et de l'historique du client. Vous relisez et vous envoyez.",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Par l'A9, Béziers est à environ 118 km de Nîmes, soit 1 h 10 de route, et le train met environ 1 h. Je viens à l'atelier ou au bureau pour voir comment le travail circule. Quand vous êtes sur chantier toute la journée, le reste se fait en visio en fin de journée.",
		},
		{
			type: "p",
			text: "[Ma zone d'intervention](/zone-intervention) liste les villes où je me déplace. Je travaille avec des PME du Gard et de l'Occitanie.",
		},
		{
			type: "p",
			text: "J'ai visité les arènes de Béziers et j'ai adoré. La première corrida y a eu lieu le 11 juillet 1897. Elles comptent environ 13 000 places et sont inscrites monument historique depuis le 9 décembre 2015. « Déjanire », de Saint-Saëns, y a été créée le 28 août 1898.",
		},
	],
	faq: [
		{
			q: "Vous déplacez-vous à Béziers ?",
			a: "Oui. Béziers est à 1 h 10 de Nîmes par l'A9. Je viens voir votre façon de travailler, à l'atelier ou au bureau, puis nous continuons en visio.",
		},
		{
			q: "Je suis artisan et je n'ai pas le temps de m'asseoir devant un ordinateur.",
			a: "Le devis, la relance et la facture se préparent sans vous. Vous validez en quelques secondes depuis votre téléphone, entre deux chantiers.",
		},
		{
			q: "Travaillez-vous avec des entreprises de l'Hérault ?",
			a: "Je travaille avec des PME du Gard et de l'Occitanie, dont l'Hérault fait partie. Quand c'est utile, je viens sur place, et sinon nous échangeons en visio.",
		},
		{
			q: "Mon logiciel de gestion est ancien : est-ce un obstacle ?",
			a: "Pas forcément. Cela dépend de ce qu'il permet de faire sortir : un export, un fichier, une adresse e-mail suffisent parfois. Le diagnostic permet de voir où vous en êtes avant de décider quoi que ce soit.",
		},
		{
			q: "Quelle taille d'entreprise accompagnez-vous ?",
			a: "Surtout celles de 5 à 49 personnes. Les petites structures dominent ici : à Béziers, 85 % des établissements employeurs ont entre 1 et 49 salariés.",
		},
	],
	cta: {
		h2: "Voyons ce que vous retapez encore le soir",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
