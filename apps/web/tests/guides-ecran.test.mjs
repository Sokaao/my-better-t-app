// Validation des blocs « ecran » de lib/guides.ts. Lancer : npm test (dans apps/web). Node lit le TypeScript directement.
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { parseGuide, typoFr } from "../src/lib/guides.ts";

const base = JSON.parse(fs.readFileSync(new URL("../content/guides/relance-devis-sans-reponse.json", import.meta.url), "utf8"));
const FILE = `${base.slug}.json`;

const modeles = {
	relance: { type: "ecran", modele: "relance", canal: "whatsapp", destinataire: "Mme Garnier", message: "Bonjour,\nje reviens vers vous.", statut: "À valider" },
	suivi: {
		type: "ecran",
		modele: "suivi",
		titre: "Devis en attente",
		etiquette: "Artisan",
		lignes: [1, 2, 3].map((n) => ({ nom: `Client ${n}`, detail: "Chantier", montant: "1 000 €", statut: "Envoyé", ton: "attente" })),
		pied: { libelle: "En attente", valeur: "3 000 €" },
	},
	whatsapp: {
		type: "ecran",
		modele: "whatsapp",
		contact: "M. Perrin",
		sous_titre: "Terrasse",
		messages: [
			{ de: "moi", texte: "Bonjour", heure: "09:12" },
			{ de: "client", texte: "Merci", heure: "11:40" },
		],
	},
	devis: {
		type: "ecran",
		modele: "devis",
		document: "devis",
		numero: "2026-014",
		client: "Mme Garnier",
		date: "12/11/2026",
		echeance_libelle: "Valable jusqu'au",
		echeance: "12/12/2026",
		lignes: [
			{ libelle: "Main d'œuvre", montant: "1 000 €" },
			{ libelle: "Fournitures", montant: "500 €" },
		],
		total: "1 500 €",
		statut: "Envoyé",
		ton: "attente",
	},
};

const avec = (bloc) => parseGuide(FILE, { ...base, blocks: [...base.blocks, bloc] });
const clone = (m) => structuredClone(modeles[m]);

test("le guide existant passe toujours", () => {
	assert.doesNotThrow(() => parseGuide(FILE, base));
});

for (const m of Object.keys(modeles)) {
	test(`modèle ${m} valide`, () => {
		assert.doesNotThrow(() => avec(clone(m)));
	});
	test(`modèle ${m} : champ inconnu refusé`, () => {
		assert.throws(() => avec({ ...clone(m), mention: "" }), /inconnu/);
	});
}

test("modèle inconnu refusé", () => assert.throws(() => avec({ type: "ecran", modele: "agenda" }), /modele/));
test("message de relance trop long", () => assert.throws(() => avec({ ...clone("relance"), message: "a".repeat(301) }), /300/));
test("message de relance : plus de 5 lignes", () => assert.throws(() => avec({ ...clone("relance"), message: "a\nb\nc\nd\ne\nf" }), /5 lignes/));
test("relance par email sans objet", () => assert.throws(() => avec({ ...clone("relance"), canal: "email" }), /objet/));
test("suivi : 2 lignes de trop peu", () => {
	const e = clone("suivi");
	e.lignes.pop();
	assert.throws(() => avec(e), /3 à 5/);
});
test("suivi : 6 lignes de trop", () => {
	const e = clone("suivi");
	e.lignes.push(...e.lignes.slice(0, 3));
	assert.throws(() => avec(e), /3 à 5/);
});
test("suivi : ton inconnu", () => {
	const e = clone("suivi");
	e.lignes[0].ton = "rouge";
	assert.throws(() => avec(e), /ton/);
});
test("whatsapp : heure mal formée", () => {
	const e = clone("whatsapp");
	e.messages[0].heure = "9h12";
	assert.throws(() => avec(e), /HH:MM/);
});
test("whatsapp : un seul message", () => {
	const e = clone("whatsapp");
	e.messages.pop();
	assert.throws(() => avec(e), /2 à 5/);
});
test("devis : date mal formée", () => assert.throws(() => avec({ ...clone("devis"), date: "2026-11-12" }), /JJ\/MM\/AAAA/));
test("devis : numéro trop long", () => assert.throws(() => avec({ ...clone("devis"), numero: "1".repeat(13) }), /12/));

test("typographie française : espaces insécables", () => {
	assert.equal(typoFr("Une question ? Oui !"), "Une question\u202f? Oui\u202f!");
	assert.equal(typoFr("Note : ok ; fin"), "Note\u202f: ok\u202f; fin");
	assert.equal(typoFr("Dites « bonjour »."), "Dites «\u202fbonjour\u202f».");
	assert.equal(typoFr("« bonjour »"), "«\u202fbonjour\u202f»");
	assert.equal(typoFr("4 280 € à 18 h, 9 jours, 30 %"), "4\u00a0280\u00a0€ à 18\u00a0h, 9\u00a0jours, 30\u00a0%");
	assert.equal(typoFr("9 j de retard"), "9\u00a0j de retard");
	assert.equal(typoFr("3 heures"), "3 heures");
	assert.equal(typoFr("09:12"), "09:12");
});

test("la normalisation s'applique aux textes de la maquette, pas aux heures", () => {
	const g = avec({ ...clone("relance"), message: "Avez-vous vu le devis de 4 280 € ?", statut: "Relancé : 9 jours" });
	const b = g.blocks.at(-1);
	assert.equal(b.message, "Avez-vous vu le devis de 4\u00a0280\u00a0€\u202f?");
	assert.equal(b.statut, "Relancé\u202f: 9\u00a0jours");
});
