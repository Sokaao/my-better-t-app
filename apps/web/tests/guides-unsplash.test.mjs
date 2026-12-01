// Photos Unsplash des guides (lib/guides.ts). Lancer : npm test (dans apps/web).
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { parseGuide } from "../src/lib/guides.ts";

const base = JSON.parse(fs.readFileSync(new URL("../content/guides/relance-devis-sans-reponse.json", import.meta.url), "utf8"));
const FILE = `${base.slug}.json`;

const unsplash = {
	src: "https://images.unsplash.com/photo-1234567890-abcdef?w=1600&q=80",
	alt: "Un artisan au travail",
	width: 1600,
	height: 1067,
	credit: "Jeanne Dupont",
	creditUrl: "https://unsplash.com/@jeannedupont",
	unsplashUrl: "https://unsplash.com/photos/abc123XYZ",
};

function avec(hero) {
	const { heroIllus, heroEcran, hero: _h, ...reste } = base;
	return { ...reste, hero };
}

test("photo Unsplash complète : acceptée", () => {
	const g = parseGuide(FILE, avec(unsplash));
	assert.equal(g.hero.src, unsplash.src);
	assert.equal(g.hero.unsplashUrl, unsplash.unsplashUrl);
	assert.equal(g.hero.credit, "Jeanne Dupont");
});

test("photo Unsplash sans unsplashUrl : refusée", () => {
	const { unsplashUrl, ...sans } = unsplash;
	assert.throws(() => parseGuide(FILE, avec(sans)), /unsplashUrl/);
});

test("photo Unsplash sans creditUrl, ou avec un creditUrl invalide : refusée", () => {
	const { creditUrl, ...sans } = unsplash;
	assert.throws(() => parseGuide(FILE, avec(sans)), /creditUrl/);
	assert.throws(() => parseGuide(FILE, avec({ ...unsplash, creditUrl: "https://exemple.fr/@jeanne" })), /creditUrl/);
	assert.throws(() => parseGuide(FILE, avec({ ...unsplash, creditUrl: "http://unsplash.com/@jeanne" })), /creditUrl/);
});

test("photo Unsplash : crédit trop long refusé", () => {
	assert.throws(() => parseGuide(FILE, avec({ ...unsplash, credit: "A".repeat(81) })), /credit/);
});

test("domaine autre que images.unsplash.com : refusé", () => {
	for (const src of ["https://exemple.fr/photo.jpg", "https://images.unsplash.com.evil.fr/p.jpg", "http://images.unsplash.com/p.jpg"]) {
		assert.throws(() => parseGuide(FILE, avec({ ...unsplash, src })), /src/);
	}
});

test("photo locale : toujours acceptée, unsplashUrl interdit", () => {
	// Aucune photo locale n'est versionnée : on en pose une temporaire, retirée à la fin du test.
	const dir = new URL("../public/images/guides/", import.meta.url);
	const creeDossier = !fs.existsSync(dir);
	fs.mkdirSync(dir, { recursive: true });
	const fichier = new URL("test-unsplash-temporaire.jpg", dir);
	fs.writeFileSync(fichier, "");
	try {
		const hero = { src: "/images/guides/test-unsplash-temporaire.jpg", alt: "Photo", width: 800, height: 600, credit: "Photo : Fred" };
		assert.equal(parseGuide(FILE, avec(hero)).hero.src, hero.src);
		assert.throws(() => parseGuide(FILE, avec({ ...hero, unsplashUrl: unsplash.unsplashUrl })), /unsplashUrl/);
	} finally {
		fs.unlinkSync(fichier);
		if (creeDossier) fs.rmSync(dir, { recursive: true, force: true });
	}
});
