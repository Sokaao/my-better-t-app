import type { Guide } from "@/lib/guides";

// Page locale Montpellier (16/12/2026), même gabarit que la page de Nîmes (ArticleGuide), hors content/guides/ :
// elle n'apparaît ni dans /guides ni dans les catégories.
// Chiffres : INSEE, dossier complet de la commune de Montpellier (établissements employeurs fin 2024). N'en ajouter aucun autre sans source.
// Espaces insécables : U+00A0 dans « 12 210 », U+202F avant « % ».
export const MONTPELLIER: Guide = {
	slug: "automatisation-pme-montpellier",
	title: "Automatisation pour PME à Montpellier, depuis Nîmes | Synapsis",
	description:
		"Je travaille depuis Nîmes avec des PME du Gard et de l'Occitanie. À Montpellier, j'automatise les tâches répétitives entre vos outils, sur place ou en visio.",
	h1: "Automatisation et IA pour les PME de Montpellier",
	author: "Frédéric Mallet",
	published: "2026-12-16",
	updated: "2026-12-16",
	readingMinutes: 4,
	hero: {
		src: "/images/villes/montpellier-comedie-hero.webp",
		alt: "La place de la Comédie à Montpellier, large esplanade dallée, avec l'Opéra Comédie au fond et des immeubles en pierre claire à droite",
		width: 2240,
		height: 1493,
		credit: "Photo : Jorge Franganillo, Wikimedia Commons, CC BY 2.0",
		creditUrl: "https://commons.wikimedia.org/wiki/File:Montpellier-_Place_de_la_Com%C3%A9die_-_52262234358.jpg",
	},
	audience: "Pour les dirigeants de PME montpelliéraines",
	summary: [
		"Les chiffres des PME de Montpellier et la place qu'y tient le numérique.",
		"Quatre métiers présents à Montpellier, chacun avec un exemple de tâche confiée à l'automatisation.",
		"Les 45 minutes qui séparent Nîmes de Montpellier, et ce qui se fait à distance.",
	],
	promise: "Repérer les tâches de votre équipe que je peux automatiser, et la façon dont on démarre.",
	intro: [
		"Je suis basé à Nîmes et je travaille avec des PME de 5 à 49 personnes du Gard et de l'Occitanie.",
		"Mon travail : relier les logiciels d'une entreprise pour qu'une information saisie une fois se retrouve partout où elle sert.",
	],
	blocks: [
		{ type: "h2", id: "pme-de-montpellier-en-chiffres", text: "Les PME de Montpellier en chiffres" },
		{
			type: "p",
			text: "Le tissu économique montpelliérain est fait de petites structures, avec beaucoup de services aux entreprises. Le numérique y est bien représenté : Montpellier est Capitale French Tech, avec le label French Tech Méditerranée (2019).",
		},
		{
			type: "ul",
			items: [
				"**12 210** établissements employeurs à Montpellier fin 2024.",
				"**82 %** d'entre eux emploient entre 1 et 49 salariés.",
				"**22,9 %** sont dans les services aux entreprises.",
				"**5,9 %** sont dans l'information et la communication.",
			],
		},
		{
			type: "p",
			text: "Le BIC de Montpellier existe depuis 1987. La filière santé s'est regroupée sous le nom MedVallée. Les statuts de la faculté de médecine datent de 1220.",
		},
		{
			type: "note",
			text: "Sources : INSEE, dossier complet de la commune de Montpellier (établissements employeurs fin 2024) ; French Tech Méditerranée, BIC de Montpellier, MedVallée et faculté de médecine de Montpellier (sites de ces organismes).",
		},

		{ type: "h2", id: "taches-frequentes", text: "Les tâches que je rencontre le plus souvent" },
		{
			type: "p",
			text: "Quatre métiers que l'on croise souvent à Montpellier. Pour chacun, un exemple de tâche et ce que l'automatisation en fait.",
		},
		{ type: "h3", text: "Services aux entreprises" },
		{
			type: "p",
			text: "**La tâche :** Le temps passé chez chaque client est noté d'un côté, le devis est dans un autre outil, et la facture se prépare à la fin du mois en recoupant les deux.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les heures saisies alimentent directement le brouillon de facture, rapproché du devis accepté. Vous corrigez si besoin, puis vous validez l'envoi.",
		},
		{ type: "h3", text: "Agences et sociétés du numérique" },
		{
			type: "p",
			text: "**La tâche :** Un nouveau client signe, et il faut créer son dossier et son espace de projet à la main.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** La signature déclenche la préparation de tout cela d'un seul geste. Votre équipe démarre le projet au lieu de configurer les outils.",
		},
		{ type: "h3", text: "Santé, côté administratif" },
		{
			type: "p",
			text: "**La tâche :** Les demandes de rendez-vous arrivent par e-mail et par téléphone, puis sont recopiées dans l'agenda. Les rappels sont envoyés à la main.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** Les demandes sont rassemblées au même endroit et les rappels préparés. Je m'occupe de l'administratif ; le dossier médical reste hors du périmètre, et on décide dès le départ quelles données sont concernées.",
		},
		{ type: "h3", text: "Formation" },
		{
			type: "p",
			text: "**La tâche :** Les questionnaires de fin de session sont envoyés, relancés puis dépouillés à la main, une session après l'autre.",
		},
		{
			type: "p",
			text: "**Ce que j'automatise :** L'envoi part à la fin de la session, les relances vont aux stagiaires qui n'ont pas répondu, et les réponses se rassemblent dans un seul tableau. Je détaille la méthode générale pour les [organismes de formation](/guides/organismes-de-formation).",
		},
		{ type: "encadre", genre: "retenir", text: "Vous validez toujours avant que quelque chose parte." },

		{ type: "h2", id: "depuis-nimes", text: "Je travaille depuis Nîmes" },
		{
			type: "p",
			text: "Montpellier est à environ 54 km de Nîmes : 45 minutes en voiture, et entre 18 et 35 minutes en train selon l'heure. Une demi-journée sur place est donc simple à organiser : j'arrive le matin, je passe la matinée avec votre équipe, et nous poursuivons ensuite en visio.",
		},
		{
			type: "p",
			text: "[Ma zone d'intervention](/zone-intervention) liste les villes où je me déplace. Je travaille avec des PME du Gard et de l'Occitanie.",
		},
	],
	faq: [
		{
			q: "Pouvez-vous venir à Montpellier pour une demi-journée ?",
			a: "Oui. Montpellier est à 45 minutes de route de Nîmes. Je viens voir qui recopie quoi dans votre équipe, puis nous continuons en visio, ce qui vous évite de bloquer du monde longtemps.",
		},
		{
			q: "Mon entreprise est dans le numérique : qu'avez-vous à m'apporter ?",
			a: "Je m'occupe de la gestion de votre entreprise : suivi de projets, temps passé, devis, facturation, accueil d'un nouveau client. Ce sont des tâches que l'on repousse souvent parce qu'elles ne rapportent rien directement.",
		},
		{
			q: "Peut-on automatiser sans toucher à des données sensibles ?",
			a: "Oui. Je travaille sur l'administratif : rendez-vous, factures, relances. Le contenu des dossiers de vos clients ou patients reste hors du périmètre. Au début, nous listons ensemble les données concernées.",
		},
		{
			q: "Par quoi commence-t-on concrètement ?",
			a: "Par le diagnostic en ligne, gratuit : il prend environ 3 minutes et ne demande pas d'e-mail. Il vous montre où l'information se perd entre vos outils. Si vous voulez aller plus loin, nous prenons 30 minutes en visio.",
		},
		{
			q: "Mon équipe travaille en partie à distance : cela change-t-il quelque chose ?",
			a: "Non. Des outils qui se parlent fonctionnent de la même façon que l'équipe soit au bureau ou chez elle, et la mise en place se fait en visio.",
		},
	],
	cta: {
		h2: "Voyons ce que votre équipe recopie encore à la main",
		text: "Le diagnostic est gratuit et se fait en ligne. Il vous montre où l'information se perd entre vos outils, et par quoi commencer.",
		label: "Faire mon diagnostic",
		href: "/diagnostic",
	},
};
