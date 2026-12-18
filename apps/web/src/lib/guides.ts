import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

// Un guide = un fichier JSON dans content/guides/. Ajouter un fichier suffit à publier un article.
// Lu au build (composants serveur) : un JSON invalide fait échouer le build plutôt que publier une page cassée.

export type Inline = string; // supporte **gras** et [texte](url) uniquement

// Illustrations disponibles (components/site2026/guides/illus/Illus.tsx). Un nom inconnu fait échouer le build.
export const ILLUS_NAMES = [
	"frise-relances",
	"boite-envoi",
	"tableau-suivi",
	"outils-relies",
	"canaux-relance",
	"ia-prepare",
	"hero-devis",
] as const;
export type IllusName = (typeof ILLUS_NAMES)[number];

// Photo sous licence libre (Unsplash, Pexels) ou fournie par Fred, rangée dans public/images/guides/.
// Le crédit est toujours affiché sous la photo.
export type Photo = {
	src: string; // /images/guides/xxx.jpg|webp|png, ou https://images.unsplash.com/... (photo affichée depuis Unsplash)
	alt: string;
	width: number;
	height: number;
	credit: string; // ex. « Photo : Nom / Pexels »
	creditUrl?: string; // page de la photo chez la source (photo Unsplash : profil du photographe, https://unsplash.com/@...)
	unsplashUrl?: string; // photo Unsplash seulement : page de la photo, https://unsplash.com/photos/...
};

// Catégories de la rubrique, définies ici et nulle part ailleurs. Le slug sert d'adresse (/guides/<slug>) :
// il ne doit jamais être celui d'un guide ni d'une page statique de src/app/guides/ (« formation », et non « organismes-de-formation »,
// qui est la page métier). Une catégorie sans article n'est ni listée ni publiée.
export const CATEGORIES = [
	{
		slug: "devis-et-factures",
		name: "Devis et factures",
		lead: "Relancer un devis sans réponse, se faire payer à temps, choisir un logiciel de devis et factures : des méthodes et des modèles prêts à copier.",
		seoTitle: "Devis et factures : guides pratiques | Synapsis",
		seoDescription: "Relancer un devis sans réponse ou une facture impayée, choisir un logiciel de devis et factures : méthodes et modèles de messages pour les PME.",
	},
	{
		slug: "organisation-et-outils",
		name: "Organisation et outils",
		lead: "Boîte mail partagée, CRM, tableau de bord, outils qui ne se parlent pas : comment y voir clair sans tout changer.",
		seoTitle: "Organisation et outils : guides pratiques | Synapsis",
		seoDescription: "Boîte mail partagée, CRM, tableau de bord, outils qui ne se parlent pas : des guides pratiques pour y voir clair sans changer d'outils.",
	},
	{
		slug: "formation",
		name: "Organismes de formation",
		lead: "Conventions, convocations, évaluations, preuves Qualiopi : le suivi des stagiaires, simplement.",
		seoTitle: "Organismes de formation : guides pratiques | Synapsis",
		seoDescription: "Conventions, convocations, évaluations et preuves Qualiopi : des guides pour suivre vos stagiaires simplement.",
	},
	{
		slug: "coachs-sportifs",
		name: "Coachs sportifs",
		lead: "Suivi des coachés, séances, menus et messages : un espace sur mesure, présenté à travers un cas réel.",
		seoTitle: "Coachs sportifs : un espace sur mesure, cas réel | Synapsis",
		seoDescription: "Suivi des coachés, séances avec vidéos, menus et messagerie : l'espace sur mesure d'un coach sportif, présenté à travers un cas réel.",
	},
] as const;
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
export type Category = (typeof CATEGORIES)[number];
export const CATEGORY_SLUGS: readonly string[] = CATEGORIES.map((c) => c.slug);

export function getCategory(slug: string): Category | undefined {
	return CATEGORIES.find((c) => c.slug === slug);
}

// Maquettes d'écran paramétrables : { "type": "ecran", "modele": "relance" | "suivi" | "whatsapp" | "devis", … }.
// Le guide ne fournit que des textes et des chiffres (fictifs) ; le dessin et la mention « Exemple illustratif »
// sont dans les composants (components/site2026/guides/ecrans/). Un champ inconnu, trop long ou une ligne en trop fait échouer le build.
export type Ton = "ok" | "attente" | "alerte" | "neutre";
export const TONS: readonly Ton[] = ["ok", "attente", "alerte", "neutre"];

