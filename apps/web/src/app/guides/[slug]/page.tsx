import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/site2026/Shell";
import JsonLd from "@/components/seo/JsonLd";
import { articleLd, breadcrumbTrailLd, faqPageLd, graph } from "@/components/seo/schemas";
import Inline from "@/components/site2026/guides/Inline";
import CopyButton from "@/components/site2026/guides/CopyButton";
import TocAside from "@/components/site2026/guides/TocAside";
import Illus from "@/components/site2026/guides/illus/Illus";
import Ecran from "@/components/site2026/guides/ecrans/Ecran";
import { AUDIENCE_DEFAUT, formatDateNumFr, getAllGuides, getGuide, type Block, type EncadreGenre } from "@/lib/guides";
import s from "@/components/site2026/guides/guide.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
	return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) return {};
	const url = `/guides/${guide.slug}`;
	return {
		title: { absolute: guide.title },
		description: guide.description,
		alternates: { canonical: url },
		openGraph: {
			type: "article",
			siteName: "Synapsis",
			locale: "fr_FR",
			// image : opengraph-image.tsx de ce dossier (une image par guide)
			title: guide.title,
			description: guide.description,
			url,
			publishedTime: guide.published,
			modifiedTime: guide.updated,
			authors: [guide.author],
		},
		// card répété : l'objet twitter d'une page remplace celui du layout en entier
		twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
	};
}

// Pictogrammes (traits, 24 px) des cartes et encadrés ; décoratifs, toujours masqués aux lecteurs d'écran.
const ICONES = {
	liste: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2",
	horloge: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",
	maj: "M20 11a8 8 0 00-14-4l-2 2M4 4v5h5M4 13a8 8 0 0014 4l2-2M20 20v-5h-5",
	ampoule: "M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0012 3z",
	coche: "M5 12l5 5L20 7",
	cadeau: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1-3-5-3-5-1s3 1 5 1zM12 7c1-3 5-3 5-1s-3 1-5 1z",
} as const;

function Icone({ nom }: { nom: keyof typeof ICONES }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
			<path d={ICONES[nom]} />
		</svg>
	);
}

const ENCADRES: Record<EncadreGenre, { titre: string; icone: keyof typeof ICONES }> = {
	retenir: { titre: "À retenir", icone: "coche" },
	astuce: { titre: "Astuce", icone: "ampoule" },
};

// Présentation de l'auteur en pied d'article (le nom vient du guide, la phrase est la même pour tous).
const AUTEUR_PRESENTATION = "Fondateur de Synapsis. J'aide les dirigeants de PME à relier leurs outils pour que rien ne se perde.";

// numero : rang du h2 dans l'article (décoratif, les ancres gardent leur id)
function BlockView({ block, numero }: { block: Block; numero: number }) {
	switch (block.type) {
		case "h2":
			return (
				<h2 id={block.id}>
					<span className={s.kick} aria-hidden="true">
						{String(numero).padStart(2, "0")}
					</span>
					{block.text}
				</h2>
			);
		case "encadre": {
			const { titre, icone } = ENCADRES[block.genre];
			return (
				<div className={block.genre === "astuce" ? `${s.encadre} ${s.astuce}` : s.encadre}>
					<span className={s.ico} aria-hidden="true">
						<Icone nom={icone} />
					</span>
					<b className={s.encadreT}>{titre}</b>
					<span>
						<Inline text={block.text} />
					</span>
				</div>
			);
		}
		case "h3":
			return <h3>{block.text}</h3>;
		case "p":
			return (
				<p>
					<Inline text={block.text} />
				</p>
			);
		case "ul":
		case "ol": {
			const List = block.type;
			return (
				<List className={s[block.type]}>
					{block.items.map((item, i) => (
						<li key={i}>
							<Inline text={item} />
						</li>
					))}
				</List>
			);
		}
		case "message":
			return (
				<div className={s.message}>
					<div className={s.messageHead}>
						<span className={s.messageLabel}>{block.label}</span>
						<CopyButton label={block.label} subject={block.subject} lines={block.lines} />
					</div>
					{block.subject && <p className={s.subject}>Objet : {block.subject}</p>}
					<div className={s.messageLines}>
						{block.lines.map((line, i) => (line === "" ? <span key={i} className={s.gap} /> : <p key={i}>{line}</p>))}
					</div>
				</div>
			);
		case "note":
			return (
				<p className={s.note}>
					<Inline text={block.text} />
				</p>
			);
		case "illus":
			return <Illus name={block.name} />;
		case "photo":
			return (
				<figure className={s.photo}>
					<Image
						src={block.src}
						width={block.width}
						height={block.height}
						alt={block.alt}
						sizes="(min-width: 1100px) 704px, 100vw"
					/>
					<figcaption>
						<PhotoCredit credit={block.credit} creditUrl={block.creditUrl} unsplashUrl={block.unsplashUrl} />
					</figcaption>
				</figure>
			);
		case "ecran":
			return <Ecran data={block} />;
		case "exergue":
			// répète une phrase du texte : masquée aux lecteurs d'écran pour ne pas la lire deux fois
			return (
				<p className={s.exergue} aria-hidden="true">
					{block.text}
				</p>
			);
	}
}

