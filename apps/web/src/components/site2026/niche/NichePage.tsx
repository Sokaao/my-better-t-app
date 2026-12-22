import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/site2026/Shell";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbTrailLd, faqPageLd, graph } from "@/components/seo/schemas";
import type { Capture, NicheContent } from "./types";
import SuiviStagiaires from "./illus/SuiviStagiaires";
import VisiteMobile from "./illus/VisiteMobile";
import { PhotoCredit } from "@/components/site2026/guides/ArticleGuide";
import s from "./niche.module.css";
import g from "@/components/site2026/guides/guide.module.css";

// Écran de téléphone dans un cadre sobre, avec sa légende.
// caption absent : l'écran fait partie d'une rangée dont la légende est unique (figure englobante).
function Ecran({ capture, caption, sizes = "(min-width: 900px) 220px, 260px" }: { capture: Capture; caption?: string; sizes?: string }) {
	const Racine = caption === undefined ? "div" : "figure";
	return (
		<Racine className={s.shotFig}>
			<div className={s.shot}>
				<Image src={capture.src} alt={capture.alt} width={600} height={1299} sizes={sizes} className={s.shotImg} />
			</div>
			{caption !== undefined && <figcaption className={s.mention}>{caption}</figcaption>}
		</Racine>
	);
}