export type EcranRelance = {
	type: "ecran";
	modele: "relance";
	canal: "email" | "whatsapp";
	destinataire: string; // 45
	objet?: string; // 70, obligatoire pour un email, interdit pour WhatsApp
	message: string; // 300 caractères, 5 lignes au plus
	statut: string; // 24
	bouton?: string; // 24, « Valider et envoyer » par défaut
};
export type EcranSuiviLigne = { nom: string; detail: string; montant: string; statut: string; ton: Ton };
export type EcranSuivi = {
	type: "ecran";
	modele: "suivi";
	titre: string; // 36
	etiquette: string; // 28
	lignes: EcranSuiviLigne[]; // 3 à 5 : nom 28, détail 30, montant 12, statut 20
	pied: { libelle: string; valeur: string }; // 28, 12
};
export type EcranWhatsappMessage = { de: "moi" | "client"; texte: string; heure: string };
export type EcranWhatsapp = {
	type: "ecran";
	modele: "whatsapp";
	contact: string; // 28
	sous_titre: string; // 40
	messages: EcranWhatsappMessage[]; // 2 à 5, texte 140, heure HH:MM
	note?: string; // 60
};
export type EcranDevis = {
	type: "ecran";
	modele: "devis";
	document: "devis" | "facture";
	numero: string; // 12
	client: string; // 32
	date: string; // JJ/MM/AAAA
	echeance_libelle: string; // 24
	echeance: string; // JJ/MM/AAAA
	lignes: { libelle: string; montant: string }[]; // 2 à 4 : libellé 44, montant 12
	total: string; // 12
	statut: string; // 20
	ton: Ton;
};
export type Ecran = EcranRelance | EcranSuivi | EcranWhatsapp | EcranDevis;

export const ENCADRE_GENRES = ["retenir", "astuce"] as const;
export type EncadreGenre = (typeof ENCADRE_GENRES)[number];

export type Block =
	| { type: "h2"; text: string; id: string }
	| { type: "h3"; text: string }
	| { type: "p"; text: Inline }
	| { type: "ul"; items: Inline[] }
	| { type: "ol"; items: Inline[] }
	| { type: "message"; label: string; subject?: string; lines: string[] } // modèle de mail à copier
	| { type: "note"; text: Inline }
	| { type: "encadre"; genre: EncadreGenre; text: Inline } // encadré « À retenir » ou « Astuce »
	| { type: "illus"; name: IllusName } // illustration de la bibliothèque
	| ({ type: "photo" } & Photo)
	| Ecran // maquette d'écran paramétrable
	| { type: "exergue"; text: string }; // phrase en grand, reprise mot pour mot du texte (vérifié au build)

export type Guide = {
	slug: string;
	title: string;
	description: string;
	h1: string;
	intro: string[];
	summary?: Inline[]; // carte « En bref » de l'en-tête (3 points conseillés)
	audience?: string; // à qui s'adresse le guide, en haut de « En bref » (80 caractères) ; défaut : dirigeants de PME
	promise?: string; // ligne « Ce que vous allez obtenir » de « En bref » (160 caractères)
	category?: CategorySlug; // facultatif : un guide sans catégorie reste dans « Tous »
	cover?: Photo; // facultatif : photo de la liste /guides (crédit obligatoire) ; sans elle, la liste montre « hero » s'il existe, sinon une vignette à pictogramme
	published: string; // YYYY-MM-DD
	updated: string; // YYYY-MM-DD
	author: "Frédéric Mallet";
	readingMinutes: number;
	// Visuel d'en-tête, sous le titre : OBLIGATOIRE, exactement un des trois
	hero?: Photo; // une photo (crédit affiché)
	heroIllus?: IllusName; // ou une illustration de la bibliothèque
	heroEcran?: Ecran; // ou une maquette d'écran (mêmes champs qu'un bloc « ecran », sans « type »)
	blocks: Block[];
	faq: { q: string; a: string }[];
	cta: { h2: string; text: Inline; label: string; href: string };
};

