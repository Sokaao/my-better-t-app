import type { Guide } from "@/lib/guides";

// Page locale Marseille (16/12/2026), même gabarit que la page de Nîmes (ArticleGuide), hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune de Marseille (établissements employeurs fin 2024) ; port de Marseille-Fos (2019). N'en ajouter aucun autre sans source.
// Nombre de câbles sous-marins : ne pas chiffrer. Espaces insécables : U+00A0 dans « 31 646 », U+202F avant « % ».
export const MARSEILLE: Guide = {
	slug: "automatisation-pme-marseille",
	title: "Automatisation pour PME à Marseille, depuis Nîmes | Synapsis",
	description:
		"Je travaille depuis Nîmes, à 1 h 20 de Marseille : j'automatise les tâches répétitives entre les outils des PME de 5 à 49 personnes, en visio ou sur place.",
	h1: "Automatisation et IA pour les PME de Marseille",
	author: "Frédéric Mallet",
	published: "2026-12-16",
	updated: "2026-12-16",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/marseille-vieux-port-hero.webp",
		alt: "Le Vieux-Port de Marseille au crépuscule, avec ses immeubles clairs sur le quai et la basilique Notre-Dame de la Garde sur la colline",
		width: 2240,
		height: 1493,
		credit: "Photo : Mike is Michi, Wikimedia Commons, CC BY-SA 4.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Vieux-Port_golden_hour_Notre-Dame_de_la_Garde_Marseille_2026.JPG",
	},
	audience: "Pour les dirigeants de PME marseillaises",
	summary: [
		"Les chiffres des PME de Marseille, le port et la place du numérique.",
		"Quatre métiers de Marseille, avec un exemple de tâche pour chacun.",
		"Marseille depuis Nîmes : 126 km, surtout en visio, sur place quand cela compte.",
	],
	promise: "Savoir quelles tâches répétitives de votre entreprise peuvent se préparer toutes seules, et par où commencer.",
	intro: [
		"Je travaille depuis Nîmes, pour des PME de 5 à 49 personnes. Marseille est à 1 h 20 de route.",
		"Mon rôle : relier votre messagerie et vos tableaux de suivi, pour qu'une information arrivée par e-mail ne soit plus retapée.",
	],
	blocks: [
		{ type: "h2", id: "pme-de-marseille-en-chiffres", text: "Les PME de Marseille en chiffres" },
		{
			type: "p",
			text: "Marseille est de loin la plus grande des villes de cette zone : plus de 31 000 établissements employeurs, dont l'immense majorité sont de petites structures.",
		},
		{
			type: "ul",
			items: [
				"**31 646** établissements employeurs à Marseille fin 2024.",
				"**84 %** d'entre eux emploient entre 1 et 49 salariés.",
			],
		},
		{
			type: "p",
			text: "Deux repères pèsent sur l'économie locale. Le port de Marseille-Fos a traité 79 millions de tonnes et enregistré plus de 9 900 escales en 2019. Euroméditerranée, créée en 1995, s'étend sur 480 hectares. Marseille est aussi un point d'arrivée de câbles sous-marins, et des data centers s'y sont installés.",
		},
		{ type: "note", text: "Sources : INSEE, dossier complet de la commune de Marseille (établissements employeurs fin 2024) ; Port de Marseille-Fos (chiffres 2019) ; Euroméditerranée (date de création et superficie)." },

		{ type: "h2", id: "taches-frequentes", text: "Les tâches qui reviennent le plus souvent" },
		{
			type: "p",
			text: "Avec un port et des échanges avec l'étranger, quatre métiers ont souvent des informations qui voyagent par e-mail avant d'être recopiées.",
		},
		{ type: "h3", text: "Transit, transport et logistique" },
		{
			type: "p",
			text: "**La tâche :** Les références de conteneurs et les dates d'arrivée arrivent par e-mail, et quelqu'un les reporte dans le tableau de suivi, ligne par ligne.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Le message est lu, les références sont extraites et proposées dans le tableau. Vous vérifiez, vous validez, et le client est prévenu de l'arrivée.",
		},
		{ type: "h3", text: "Négoce et import-export" },
		{
			type: "p",
			text: "**La tâche :** La facture du fournisseur doit correspondre à la commande passée et à la marchandise reçue, et cela se contrôle à la main avant chaque paiement.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les documents sont rapprochés automatiquement, et seuls les écarts vous sont signalés. Vous ne regardez plus que ce qui ne colle pas.",
		},
		{ type: "h3", text: "E-commerce" },
		{
			type: "p",
			text: "**La tâche :** Les retours et les remboursements demandent de passer de la boutique au transporteur, puis de revenir à la boutique.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Chaque demande de retour ouvre une fiche avec les informations déjà rassemblées. Le remboursement reste un geste que vous faites ou que vous validez.",
		},
		{ type: "h3", text: "Services aux entreprises" },
		{
			type: "p",
			text: "**La tâche :** Les demandes de clients arrivent par e-mail et par téléphone, et personne ne sait vraiment lesquelles ont reçu une réponse.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Chaque demande ouvre une fiche avec son état. Celles qui restent sans réponse au bout de quelques jours remontent en haut de la liste.",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Marseille est à environ 126 km de Nîmes : comptez 1 h 20 à 1 h 35 de route, ou environ 1 h 10 en train. C'est dans la limite des 2 h de route où je viens sur place, mais je ne m'y déplace que si cela change le résultat : pour une première prise de contact, la visio suffit.",
		},
		{
			type: "p",
			text: "Le déplacement est utile à deux moments : au début, pour voir comment l'information circule chez vous, et au lancement, pour former l'équipe. [Ma zone d'intervention](/zone-intervention) liste les villes concernées.",
		},
	],
	faq: [
		{
			q: "Intervenez-vous à Marseille, à 126 km de Nîmes ?",
			a: "Oui, c'est dans mes 2 h de route autour de Nîmes. En pratique, j'y vais pour les étapes où être sur place aide, et le reste du travail se fait en visio.",
		},
		{
			q: "Mon entreprise travaille avec le port ou à l'international : est-ce possible ?",
			a: "Oui, pour ce qui se passe entre vos outils : e-mails, tableaux de suivi, documents, facturation. Je ne remplace pas vos systèmes officiels de déclaration : ils restent les vôtres, et nous nous branchons autour.",
		},
		{
			q: "Vous êtes à Nîmes : est-ce gênant pour une PME marseillaise ?",
			a: "Non. Les outils d'une entreprise sont en ligne, où que vous soyez, et la plus grande partie du travail se fait en visio. Quand être sur place compte, Marseille est à 1 h 20 de route ou environ 1 h 10 de train.",
		},
		{
			q: "Comment les documents d'un dossier arrivent-ils dans vos automatisations ?",
			a: "Par ce que vous recevez déjà : un e-mail, un fichier joint, un formulaire. Le message est lu, les informations sont proposées dans votre tableau, et vous vérifiez avant que quelque chose parte.",
		},
		{
			q: "Faut-il changer d'outils pour que cela fonctionne ?",
			a: "Non. Je relie ce que vous utilisez : messagerie, tableur, facturation, logiciel métier. Le diagnostic permet de voir lesquels vous avez, et lesquels se prêtent à une liaison.",
		},
	],
	cta: {
		h2: "Voyons où l'information se perd chez vous",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
