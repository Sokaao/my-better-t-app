import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Shell from "@/components/site2026/Shell";
import { CONTACT } from "@/lib/contact";
import s from "./merci-signature.module.css";

// Page d'arrivée après la signature d'un devis sur Documenso. Elle est la même pour
// tous les clients : aucun nom ni montant ne transite par l'URL. Hors index, hors
// sitemap, hors menu. Sur le nouvel habillage (refonte 2026), sans le bouton
// « Faire mon diagnostic » : le client vient de signer.
export const metadata: Metadata = {
	title: "Signature reçue",
	robots: { index: false, follow: false },
	alternates: {
		canonical: "/merci-signature",
	},
};

const CADRAGE_URL = "https://cal.com/synapsis/cadrage";

// L'état du projet au moment où le client arrive. Une seule ligne est faite, la
// signature ; les autres disent ce qui vient, dans l'ordre.
// La facture d'acompte part automatiquement à la signature (n8n), et le projet ne
// démarre qu'à sa réception : c'est l'action que toute la page pousse.
const ETAT: { name: string; sub: string; state: "ok" | "wait" | "idle"; tag: string }[] = [
	{ name: "Devis signé", sub: "Reçu à l'instant", state: "ok", tag: "Fait" },
	{ name: "Acompte de 30 %", sub: "Facture et lien de paiement par email", state: "wait", tag: "À régler" },
	{ name: "Réunion de cadrage", sub: "45 minutes, dans la semaine", state: "wait", tag: "À réserver" },
	{ name: "Construction", sub: "Démarre à réception de l'acompte", state: "idle", tag: "Ensuite" },
];

// Une étape franchie sur quatre : cercle de rayon 34 (circonférence 213,6), 3/4 de trait masqué.
const RING_OFFSET = 160.2;

const SUITE: { n: string; title: string; lead: string; when: string }[] = [
	{
		n: "01",
		title: "Réglez votre acompte",
		lead: "Votre facture d'acompte (30 % du montant) arrive par email dans les minutes qui suivent, avec le lien de paiement et les prochaines étapes de votre projet.",
		when: "Maintenant",
	},
	{
		n: "02",
		title: "La réunion de cadrage",
		lead: "45 minutes pour valider ensemble le fonctionnement attendu. Le lien de réservation est aussi dans l'email.",
		when: "Dans la semaine",
	},
	{
		n: "03",
		title: "La construction",
		lead: "Elle démarre à réception de l'acompte. Je construis votre solution, et vous suivez son avancement dans votre espace client.",
		when: "Ensuite",
	},
];

const STATE_CLASS = { ok: s.tagOk, wait: s.tagWait, idle: s.tagIdle } as const;
const DOT_CLASS = { ok: s.dotOk, wait: s.dotWait, idle: s.dotIdle } as const;