const DIR_CANDIDATES = [path.join(process.cwd(), "content/guides"), path.join(process.cwd(), "apps/web/content/guides")];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED_IDS = ["sommaire", "contenu", "questions", "en-bref"];
export const AUDIENCE_MAX = 80;
export const AUDIENCE_DEFAUT = "Pour les dirigeants de PME";
export const PROMISE_MAX = 160;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function guidesDir(): string {
	const dir = DIR_CANDIDATES.find((d) => fs.existsSync(d));
	if (!dir) throw new Error(`Dossier des guides introuvable. Dossiers essayés : ${DIR_CANDIDATES.join(", ")}`);
	return dir;
}

function fail(file: string, message: string): never {
	throw new Error(`Guide invalide (${file}) : ${message}`);
}

function isObject(v: unknown): v is Record<string, unknown> {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}

function str(file: string, v: unknown, field: string): string {
	if (typeof v !== "string" || v.trim() === "") fail(file, `« ${field} » doit être un texte non vide.`);
	return v;
}

function strList(file: string, v: unknown, field: string, allowEmptyItems = false): string[] {
	if (!Array.isArray(v) || v.length === 0) fail(file, `« ${field} » doit être une liste non vide.`);
	return v.map((x, i) => {
		if (typeof x !== "string" || (!allowEmptyItems && x.trim() === "")) {
			fail(file, `« ${field}[${i}] » doit être un texte${allowEmptyItems ? "" : " non vide"}.`);
		}
		return x;
	});
}

function parseIllusName(file: string, raw: unknown, f: string): IllusName {
	const name = str(file, raw, f);
	if (!(ILLUS_NAMES as readonly string[]).includes(name)) {
		fail(file, `« ${f} » inconnu : ${name}. Illustrations disponibles : ${ILLUS_NAMES.join(", ")}.`);
	}
	return name as IllusName;
}

const PHOTO_SRC_RE = /^\/images\/guides\/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:jpe?g|webp|png)$/;