const UNSPLASH_SUFFIX = " / Unsplash";
const UTM = "?utm_source=synapsis&utm_medium=referral";

// « Photo : Prénom Nom / Unsplash » : seul le mot « Unsplash » est le lien vers la page de la photo (format de la maquette validée).
// Un autre format de crédit reste entièrement cliquable, comme avant.
function PhotoCredit({ credit, creditUrl, unsplashUrl }: { credit: string; creditUrl?: string; unsplashUrl?: string }) {
	// Photo Unsplash : « Photo : <Nom> sur Unsplash », profil et site avec les paramètres de suivi exigés par Unsplash.
	if (unsplashUrl && creditUrl) {
		return (
			<>
				Photo :{" "}
				<a href={`${creditUrl}${UTM}`} rel="noopener" target="_blank">
					{credit}
				</a>{" "}
				sur{" "}
				<a href={`${unsplashUrl}${UTM}`} rel="noopener" target="_blank">
					Unsplash
				</a>
			</>
		);
	}
	if (creditUrl && credit.endsWith(UNSPLASH_SUFFIX)) {
		return (
			<>
				{credit.slice(0, -UNSPLASH_SUFFIX.length)} /{" "}
				<a href={creditUrl} rel="noopener" target="_blank">
					Unsplash
				</a>
			</>
		);
	}
	return creditUrl ? (
		<a href={creditUrl} rel="noopener" target="_blank">
			{credit}
		</a>
	) : (
		<>{credit}</>
	);
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const guide = getGuide(slug);
	if (!guide) notFound();
	const path = `/guides/${guide.slug}`;
	const toc = guide.blocks.flatMap((b) => (b.type === "h2" ? [b] : []));
	const tocItems = [
		...toc.map((b) => ({ id: b.id, label: b.text })),
		...(guide.faq.length > 0 ? [{ id: "questions", label: "Questions fréquentes" }] : []),
	];
	const hero = guide.hero;
	// h2 numérotés 01, 02… d'après leur ordre (décoratif : les ancres gardent leur id)
	let nbH2 = 0;
	const numerotes = guide.blocks.map((block) => ({ block, numero: block.type === "h2" ? ++nbH2 : 0 }));

	return (
		<Shell>
			<JsonLd
				data={graph(
					breadcrumbTrailLd(path, [
						{ name: "Guides", path: "/guides" },
						{ name: guide.h1, path },
					]),
					articleLd(guide),
					faqPageLd(path, guide.faq),
				)}
			/>
			<section className={`hero ${s.heroLeft} ${s.articleHero}`}>
				<div className={`wrap narrow ${s.wide}`}>
					<nav className={s.crumbs} aria-label="Fil d&apos;Ariane">
						<Link href="/">Accueil</Link>
						<span aria-hidden="true">›</span>
						<Link href="/guides">Guides</Link>
					</nav>
					<h1 className={`h1 ${s.articleTitle}`}>{guide.h1}</h1>
					{hero && (
						<figure className={s.visuel}>
							<div className={`${s.panneau} ${s.panneauPhoto}`}>
								<Image
									src={hero.src}
									width={hero.width}
									height={hero.height}
									alt={hero.alt}
									priority
									sizes="(min-width: 1100px) 1120px, 100vw"
								/>
							</div>
							<figcaption className={s.credit}>
								<PhotoCredit credit={hero.credit} creditUrl={hero.creditUrl} unsplashUrl={hero.unsplashUrl} />
							</figcaption>
						</figure>
					)}
					{guide.heroIllus && (
						<div className={s.visuel}>
							<div className={s.panneau}>
								<Illus name={guide.heroIllus} />
							</div>
						</div>
					)}
					{guide.heroEcran && (
						<div className={s.visuel}>
							<div className={s.panneau}>
								<Ecran data={guide.heroEcran} />
							</div>
						</div>
					)}
					<p className={s.infoLigne}>
						<span>
							<Icone nom="horloge" />
							{guide.readingMinutes} min de lecture
						</span>
						<span>
							<Icone nom="maj" />
							Mis à jour le {formatDateNumFr(guide.updated)}
						</span>
					</p>
					{guide.summary && (
						<section className={guide.promise ? `${s.bref} ${s.brefDeux}` : s.bref} aria-labelledby="en-bref">
							<div className={s.brefTete}>
								<span className={s.brefIcone} aria-hidden="true">
									<Icone nom="liste" />
								</span>
								<div>
									<h2 className={s.brefTitre} id="en-bref">
										En bref
									</h2>
									<p className={s.brefPublic}>{guide.audience ?? AUDIENCE_DEFAUT}</p>
								</div>
							</div>
							<ul className={s.ul}>
								{guide.summary.map((item) => (
									<li key={item}>
										<Inline text={item} />
									</li>
								))}
							</ul>
							{guide.promise && (
								<div className={s.obtenir}>
									<small>
										<span className={s.ico} aria-hidden="true">
											<Icone nom="cadeau" />
										</span>
										Ce que vous allez obtenir
									</small>
									<p>{guide.promise}</p>
								</div>
							)}
						</section>
					)}
					{tocItems.length > 0 && (
						<details className={s.tocMob}>
							<summary>Dans ce guide</summary>
							<nav aria-label="Sommaire">
								<ol>
									{tocItems.map((it) => (
										<li key={it.id}>
											<a href={`#${it.id}`}>{it.label}</a>
										</li>
									))}
								</ol>
							</nav>
						</details>
					)}
				</div>
			</section>

			<section className={`sec ${s.bodySec}`}>
				<div className={`wrap narrow ${s.wide} ${s.bodyGrid}`}>
					<div className={s.body}>
						{guide.intro.map((p) => (
							<p key={p} className={s.accroche}>
								<Inline text={p} />
							</p>
						))}
						{numerotes.map(({ block, numero }, i) => (
							<BlockView key={i} block={block} numero={numero} />
						))}
						<div className={s.auteur}>
							<span className={s.avatar} aria-hidden="true">
								{guide.author.charAt(0)}
							</span>
							<p>
								<b>{guide.author}</b>
								{AUTEUR_PRESENTATION}
							</p>
						</div>
					</div>
					<aside className={s.aside}>
						{tocItems.length > 0 && <TocAside items={tocItems} />}
						<div className={s.asideCard}>
							<p className={s.asideCardTitle}>Diagnostic gratuit</p>
							<p>Repérez où l&apos;information se perd entre vos outils. Gratuit, en quelques minutes.</p>
							<Link href={guide.cta.href as never} className="cta">
								{guide.cta.label}
							</Link>
						</div>
					</aside>
				</div>
			</section>

			{guide.faq.length > 0 && (
				<section className="sec alt">
					<div className={`wrap narrow ${s.wide} ${s.faqGrid}`}>
						<div className={`sec-head ${s.faqHead}`}>
							<h2 className="h2" id="questions">Questions fréquentes</h2>
						</div>
						<div className={s.faq}>
							{guide.faq.map((item) => (
								<details key={item.q}>
									<summary>{item.q}</summary>
									<p>{item.a}</p>
								</details>
							))}
						</div>
					</div>
				</section>
			)}

			<section className="sec">
				<div className={`wrap narrow ${s.wide}`}>
					<div className={s.finCarte}>
						<div>
							<h2 className="h2">{guide.cta.h2}</h2>
							<p>
								<Inline text={guide.cta.text} />
							</p>
							<p className={s.petit}>Gratuit · 3 minutes · 30 minutes en visio</p>
						</div>
						<div className={s.finAction}>
							<Link href={guide.cta.href as never} className="cta big">
								{guide.cta.label}
							</Link>
						</div>
					</div>
				</div>
			</section>
		</Shell>
	);
}
