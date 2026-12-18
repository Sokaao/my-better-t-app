import type { Metadata } from "next";
import Shell from "@/components/site2026/Shell";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbLd, collectionPageLd, graph } from "@/components/seo/schemas";
import { Featured, FinalBand, Pills, Rows } from "@/components/site2026/guides/GuidesList";
import { getActiveCategories, getListItems, sansNbsp } from "@/lib/guides-list";
import s from "@/components/site2026/guides/guide.module.css";

const TITLE = "Guides pratiques pour dirigeants de PME | Synapsis";
const DESCRIPTION = "Relances, double saisie, outils qui ne se parlent pas : des méthodes concrètes et des modèles prêts à l'emploi pour les PME.";

export const metadata: Metadata = {
	title: { absolute: TITLE },
	description: DESCRIPTION,
	alternates: { canonical: "/guides" },
	openGraph: { title: TITLE, description: DESCRIPTION, url: "/guides", siteName: "Synapsis", locale: "fr_FR", images: ["/opengraph-image"] },
	twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function GuidesPage() {
	const items = getListItems();
	// À la une : le guide le plus récent (la liste est triée par date, la page métier sans date ferme la marche).
	const une = items.find((it) => it.date);
	const autres = items.filter((it) => it !== une);

	return (
		<Shell>
			<JsonLd
				data={graph(
					breadcrumbLd("Guides", "/guides"),
					collectionPageLd("/guides", TITLE, DESCRIPTION, items.map((it) => ({ name: sansNbsp(it.title), path: it.href }))),
				)}
			/>
			<section className={`hero ${s.heroLeft} ${s.listeHero}`}>
				<div className={`wrap narrow ${s.wide}`}>
					<p className="eyebrow">Guides</p>
					<h1 className={`h1 ${s.title}`}>Guides pratiques</h1>
					<p className={`sub ${s.lead0}`}>
						Des méthodes concrètes, écrites pour les dirigeants de PME, avec des modèles que vous pouvez copier dès aujourd'hui.
					</p>
				</div>
			</section>

			<section className={`sec ${s.listeSec}`}>
				<div className={`wrap narrow ${s.wide}`}>
					<Pills categories={getActiveCategories()} />
					{une && <Featured item={une} />}
					<Rows items={autres} />
				</div>
			</section>
			<FinalBand />
		</Shell>
	);
}