export default function MerciSignature() {
	return (
		<Shell hideCta>
			{/* ══ CONFIRMATION ══ */}
			<section className={s.hero}>
				<div className="wrap">
					<p className={`eyebrow ${s.in}`}>Devis signé</p>
					<h1 className={`${s.title} ${s.in} ${s.in1}`}>
						Merci, votre signature a bien été{" "}
						<span className={s.hl}>
							reçue
							<svg viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden="true">
								<path d="M4,9 C80,3 240,3 316,8" pathLength={1} />
							</svg>
						</span>
						.
					</h1>

					<div className={s.heroGrid}>
						<div className={s.mechanism}>
							<p className={s.mechanismLead}>Dernière étape : votre acompte.</p>
							<ul className={s.mechanismList}>
								<li>votre facture d&apos;acompte (30 % du montant) arrive par email dans les minutes qui suivent</li>
								<li>elle contient le lien de paiement</li>
								<li>votre projet démarre dès sa réception</li>
							</ul>
							<p className={s.mechanismEnd}>Vérifiez votre boîte mail dès maintenant.</p>
							<p className={s.mechanismSoft}>
								Rien reçu d&apos;ici quelques minutes ? Regardez dans vos courriers indésirables.
							</p>

							<div className={s.actions}>
								<a
									href={CADRAGE_URL}
									target="_blank"
									rel="noopener noreferrer"
									aria-label="Réserver la réunion de cadrage (nouvel onglet)"
									className={`${s.btn} ${s.btnPrimary}`}
								>
									<span>
										Réserver la réunion de <span className={s.nowrap}>cadrage&nbsp;<span aria-hidden="true">→</span></span>
									</span>
								</a>
							</div>
							<p className={s.note}>
								45 minutes, dans la semaine · <b>le lien est aussi dans l&apos;email</b>
							</p>
						</div>

						<div className={`${s.panel} ${s.in} ${s.in3}`}>
							<div className={s.panelHead}>
								<h2 className={s.panelTitle}>Votre projet</h2>
								<span className={s.panelDate}>Aujourd&apos;hui</span>
							</div>
							<div className={s.gauge}>
								<div className={s.ring}>
									<svg viewBox="0 0 80 80" aria-hidden="true">
										<circle className={s.ringTrack} cx="40" cy="40" r="34" />
										<circle
											className={s.ringValue}
											cx="40"
											cy="40"
											r="34"
											style={{ strokeDashoffset: RING_OFFSET }}
										/>
									</svg>
									<span className={s.ringLabel}>1/4</span>
								</div>
								<div className={s.gaugeText}>
									<span className={s.gaugeBig}>Projet lancé</span>
									<span className={s.gaugeSmall}>
										Signature reçue.
										<br />
										Prochaine étape : régler votre acompte.
									</span>
								</div>
							</div>
							<ul className={s.rows}>
								{ETAT.map((e) => (
									<li key={e.name} className={s.row}>
										<span className={`${s.dot} ${DOT_CLASS[e.state]}`} aria-hidden="true" />
										<span className={s.rowName}>
											{e.name}
											<span className={s.rowSub}>{e.sub}</span>
										</span>
										<span className={`${s.tag} ${STATE_CLASS[e.state]}`}>{e.tag}</span>
									</li>
								))}
							</ul>
							<p className={s.panelFoot}>Le suivi continue dans votre espace client</p>
						</div>
					</div>
				</div>
			</section>

			{/* ══ LA SUITE ══ */}
			<section className={`${s.block} ${s.blockAlt}`} id="suite">
				<div className="wrap">
					<p className="eyebrow">Les trois prochaines étapes</p>
					<h2 className={s.h2}>Ce qui va se passer, et quand.</h2>

					<ol className={s.steps}>
						{SUITE.map((p) => (
							<li key={p.n} className={s.step}>
								<span className={s.stepNum} aria-hidden="true">
									{p.n}
								</span>
								<h3 className={s.stepTitle}>{p.title}</h3>
								<p className={s.stepLead}>{p.lead}</p>
								<span className={s.stepWhen}>{p.when}</span>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* ══ UNE QUESTION ? ══ La note signée de l'accueil : le visage et le numéro direct. */}
			<section className={s.block}>
				<div className="wrap">
					<p className="eyebrow">Une question ?</p>
					<h2 className={s.h2}>Vous m&apos;avez en direct.</h2>

					<div className={s.founder}>
						<div className={s.founderAside}>
							<Image
								className={s.founderPhoto}
								src="/images/frederic-mallet.jpg"
								alt="Frédéric Mallet, fondateur de Synapsis"
								width={224}
								height={224}
								sizes="(max-width: 640px) 112px, 224px"
							/>
							<span className={s.founderName}>
								Frédéric <b>MALLET</b>
							</span>
							<span className={s.founderRole}>Fondateur de Synapsis</span>
						</div>

						<div className={s.founderBody}>
							<p className={s.founderLead}>
								Pas reçu votre facture, une question sur le paiement ou la suite du projet ?
								Appelez-moi ou écrivez-moi, c&apos;est moi qui vous réponds.
							</p>

							<div className={s.actions}>
								<a href={CONTACT.phoneHref} className={`${s.btn} ${s.btnDark}`}>
									Appeler le {CONTACT.phoneDisplay}
								</a>
								<a href="mailto:contact@mysynapsis.fr" className={`${s.btn} ${s.btnLine}`}>
									Écrire à contact@mysynapsis.fr
								</a>
							</div>

							<span className={s.sign}>
								Frédéric MALLET
								<svg viewBox="0 0 320 12" preserveAspectRatio="none" aria-hidden="true">
									<path d="M4,9 C80,3 240,3 316,8" />
								</svg>
							</span>
						</div>
					</div>

					<p className={s.back}>
						<Link href="/">Découvrir le site Synapsis</Link>
					</p>
				</div>
			</section>
		</Shell>
	);
}