// Gabarit des pages métier (une page par niche), rendu côté serveur.
export default function NichePage({ content }: { content: NicheContent }) {
	const diagnostic = { pathname: "/diagnostic", query: { niche: content.niche } } as const;

	const captures = content.captures;
	const photo = content.heroPhoto;

	const fil = (
		<nav className={g.crumbs} aria-label="Fil d'Ariane">
			<Link href="/">Accueil</Link>
			<span aria-hidden="true">›</span>
			<Link href="/guides">Guides</Link>
		</nav>
	);

	return (
		<Shell>
			<JsonLd data={graph(breadcrumbTrailLd(`/${content.slug}`, [
				{ name: "Guides", path: "/guides" },
				{ name: content.breadcrumb, path: `/${content.slug}` },
			]), faqPageLd(`/${content.slug}`, content.faq))} />
			{photo ? (
				<section className={`hero ${g.heroLeft} ${g.articleHero}`}>
					<div className={`wrap narrow ${g.wide}`}>
						{fil}
						<p className="eyebrow">{content.eyebrow}</p>
						<h1 className={`h1 ${g.articleTitle}`}>{content.h1}</h1>
						<figure className={`${g.visuel} ${s.heroPhoto}`}>
							<div className={`${g.panneau} ${g.panneauPhoto} ${s.photoCadre}`}>
								<Image
									src={photo.src}
									width={photo.width}
									height={photo.height}
									alt={photo.alt}
									priority
									fetchPriority="high"
									sizes="(min-width: 1100px) 1120px, 100vw"
								/>
							</div>
							<figcaption className={g.credit}>
								<PhotoCredit credit={photo.credit} creditUrl={photo.creditUrl} unsplashUrl={photo.unsplashUrl} />
							</figcaption>
						</figure>
						<p className={s.heroIntro}>{content.intro}</p>
						<div className={`hero-cta ${s.heroCtaGauche}`}>
							<Link href={diagnostic} className="cta big">{content.cta.label}</Link>
						</div>
					</div>
				</section>
			) : (
				<section className="hero">
					<div className="wrap">
						{fil}
						<p className="eyebrow">{content.eyebrow}</p>
						<h1 className="h1">{content.h1}</h1>
						<p className="sub">{content.intro}</p>
						<div className="hero-cta">
							<Link href={diagnostic} className="cta big">{content.cta.label}</Link>
						</div>
					</div>
				</section>
			)}

			<section className={photo ? `sec ${s.secCoach} ${s.secCoachPremiere}` : "sec"}>
				<div className="wrap">
					<div className={content.illustrations?.hero === "suivi-stagiaires" ? `${s.split} ${s.splitStart}` : captures?.situations ? s.split : undefined}>
						{content.illustrations?.hero === "suivi-stagiaires" && (
							<div className={s.illusLeft}>
								<SuiviStagiaires />
							</div>
						)}
						<div>
							<div className="sec-head">
								<h2 className="h2">{content.situations.h2}</h2>
							</div>
							<ul className={s.points}>
								{content.situations.items.map((t) => (
									<li key={t}>{t}</li>
								))}
							</ul>
						</div>
						{captures?.situations && (
							<div className={s.aside}>
								<Ecran capture={captures.situations} caption={captures.caption} />
							</div>
						)}
					</div>
				</div>
			</section>

			<section className={photo ? `sec alt ${s.secCoach}` : "sec alt"}>
				<div className="wrap">
					<div className={content.illustrations?.tools || captures?.tools ? s.split : undefined}>
						<div>
							<div className="sec-head">
								<h2 className="h2">{content.tools.h2}</h2>
							</div>
							<p className="lead">{content.tools.intro}</p>
							<ul className={s.points}>
								{content.tools.links.map((t) => (
									<li key={t}>{t}</li>
								))}
							</ul>
						</div>
						{content.illustrations?.tools === "visite-mobile" && (
							<div className={s.aside}>
								<VisiteMobile />
							</div>
						)}
						{captures?.tools && (
							<div className={s.aside}>
								<Ecran capture={captures.tools} caption={captures.caption} />
							</div>
						)}
					</div>
				</div>
			</section>

			<section className={photo ? `sec ${s.secCoach}` : "sec"}>
				<div className="wrap">
					<div className="sec-head">
						<h2 className="h2">{content.beforeAfter.h2}</h2>
					</div>
					<ul className={s.rows}>
						{content.beforeAfter.rows.map((r) => (
							<li key={r.before} className={s.row}>
								<div className={s.cell}><b>{content.beforeAfter.labels?.before ?? "Avant"}</b>{r.before}</div>
								<div className={`${s.cell} ${s.after}`}><b>{content.beforeAfter.labels?.after ?? "Après"}</b>{r.after}</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={photo ? `sec alt ${s.secCoach}` : "sec alt"}>
				<div className="wrap">
					<div className="sec-head">
						<h2 className="h2">{content.caseStudy.h2}</h2>
					</div>
					<div className={s.case}>
						{content.caseStudy.paragraphs.map((p) => (
							<p key={p}>{p}</p>
						))}
						<p className={s.label}>{content.caseStudy.resultsLabel}</p>
						<ul className={s.points}>
							{content.caseStudy.results.map((t) => (
								<li key={t}>{t}</li>
							))}
						</ul>
						<p className={s.note}>{content.caseStudy.note}</p>
					</div>
					{captures?.caseStudy && captures.caseStudy.length > 0 && (
						<figure className={s.shotRowFig}>
							<div className={s.shotRow} tabIndex={0} role="region" aria-label="Écrans de l'espace">
								{captures.caseStudy.map((c) => (
									<Ecran key={c.src} capture={c} sizes="240px" />
								))}
							</div>
							<figcaption className={s.mention}>{captures.captionRow ?? captures.caption}</figcaption>
						</figure>
					)}
				</div>
			</section>

			<section className={photo ? `sec ${s.secCoach}` : "sec"}>
				<div className="wrap">
					<div className="sec-head">
						<h2 className="h2">Les questions qu'on me pose</h2>
					</div>
					<div className={s.faq}>
						{content.faq.map((q) => (
							<details key={q.q}>
								<summary>{q.q}</summary>
								<p>{q.a}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			<section className={photo ? `sec ${s.secCoach}` : "sec"}>
				<div className="wrap">
					<h2 className="h2">{content.cta.h2}</h2>
					<p className={`lead ${s.closingLead}`}>{content.cta.text}</p>
					<div className={s.actions}>
						<Link href={diagnostic} className="cta">{content.cta.label}</Link>
					</div>
					{content.zone !== false && (
						<p className={s.zone}>
							{content.zone?.text ?? "Je me déplace jusqu'à 2 h de route autour de Nîmes et je travaille en visio partout en France."}{" "}
							<Link href="/zone-intervention" className={s.textlink}>{content.zone?.linkLabel ?? "Voir ma zone d'intervention"}</Link>
						</p>
					)}
				</div>
			</section>
		</Shell>
	);
}
