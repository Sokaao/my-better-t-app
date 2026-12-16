import type { Guide } from "@/lib/guides";

// Page locale Avignon (16/12/2026), même gabarit que la page de Nîmes (ArticleGuide), hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune d'Avignon (établissements employeurs fin 2024). N'en ajouter aucun autre sans source.
// Espaces insécables : U+00A0 dans « 4 970 », U+202F avant « % ».
export const AVIGNON: Guide = {
	slug: "automatisation-pme-avignon",
	title: "Automatisation pour PME à Avignon, depuis Nîmes | Synapsis",
	description:
		"Je travaille depuis Nîmes, à 45 km d'Avignon : j'automatise les tâches répétitives entre les outils des PME de 5 à 49 personnes, sur place ou en visio.",
	h1: "Automatisation et IA pour les PME d'Avignon",
	author: "Frédéric Mallet",
	published: "2026-12-16",
	updated: "2026-12-16",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/avignon-palais-papes-hero.webp",
		alt: "Le palais des Papes d'Avignon, grande forteresse de pierre claire avec ses tours crénelées et ses deux tourelles pointues, vu depuis la place",
		width: 2240,
		height: 1493,
		credit: "Photo : Jean-Marc Rosier, Wikimedia Commons, CC BY-SA 3.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Avignon,_Palais_des_Papes_by_JM_Rosier.jpg",
	},
	audience: "Pour les dirigeants de PME avignonnaises",
	summary: [
		"Les chiffres des PME d'Avignon et les zones où elles se trouvent.",
		"Quatre activités d'Avignon, avec pour chacune un exemple de travail confié à l'automatisation.",
		"Les 45 km entre Nîmes et Avignon, et ce qui se fait à distance.",
	],
	promise: "Savoir ce que je peux automatiser chez vous, que votre activité suive la saison ou non.",
	intro: [
		"Je suis basé à Nîmes, à environ 45 km d'Avignon. J'accompagne des PME de 5 à 49 personnes.",
		"Mon travail : faire en sorte qu'une commande, un lot ou une réservation saisis une fois apparaissent dans tous les outils qui en ont besoin.",
	],
	blocks: [
		{ type: "h2", id: "pme-d-avignon-en-chiffres", text: "Les PME d'Avignon en chiffres" },
		{
			type: "p",
			text: "À Avignon, c'est le commerce, le transport et la restauration qui dominent. Cette part est plus élevée qu'à Nîmes (23,9 %).",
		},
		{
			type: "ul",
			items: [
				"**4 970** établissements employeurs à Avignon fin 2024.",
				"**83 %** d'entre eux emploient entre 1 et 49 salariés.",
				"**28,8 %** sont dans le commerce, le transport et la restauration.",
			],
		},
		{
			type: "p",
			text: "Le technopôle Agroparc compte environ 450 entreprises sur 200 hectares. Le pôle Foodin, consacré à l'agroalimentaire, est en construction. Avignon Courtine est la zone logistique de la ville.",
		},
		{ type: "note", text: "Source : INSEE, dossier complet de la commune d'Avignon (établissements employeurs fin 2024). Agroparc, Foodin et Courtine : Grand Avignon." },

		{ type: "h2", id: "taches-frequentes", text: "Les tâches qui reviennent le plus souvent" },
		{
			type: "p",
			text: "Quatre activités que l'on retrouve beaucoup à Avignon, et le travail que l'automatisation peut y prendre en charge.",
		},
		{ type: "h3", text: "Commerce de gros et de détail" },
		{
			type: "p",
			text: "**La tâche :** Le stock est tenu dans un tableur, les ventes dans la caisse, et les réassorts partent par e-mail après une vérification faite à la main.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Quand un article passe sous son seuil, une demande de réassort est préparée avec la bonne référence et le bon fournisseur. Vous relisez, puis elle part.",
		},
		{ type: "h3", text: "Transport et logistique (zone de Courtine)" },
		{
			type: "p",
			text: "**La tâche :** Chaque demande de transport reçue par e-mail est retapée dans le planning des tournées : adresse, créneau, volume.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Le message est lu et les informations sont proposées dans le planning. Le dispatcheur vérifie, puis confirme au client.",
		},
		{ type: "h3", text: "Agroalimentaire (Agroparc)" },
		{
			type: "p",
			text: "**La tâche :** Les numéros de lot et les contrôles sont notés sur papier, puis ressaisis dans un fichier de suivi quand quelqu'un trouve le temps.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les relevés sont saisis une seule fois, sur tablette ou téléphone, et la fiche de suivi se met à jour. Vous retrouvez un lot en quelques secondes si un client le demande.",
		},
		{ type: "h3", text: "Restauration, hébergement et activités saisonnières" },
		{
			type: "p",
			text: "**La tâche :** Quand l'été arrive avec le Festival d'Avignon, les demandes de réservation et de disponibilité se multiplient, et ce sont toujours les mêmes questions.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les réponses types sont préparées à partir de votre planning, et vous relisez avant qu'elles partent. La mise en place se fait avant la saison.",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Le TER direct relie Nîmes à Avignon en 34 à 42 minutes, et la route prend 41 à 49 minutes pour environ 45 km. Je peux donc arriver le matin, passer la journée avec votre équipe, à Courtine ou à Agroparc si c'est là que vous travaillez, et rentrer le soir.",
		},
		{
			type: "p",
			text: "[Ma zone d'intervention](/zone-intervention) liste les villes où je me déplace. Le reste du travail se fait en visio.",
		},
	],
	faq: [
		{
			q: "Venez-vous jusqu'à Avignon ?",
			a: "Oui. Avignon est à environ 45 km de Nîmes, moins d'une heure de route. Je viens dans vos locaux le temps de voir comment votre équipe travaille, puis nous poursuivons en visio.",
		},
		{
			q: "Mon activité dépend de la saison : cela s'automatise-t-il ?",
			a: "Oui. Les tâches répétitives se concentrent sur quelques semaines. L'automatisation se prépare avant la saison et sert au moment où le temps manque.",
		},
		{
			q: "Mon entreprise est à Agroparc ou à Courtine : cela change-t-il quelque chose ?",
			a: "Le principe est le même qu'ailleurs : je pars de vos outils et de vos documents. Je viens sur place si vous le souhaitez, surtout quand l'équipe travaille à l'atelier ou à l'entrepôt.",
		},
		{
			q: "Peut-on commencer par une seule tâche ?",
			a: "Oui. On choisit la plus répétitive, on l'automatise, et vous voyez ce que cela vous fait gagner avant de décider de la suite.",
		},
		{
			q: "Je vends en magasin et en ligne : cela se relie-t-il ?",
			a: "Oui. La caisse, la boutique en ligne et le stock sont des outils comme les autres : on repère les endroits où l'information est ressaisie, et on les relie.",
		},
	],
	cta: {
		h2: "Voyons quelle tâche vous reprenez le plus souvent à la main",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
