import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/components/site2026/Shell";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbTrailLd, collectionPageLd, graph } from "@/components/seo/schemas";
import { FinalBand, Pills, Rows } from "@/components/site2026/guides/GuidesList";
import { getCategory, type CategorySlug } from "@/lib/guides";
import { getActiveCategories, itemsOfCategory, sansNbsp } from "@/lib/guides-list";
import s from "./guide.module.css";

// Page d'une catégorie, partagée par les dossiers statiques de src/app/guides/<slug>/.
// Une catégorie sans article répond 404 : elle n'est ni listée ni dans le plan du site, et paraît d'elle-même au premier guide publié.

export function categoryMetadata(slug: CategorySlug): Metadata {
	const cat = getCategory(slug);
	if (!cat) return {};
	const url = `/guides/${slug}`;
	return {
		title: { absolute: cat.seoTitle },
		description: cat.seoDescription,
		alternates: { canonical: url },
		openGraph: { title: cat.seoTitle, description: cat.seoDescription, url, siteName: "Synapsis", locale: "fr_FR", images: ["/opengraph-image"] },
		twitter: { card: "summary_large_image", title: cat.seoTitle, description: cat.seoDescription },
	};
}

export default function CategoryPage({ slug }: { slug: CategorySlug }) {
	const cat = getCategory(slug);
	const items = itemsOfCategory(slug);
	if (!cat || items.length === 0) notFound();
	const path = `/guides/${slug}`;

	return (
		<Shell>
			<JsonLd
				data={graph(
					breadcrumbTrailLd(path, [
						{ name: "Guides", path: "/guides" },
						{ name: cat.name, path },
					]),
					collectionPageLd(path, cat.seoTitle, cat.seoDescription, items.map((it) => ({ name: sansNbsp(it.title), path: it.href }))),
				)}
			/>
			<section className={`hero ${s.heroLeft} ${s.listeHero}`}>
				<div className={`wrap narrow ${s.wide}`}>
					<Link href="/guides" className={s.retour}>
						<span aria-hidden="true">‹</span> Tous les guides
					</Link>
					<p className="eyebrow">Catégorie</p>
					<h1 className={`h1 ${s.title}`}>{cat.name}</h1>
					<p className={`sub ${s.lead0}`}>{cat.lead}</p>
				</div>
			</section>
			<section className={`sec ${s.listeSec}`}>
				<div className={`wrap narrow ${s.wide}`}>
					<Pills categories={getActiveCategories()} current={slug} />
					<Rows items={items} prioritaire />
				</div>
			</section>
			<FinalBand />
		</Shell>
	);
}