const UNSPLASH_IMG_RE = /^https:\/\/images\.unsplash\.com\/[^\s?#]+(?:\?[^\s#]*)?$/;
const UNSPLASH_PROFIL_RE = /^https:\/\/unsplash\.com\/@[A-Za-z0-9._-]+\/?$/;
const UNSPLASH_PHOTO_RE = /^https:\/\/unsplash\.com\/photos\/[A-Za-z0-9_-]+\/?$/;
export const CREDIT_MAX = 80;

function parsePhoto(file: string, raw: unknown, f: string): Photo {
	if (!isObject(raw)) fail(file, `« ${f} » doit être un objet.`);
	const src = str(file, raw.src, `${f}.src`);
	const unsplash = src.startsWith("https://");
	if (unsplash) {
		if (!UNSPLASH_IMG_RE.test(src)) {
			fail(file, `« ${f}.src » : une photo distante doit venir de https://images.unsplash.com/ (aucun autre domaine) : ${src}.`);
		}
	} else {
		if (!PHOTO_SRC_RE.test(src)) {
			fail(file, `« ${f}.src » doit être un fichier de /images/guides/ (kebab-case, jpg/webp/png) ou une URL https://images.unsplash.com/... : ${src}.`);
		}
		const candidates = [path.join(process.cwd(), "public", src), path.join(process.cwd(), "apps/web/public", src)];
		if (!candidates.some((p) => fs.existsSync(p))) fail(file, `« ${f}.src » introuvable dans public/ : ${src}.`);
	}
	for (const k of ["width", "height"] as const) {
		const v = raw[k];
		if (typeof v !== "number" || !Number.isInteger(v) || v < 1) fail(file, `« ${f}.${k} » doit être un entier positif.`);
	}
	const credit = str(file, raw.credit, `${f}.credit`);
	const creditUrl = raw.creditUrl === undefined ? undefined : str(file, raw.creditUrl, `${f}.creditUrl`);
	if (creditUrl && !creditUrl.startsWith("https://")) fail(file, `« ${f}.creditUrl » doit commencer par https://.`);
	let unsplashUrl: string | undefined;
	if (unsplash) {
		if (credit.length > CREDIT_MAX) fail(file, `« ${f}.credit » (nom du photographe) dépasse ${CREDIT_MAX} caractères (${credit.length}).`);
		if (!creditUrl || !UNSPLASH_PROFIL_RE.test(creditUrl)) {
			fail(file, `« ${f}.creditUrl » est obligatoire pour une photo Unsplash : le profil du photographe, https://unsplash.com/@nom.`);
		}
		if (raw.unsplashUrl === undefined) fail(file, `« ${f}.unsplashUrl » est obligatoire pour une photo Unsplash : la page de la photo, https://unsplash.com/photos/....`);
		unsplashUrl = str(file, raw.unsplashUrl, `${f}.unsplashUrl`);
		if (!UNSPLASH_PHOTO_RE.test(unsplashUrl)) fail(file, `« ${f}.unsplashUrl » doit être une page https://unsplash.com/photos/... : ${unsplashUrl}.`);
	} else if (raw.unsplashUrl !== undefined) {
		fail(file, `« ${f}.unsplashUrl » ne s'emploie que pour une photo Unsplash (src en https://images.unsplash.com/...).`);
	}
	return {
		src,
		alt: str(file, raw.alt, `${f}.alt`),
		width: raw.width as number,
		height: raw.height as number,
		credit,
		...(creditUrl ? { creditUrl } : {}),
		...(unsplashUrl ? { unsplashUrl } : {}),
	};
}

// ---------- Maquettes d'écran ----------

function checkKeys(file: string, o: Record<string, unknown>, f: string, allowed: readonly string[]) {
	for (const k of Object.keys(o)) if (!allowed.includes(k)) fail(file, `« ${f}.${k} » inconnu. Champs autorisés : ${allowed.join(", ")}.`);
}

// Typographie française des textes affichés dans les maquettes : espace fine insécable avant ? ! : ;
// et à l'intérieur des guillemets « », espace insécable entre un nombre et son unité (€, %, h, j, jour(s)) ou ses milliers.
export function typoFr(t: string): string {
	return t
		.replace(/[   ]+(?=[?!:;])/g, " ")
		.replace(/«[   ]*/g, "« ")
		.replace(/[   ]*»/g, " »")
		.replace(/(\d) (?=(?:€|%|h|j|jours?)(?![\p{L}\d]))/gu, "$1 ")
		.replace(/(\d) (?=\d{3}(?!\d))/g, "$1 ");
}

// Vérifie la longueur sur le texte du guide, puis normalise la typographie.
function lim(file: string, v: unknown, f: string, max: number): string {
	const t = str(file, v, f);
	if (t.length > max) fail(file, `« ${f} » dépasse ${max} caractères (${t.length}).`);
	return typoFr(t);
}

function tone(file: string, v: unknown, f: string): Ton {
	if (typeof v !== "string" || !(TONS as readonly string[]).includes(v)) fail(file, `« ${f} » doit valoir ${TONS.join(", ")}.`);
	return v as Ton;
}

function oneOf<T extends string>(file: string, v: unknown, f: string, values: readonly T[]): T {
	if (typeof v !== "string" || !(values as readonly string[]).includes(v)) fail(file, `« ${f} » doit valoir ${values.join(" ou ")}.`);
	return v as T;
}

function items(file: string, v: unknown, f: string, min: number, max: number): Record<string, unknown>[] {
	if (!Array.isArray(v) || v.length < min || v.length > max) fail(file, `« ${f} » doit contenir de ${min} à ${max} éléments.`);
	return v.map((x, i) => {
		if (!isObject(x)) fail(file, `« ${f}[${i}] » doit être un objet.`);
		return x;
	});
}

const FR_DATE_RE = /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
const HEURE_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function frDate(file: string, v: unknown, f: string): string {
	const d = str(file, v, f);
	if (!FR_DATE_RE.test(d)) fail(file, `« ${f} » doit être au format JJ/MM/AAAA : ${d}.`);
	return d;
}

function parseEcran(file: string, raw: Record<string, unknown>, f: string): Ecran {
	const modele = oneOf(file, raw.modele, `${f}.modele`, ["relance", "suivi", "whatsapp", "devis"] as const);
	switch (modele) {
		case "relance": {
			checkKeys(file, raw, f, ["type", "modele", "canal", "destinataire", "objet", "message", "statut", "bouton"]);
			const canal = oneOf(file, raw.canal, `${f}.canal`, ["email", "whatsapp"] as const);
			const message = lim(file, raw.message, `${f}.message`, 300);
			if (message.split("\n").length > 5) fail(file, `« ${f}.message » dépasse 5 lignes.`);
			if (canal === "email" && raw.objet === undefined) fail(file, `« ${f}.objet » est obligatoire pour un email.`);
			if (canal === "whatsapp" && raw.objet !== undefined) fail(file, `« ${f}.objet » n'existe que pour un email.`);
			return {
				type: "ecran",
				modele,
				canal,
				destinataire: lim(file, raw.destinataire, `${f}.destinataire`, 45),
				...(raw.objet === undefined ? {} : { objet: lim(file, raw.objet, `${f}.objet`, 70) }),
				message,
				statut: lim(file, raw.statut, `${f}.statut`, 24),
				...(raw.bouton === undefined ? {} : { bouton: lim(file, raw.bouton, `${f}.bouton`, 24) }),
			};
		}
		case "suivi": {
			checkKeys(file, raw, f, ["type", "modele", "titre", "etiquette", "lignes", "pied"]);
			if (!isObject(raw.pied)) fail(file, `« ${f}.pied » doit être un objet.`);
			checkKeys(file, raw.pied, `${f}.pied`, ["libelle", "valeur"]);
			return {
				type: "ecran",
				modele,
				titre: lim(file, raw.titre, `${f}.titre`, 36),
				etiquette: lim(file, raw.etiquette, `${f}.etiquette`, 28),
				lignes: items(file, raw.lignes, `${f}.lignes`, 3, 5).map((l, i) => {
					const g = `${f}.lignes[${i}]`;
					checkKeys(file, l, g, ["nom", "detail", "montant", "statut", "ton"]);
					return {
						nom: lim(file, l.nom, `${g}.nom`, 28),
						detail: lim(file, l.detail, `${g}.detail`, 30),
						montant: lim(file, l.montant, `${g}.montant`, 12),
						statut: lim(file, l.statut, `${g}.statut`, 20),
						ton: tone(file, l.ton, `${g}.ton`),
					};
				}),
				pied: { libelle: lim(file, raw.pied.libelle, `${f}.pied.libelle`, 28), valeur: lim(file, raw.pied.valeur, `${f}.pied.valeur`, 12) },
			};
		}
		case "whatsapp": {
			checkKeys(file, raw, f, ["type", "modele", "contact", "sous_titre", "messages", "note"]);
			return {
				type: "ecran",
				modele,
				contact: lim(file, raw.contact, `${f}.contact`, 28),
				sous_titre: lim(file, raw.sous_titre, `${f}.sous_titre`, 40),
				messages: items(file, raw.messages, `${f}.messages`, 2, 5).map((m, i) => {
					const g = `${f}.messages[${i}]`;
					checkKeys(file, m, g, ["de", "texte", "heure"]);
					const heure = str(file, m.heure, `${g}.heure`);
					if (!HEURE_RE.test(heure)) fail(file, `« ${g}.heure » doit être au format HH:MM : ${heure}.`);
					return { de: oneOf(file, m.de, `${g}.de`, ["moi", "client"] as const), texte: lim(file, m.texte, `${g}.texte`, 140), heure };
				}),
				...(raw.note === undefined ? {} : { note: lim(file, raw.note, `${f}.note`, 60) }),
			};
		}
		case "devis": {
			checkKeys(file, raw, f, ["type", "modele", "document", "numero", "client", "date", "echeance_libelle", "echeance", "lignes", "total", "statut", "ton"]);
			return {
				type: "ecran",
				modele,
				document: oneOf(file, raw.document, `${f}.document`, ["devis", "facture"] as const),
				numero: lim(file, raw.numero, `${f}.numero`, 12),
				client: lim(file, raw.client, `${f}.client`, 32),
				date: frDate(file, raw.date, `${f}.date`),
				echeance_libelle: lim(file, raw.echeance_libelle, `${f}.echeance_libelle`, 24),
				echeance: frDate(file, raw.echeance, `${f}.echeance`),
				lignes: items(file, raw.lignes, `${f}.lignes`, 2, 4).map((l, i) => {
					const g = `${f}.lignes[${i}]`;
					checkKeys(file, l, g, ["libelle", "montant"]);
					return { libelle: lim(file, l.libelle, `${g}.libelle`, 44), montant: lim(file, l.montant, `${g}.montant`, 12) };
				}),
				total: lim(file, raw.total, `${f}.total`, 12),
				statut: lim(file, raw.statut, `${f}.statut`, 20),
				ton: tone(file, raw.ton, `${f}.ton`),
			};
		}
	}
}

function parseBlock(file: string, raw: unknown, i: number): Block {
	const f = `blocks[${i}]`;
	if (!isObject(raw)) fail(file, `« ${f} » doit être un objet.`);
	switch (raw.type) {
		case "h2":
			return { type: "h2", text: str(file, raw.text, `${f}.text`), id: str(file, raw.id, `${f}.id`) };
		case "h3":
			return { type: "h3", text: str(file, raw.text, `${f}.text`) };
		case "p":
			return { type: "p", text: str(file, raw.text, `${f}.text`) };
		case "note":
			return { type: "note", text: str(file, raw.text, `${f}.text`) };
		case "encadre":
			checkKeys(file, raw, f, ["type", "genre", "text"]);
			return { type: "encadre", genre: oneOf(file, raw.genre, `${f}.genre`, ENCADRE_GENRES), text: str(file, raw.text, `${f}.text`) };
		case "ul":
		case "ol":
			return { type: raw.type, items: strList(file, raw.items, `${f}.items`) };
		case "message":
			return {
				type: "message",
				label: str(file, raw.label, `${f}.label`),
				...(raw.subject === undefined ? {} : { subject: str(file, raw.subject, `${f}.subject`) }),
				lines: strList(file, raw.lines, `${f}.lines`, true),
			};
		case "illus":
			return { type: "illus", name: parseIllusName(file, raw.name, `${f}.name`) };
		case "photo":
			return { type: "photo", ...parsePhoto(file, raw, f) };
		case "ecran":
			return parseEcran(file, raw, f);
		case "exergue":
			return { type: "exergue", text: str(file, raw.text, `${f}.text`) };
		default:
			return fail(file, `« ${f}.type » inconnu : ${String(raw.type)}.`);
	}
}

export function parseGuide(file: string, raw: unknown): Guide {
	if (!isObject(raw)) fail(file, "le JSON doit être un objet.");
	const slug = str(file, raw.slug, "slug");
	if (!SLUG_RE.test(slug)) fail(file, `« slug » invalide : ${slug}.`);
	if (CATEGORY_SLUGS.includes(slug)) fail(file, `« slug » (${slug}) est l'adresse d'une catégorie (/guides/${slug}) : choisissez-en un autre.`);
	if (`${slug}.json` !== file) fail(file, `« slug » (${slug}) doit correspondre au nom du fichier.`);
	const published = str(file, raw.published, "published");
	const updated = str(file, raw.updated, "updated");
	if (!DATE_RE.test(published) || Number.isNaN(Date.parse(published))) fail(file, "« published » doit être au format YYYY-MM-DD.");
	if (!DATE_RE.test(updated) || Number.isNaN(Date.parse(updated))) fail(file, "« updated » doit être au format YYYY-MM-DD.");
	if (raw.author !== "Frédéric Mallet") fail(file, "« author » doit valoir « Frédéric Mallet ».");
	if (typeof raw.readingMinutes !== "number" || !Number.isFinite(raw.readingMinutes) || raw.readingMinutes < 1) {
		fail(file, "« readingMinutes » doit être un nombre positif.");
	}
	if (!Array.isArray(raw.blocks) || raw.blocks.length === 0) fail(file, "« blocks » doit être une liste non vide.");
	if (!Array.isArray(raw.faq)) fail(file, "« faq » doit être une liste.");
	if (!isObject(raw.cta)) fail(file, "« cta » doit être un objet.");
	const cta = raw.cta;
	const ctaHref = str(file, cta.href, "cta.href");
	if (!ctaHref.startsWith("/")) fail(file, "« cta.href » doit commencer par « / ».");
	const blocks = raw.blocks.map((b: unknown, i: number) => parseBlock(file, b, i));
	const intro = strList(file, raw.intro, "intro");
	// Une exergue répète une phrase de l'article, elle n'en ajoute pas : sinon, le build échoue.
	const plain = (t: string) =>
		t
			.replace(/\*\*(.+?)\*\*/g, "$1")
			.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
			.replace(/[\s  ]+/g, " ")
			.toLowerCase();
	const corpus = plain(
		[
			...intro,
			...blocks.flatMap((b) => (b.type === "p" || b.type === "note" || b.type === "encadre" ? [b.text] : b.type === "ul" || b.type === "ol" ? b.items : [])),
		].join(" "),
	);
	for (const b of blocks) {
		if (b.type === "exergue" && !corpus.includes(plain(b.text))) {
			fail(file, `exergue absente du texte de l'article (elle doit le citer mot pour mot) : « ${b.text} ».`);
		}
	}
	const ids = blocks.flatMap((b) => (b.type === "h2" ? [b.id] : []));
	for (const id of ids) {
		if (!ID_RE.test(id)) fail(file, `id de h2 invalide (kebab-case attendu) : ${id}.`);
		if (RESERVED_IDS.includes(id)) fail(file, `id de h2 réservé : ${id}.`);
	}
	if (new Set(ids).size !== ids.length) fail(file, "les « id » des h2 doivent être uniques.");
	// Un visuel d'en-tête, et un seul.
	const visuels = (["hero", "heroIllus", "heroEcran"] as const).filter((k) => raw[k] !== undefined);
	if (visuels.length !== 1) {
		fail(
			file,
			visuels.length === 0
				? "un visuel d'en-tête est obligatoire : donnez « hero » (photo), « heroIllus » (illustration) ou « heroEcran » (maquette d'écran)."
				: `un seul visuel d'en-tête est permis, ${visuels.length} donnés (${visuels.join(", ")}).`,
		);
	}
	let heroEcran: Ecran | undefined;
	if (raw.heroEcran !== undefined) {
		if (!isObject(raw.heroEcran)) fail(file, "« heroEcran » doit être un objet.");
		if (raw.heroEcran.type !== undefined) fail(file, "« heroEcran.type » n'existe pas : une maquette d'en-tête n'a pas de « type ».");
		heroEcran = parseEcran(file, { ...raw.heroEcran, type: "ecran" }, "heroEcran");
	}
	const category = raw.category === undefined ? undefined : (oneOf(file, raw.category, "category", CATEGORIES.map((c) => c.slug)) as CategorySlug);
	return {
		slug,
		title: str(file, raw.title, "title"),
		description: str(file, raw.description, "description"),
		h1: str(file, raw.h1, "h1"),
		intro,
		...(raw.summary === undefined ? {} : { summary: strList(file, raw.summary, "summary") }),
		...(raw.audience === undefined ? {} : { audience: lim(file, raw.audience, "audience", AUDIENCE_MAX) }),
		...(raw.promise === undefined ? {} : { promise: lim(file, raw.promise, "promise", PROMISE_MAX) }),
		...(category ? { category } : {}),
		...(raw.cover === undefined ? {} : { cover: parsePhoto(file, raw.cover, "cover") }),
		published,
		updated,
		author: "Frédéric Mallet",
		readingMinutes: raw.readingMinutes,
		...(raw.hero === undefined ? {} : { hero: parsePhoto(file, raw.hero, "hero") }),
		...(raw.heroIllus === undefined ? {} : { heroIllus: parseIllusName(file, raw.heroIllus, "heroIllus") }),
		...(heroEcran ? { heroEcran } : {}),
		blocks,
		faq: raw.faq.map((item: unknown, i: number) => {
			if (!isObject(item)) fail(file, `« faq[${i}] » doit être un objet.`);
			return { q: str(file, item.q, `faq[${i}].q`), a: str(file, item.a, `faq[${i}].a`) };
		}),
		cta: {
			h2: str(file, cta.h2, "cta.h2"),
			text: str(file, cta.text, "cta.text"),
			label: str(file, cta.label, "cta.label"),
			href: ctaHref,
		},
	};
}

function readAll(): Guide[] {
	const dir = guidesDir();
	return fs
		.readdirSync(dir)
		.filter((f) => f.endsWith(".json"))
		.map((file) => {
			let raw: unknown;
			try {
				raw = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
			} catch (e) {
				return fail(file, `JSON illisible (${e instanceof Error ? e.message : String(e)}).`);
			}
			return parseGuide(file, raw);
		});
}

// Du plus récent au plus ancien.
export const getAllGuides = cache((): Guide[] => readAll().sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug)));

export function getGuide(slug: string): Guide | undefined {
	return getAllGuides().find((g) => g.slug === slug);
}

// « 2026-11-18 » devient « 18 novembre 2026 ».
export function formatDateFr(iso: string): string {
	return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

// « 2026-11-18 » devient « 18/11/2026 ».
export function formatDateNumFr(iso: string): string {
	if (!DATE_RE.test(iso)) throw new Error(`Date invalide (YYYY-MM-DD attendu) : ${iso}.`);
	const [y, m, d] = iso.split("-");
	return `${d}/${m}/${y}`;
}
