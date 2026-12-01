// Mise en page des guides : visuel d'en-tête obligatoire, « En bref » (audience, promesse), encadrés, date JJ/MM/AAAA.
// Lancer : npm test (dans apps/web). Node lit le TypeScript directement.
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { formatDateNumFr, parseGuide } from "../src/lib/guides.ts";

const base = JSON.parse(fs.readFileSync(new URL("../content/guides/relance-devis-sans-reponse.json", import.meta.url), "utf8"));
const FILE = `${base.slug}.json`;

const ecran = { modele: "relance", canal: "whatsapp", destinataire: "Mme Garnier", message: "Bonjour,\nje reviens vers vous.", statut: "À valider" };
const photo = { src: "/images/guides/exemple.jpg", alt: "Exemple", width: 1200, height: 800, credit: "Photo : Test / Unsplash" };

// Le guide de référence, sans son visuel d'en-tête
const { hero: _h, heroIllus: _i, heroEcran: _e, ...sansVisuel } = base;
const avec = (extra) => parseGuide(FILE, { ...sansVisuel, ...extra });

test("le guide existant passe toujours", () => {
	assert.doesNotThrow(() => parseGuide(FILE, base));
});

test("visuel d'en-tête : aucun refusé", () => {
	assert.throws(() => avec({}), /visuel d'en-tête est obligatoire/);
});

test("visuel d'en-tête : illustration seule acceptée", () => {
	assert.equal(avec({ heroIllus: "hero-devis" }).heroIllus, "hero-devis");
});

test("visuel d'en-tête : maquette d'écran acceptée", () => {
	const g = avec({ heroEcran: ecran });
	assert.equal(g.heroEcran?.type, "ecran");
	assert.equal(g.heroEcran?.modele, "relance");
});

test("visuel d'en-tête : deux visuels refusés", () => {
	assert.throws(() => avec({ heroIllus: "hero-devis", heroEcran: ecran }), /un seul visuel/);
	assert.throws(() => avec({ heroIllus: "hero-devis", hero: photo }), /un seul visuel/);
});

test("maquette d'en-tête : mêmes règles qu'un bloc ecran", () => {
	assert.throws(() => avec({ heroEcran: { ...ecran, message: "a".repeat(301) } }), /300/);
	assert.throws(() => avec({ heroEcran: { ...ecran, mention: "" } }), /inconnu/);
	assert.throws(() => avec({ heroEcran: { ...ecran, modele: "agenda" } }), /modele/);
});

test("maquette d'en-tête : pas de champ « type »", () => {
	assert.throws(() => avec({ heroEcran: { type: "ecran", ...ecran } }), /type/);
});

test("audience : 80 caractères au plus", () => {
	assert.equal(avec({ heroIllus: "hero-devis", audience: "a".repeat(80) }).audience?.length, 80);
	assert.throws(() => avec({ heroIllus: "hero-devis", audience: "a".repeat(81) }), /80/);
});

test("promesse : 160 caractères au plus", () => {
	assert.equal(avec({ heroIllus: "hero-devis", promise: "a".repeat(160) }).promise?.length, 160);
	assert.throws(() => avec({ heroIllus: "hero-devis", promise: "a".repeat(161) }), /160/);
});

test("audience et promesse sont facultatives et non vides", () => {
	const g = avec({ heroIllus: "hero-devis" });
	assert.equal(g.audience, undefined);
	assert.equal(g.promise, undefined);
	assert.throws(() => avec({ heroIllus: "hero-devis", promise: " " }), /promise/);
});

const encadre = (b) => parseGuide(FILE, { ...base, blocks: [...base.blocks, b] });

test("encadré : genres retenir et astuce acceptés", () => {
	for (const genre of ["retenir", "astuce"]) {
		const g = encadre({ type: "encadre", genre, text: "Une **idée** à garder." });
		assert.equal(g.blocks.at(-1).genre, genre);
	}
});

test("encadré : genre inconnu ou absent refusé", () => {
	assert.throws(() => encadre({ type: "encadre", genre: "attention", text: "x" }), /genre/);
	assert.throws(() => encadre({ type: "encadre", text: "x" }), /genre/);
});

test("encadré : texte obligatoire, champ inconnu refusé", () => {
	assert.throws(() => encadre({ type: "encadre", genre: "retenir", text: "" }), /text/);
	assert.throws(() => encadre({ type: "encadre", genre: "retenir", text: "x", titre: "y" }), /inconnu/);
});

test("date au format JJ/MM/AAAA", () => {
	assert.equal(formatDateNumFr("2026-11-18"), "18/11/2026");
	assert.equal(formatDateNumFr("2026-01-05"), "05/01/2026");
	assert.throws(() => formatDateNumFr("18/11/2026"), /YYYY-MM-DD/);
});
