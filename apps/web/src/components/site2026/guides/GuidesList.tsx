import Image from "next/image";
import Link from "next/link";
import { CTA_HREF, CTA_LABEL } from "@/components/site2026/cta";
import { formatDateFr, getCategory, type Photo } from "@/lib/guides";
import type { ListItem } from "@/lib/guides-list";
import s from "./guide.module.css";

// Éléments communs aux pages de liste : /guides et pages de catégorie. Composants serveur.

const UTM = "?utm_source=synapsis&utm_medium=referral";

// Crédit discret sous la vignette. Photo Unsplash : « Photo : Nom sur Unsplash », profil et page de la photo avec les paramètres de suivi.
function Credit({ cover }: { cover: Photo }) {
	return (
		<p className={s.vCredit}>
			{cover.creditUrl && cover.unsplashUrl ? (
				<>
					Photo :{" "}
					<a href={`${cover.creditUrl}${UTM}`} rel="noopener" target="_blank">
						{cover.credit}
					</a>{" "}
					sur{" "}
					<a href={`${cover.unsplashUrl}${UTM}`} rel="noopener" target="_blank">
						Unsplash
					</a>
				</>
			) : cover.creditUrl ? (
				<a href={cover.creditUrl} rel="noopener" target="_blank">
					{cover.credit}
				</a>
			) : (
				cover.credit
			)}
		</p>
	);
}

// Pictogrammes des vignettes de remplacement (traits, 64 px) : un par catégorie, un neutre pour un guide sans catégorie.
const PICTOS: Record<string, string> = {
	"devis-et-factures": "M18 8h20l10 10v38H18zM38 8v10h10M24 30h20M24 38h20M24 46h12",
	"organisation-et-outils": "M32 18L14 46M32 18l18 28M14 46h36M32 18m-7 0a7 7 0 1014 0 7 7 0 10-14 0M14 46m-7 0a7 7 0 1014 0 7 7 0 10-14 0M50 46m-7 0a7 7 0 1014 0 7 7 0 10-14 0",
	"coachs-sportifs": "M6 32h6M52 32h6M12 22v20M18 16v32M46 16v32M52 22v20M18 32h28",
	formation: "M8 14h48v30H8zM17 24h30M17 32h18M44 44l4 12-6-3-6 3 4-12",
	neutre: "M32 18c-5-4-13-6-22-6v36c9 0 17 2 22 6 5-4 13-6 22-6V12c-9 0-17 2-22 6zM32 18v36",
};

// Vignette : la photo de liste, sinon un fond aux couleurs de la catégorie avec un pictogramme et son nom (décoratif :
// la catégorie est déjà dite dans l'entrée). Même cadre 3 / 2 dans les deux cas, donc aucun décalage de mise en page.
function Vignette({ item, sizes, priority = false, grande = false }: { item: ListItem; sizes: string; priority?: boolean; grande?: boolean }) {
	const cadre = grande ? `${s.vignette} ${s.vignetteGrande}` : s.vignette;
	if (item.cover) {
		return (
			<div className={cadre}>
				<Image src={item.cover.src} alt={item.cover.alt} fill sizes={sizes} priority={priority} loading={priority ? undefined : "lazy"} />
			</div>
		);
	}
	const cat = item.category ? getCategory(item.category) : undefined;
	const cle = cat ? cat.slug : "neutre";
	return (
		<div className={`${cadre} ${s.repli} ${s[`repli_${cle}`] ?? s.repli_neutre}`} aria-hidden="true">
			<svg viewBox="0 0 64 64" width="64" height="64" focusable="false">
				<path d={PICTOS[cle]} />
			</svg>
			<span>{cat ? cat.name : "Guide"}</span>
		</div>
	);
}

function Meta({ item, lecture = false }: { item: ListItem; lecture?: boolean }) {
	const cat = item.category ? getCategory(item.category) : undefined;
	return (
		<p className={s.meta}>
			{cat && <span className={s.metaCat}>{cat.name}</span>}
			<span>{item.date ? formatDateFr(item.date) : "Guide métier"}</span>
			{lecture && item.readingMinutes && <span>{item.readingMinutes} min de lecture</span>}
		</p>
	);
}

// Rangée de pastilles : « Tous » puis les catégories qui ont des articles. current : slug de la catégorie courante, absent sur /guides.
export function Pills({ categories, current }: { categories: { slug: string; name: string; count: number }[]; current?: string }) {
	return (
		<nav className={s.pills} aria-label="Catégories de guides">
			<ul>
				<li>
					<Link href="/guides" aria-current={current ? undefined : "page"}>
						Tous
					</Link>
				</li>
				{categories.map((c) => (
					<li key={c.slug}>
						<Link href={`/guides/${c.slug}` as never} aria-current={current === c.slug ? "page" : undefined}>
							{c.name}{" "}
							<span className={s.pillCount} aria-hidden="true">
								{c.count}
							</span>
							<span className={s.sr}>
								, {c.count} {c.count > 1 ? "guides" : "guide"}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}

// Article à la une : seule la photo de cette carte est prioritaire.
export function Featured({ item }: { item: ListItem }) {
	return (
		<article className={s.une}>
			<div className={s.uneMedia}>
				<Vignette item={item} grande priority sizes="(min-width: 1100px) 640px, (min-width: 720px) 90vw, 100vw" />
			</div>
			<div className={s.uneTexte}>
				<Meta item={item} lecture />
				<h2>
					<Link href={item.href as never} className={s.lien}>
						{item.title}
					</Link>
				</h2>
				<p>{item.sentence}</p>
			</div>
			{item.cover && (
				<div className={s.uneCredit}>
					<Credit cover={item.cover} />
				</div>
			)}
		</article>
	);
}

// prioritaire : la première vignette est chargée sans attendre (pages sans article à la une).
export function Rows({ items, prioritaire = false }: { items: ListItem[]; prioritaire?: boolean }) {
	return (
		<ul className={s.liste}>
			{items.map((it, i) => (
				<li key={it.href} className={s.ligne}>
					<div className={s.ligneMedia}>
						<Vignette item={it} priority={prioritaire && i === 0} sizes="(min-width: 720px) 280px, 112px" />
					</div>
					<div className={s.ligneTexte}>
						<Meta item={it} />
						<h2>
							<Link href={it.href as never} className={s.lien}>
								{it.title}
							</Link>
						</h2>
						<p>{it.sentence}</p>
					</div>
					{it.cover && (
						<div className={s.ligneCredit}>
							<Credit cover={it.cover} />
						</div>
					)}
				</li>
			))}
		</ul>
	);
}

// Appel final : même carte sombre que la fin d'un guide, formule de la section finale de l'accueil.
export function FinalBand() {
	return (
		<section className={`sec ${s.finListe}`}>
			<div className={`wrap narrow ${s.wide}`}>
				<div className={s.finCarte}>
					<div>
						<h2 className="h2">Vos outils se parlent. Vous décidez.</h2>
						<p>Quelques minutes pour voir où ça coince chez vous. Puis 30 minutes ensemble, et un plan complet.</p>
						<p className={s.petit}>Gratuit · 3 minutes · 30 minutes en visio</p>
					</div>
					<div className={s.finAction}>
						<Link href={CTA_HREF} className="cta big">
							{CTA_LABEL}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
