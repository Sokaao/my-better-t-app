import type { Ecran as EcranData, EcranDevis, EcranRelance, EcranSuivi, EcranWhatsapp, Ton } from "@/lib/guides";
import s from "./ecrans.module.css";

// Maquettes d'écran appelables depuis le JSON d'un guide : { "type": "ecran", "modele": "...", … }.
// Composants serveur, sans animation. La mention « Exemple illustratif » est posée ici : le JSON ne peut pas la retirer.
// Les données sont validées dans lib/guides.ts (limites de longueur, nombre de lignes) ; React échappe les textes.

const initiale = (t: string) => (t.trim()[0] ?? "?").toUpperCase();

function Chip({ texte, ton }: { texte: string; ton: Ton }) {
	return <span className={ton === "neutre" ? s.chip : `${s.chip} ${s[ton]}`}>{texte}</span>;
}

// role="img" + aria-label : lu comme une image décrite ; le dessin lui-même est masqué aux lecteurs d'écran.
function Cadre({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<figure className={s.fig}>
			<div role="img" aria-label={label}>
				<div className={s.card} aria-hidden="true">
					{children}
				</div>
			</div>
			<figcaption className={s.mention}>Exemple illustratif</figcaption>
		</figure>
	);
}

function Relance({ d }: { d: EcranRelance }) {
	const canal = d.canal === "whatsapp" ? "WhatsApp" : "Email";
	return (
		<Cadre label={`Exemple de relance préparée par ${canal} pour ${d.destinataire}, prête à être validée : ${d.message.replace(/\n/g, " ")}`}>
			<div className={s.head}>
				<b>Relance prête à valider</b>
				<span className={s.tag}>{d.statut}</span>
			</div>
			<div className={s.to}>
				<div className={s.who}>
					<span className={s.avatar}>{initiale(d.destinataire)}</span>
					<div>
						<b>{d.destinataire}</b>
						<small>Destinataire</small>
					</div>
				</div>
				<Chip texte={canal} ton="neutre" />
			</div>
			{d.canal === "whatsapp" ? (
				<div className={s.zone}>
					<div className={s.bubble}>{d.message}</div>
				</div>
			) : (
				<div className={s.mail}>
					<div className={s.sub}>{d.objet}</div>
					<div className={s.txt}>{d.message}</div>
				</div>
			)}
			<div className={s.foot}>
				<span className={s.btn}>{d.bouton ?? "Valider et envoyer"}</span>
				<span className={s.btn2}>Modifier</span>
			</div>
		</Cadre>
	);
}

function Suivi({ d }: { d: EcranSuivi }) {
	const resume = d.lignes.map((l) => `${l.nom}, ${l.detail}, ${l.montant}, ${l.statut}`).join(" ; ");
	return (
		<Cadre label={`Exemple de tableau de suivi, ${d.titre} (${d.etiquette}) : ${resume}. ${d.pied.libelle} : ${d.pied.valeur}.`}>
			<div className={s.head}>
				<b>{d.titre}</b>
				<span className={s.tag}>{d.etiquette}</span>
			</div>
			{d.lignes.map((l, i) => (
				<div key={i} className={s.srow}>
					<div className={s.who}>
						<span className={s.avatar}>{initiale(l.nom)}</span>
						<div>
							<b>{l.nom}</b>
							<small>{l.detail}</small>
						</div>
					</div>
					<div className={s.r}>
						<span className={s.amt}>{l.montant}</span>
						<Chip texte={l.statut} ton={l.ton} />
					</div>
				</div>
			))}
			<div className={`${s.foot} ${s.tot}`}>
				<span>{d.pied.libelle}</span>
				<span className={s.v}>{d.pied.valeur}</span>
			</div>
		</Cadre>
	);
}

function Whatsapp({ d }: { d: EcranWhatsapp }) {
	const echange = d.messages.map((m) => `${m.de === "moi" ? "Vous" : d.contact}, ${m.heure} : ${m.texte}`).join(" ");
	return (
		<Cadre label={`Exemple d'échange WhatsApp avec ${d.contact} (${d.sous_titre}). ${echange}${d.note ? ` ${d.note}.` : ""}`}>
			<div className={s.head}>
				<div className={s.who}>
					<span className={s.avatar}>{initiale(d.contact)}</span>
					<div>
						<b className={s.contact}>{d.contact}</b>
						<small>{d.sous_titre}</small>
					</div>
				</div>
				<span className={s.tag}>WhatsApp</span>
			</div>
			<div className={s.chat}>
				{d.messages.map((m, i) => (
					<div key={i} className={`${s.msg} ${m.de === "moi" ? s.moi : s.client}`}>
						{m.texte}
						<small>{m.heure}</small>
					</div>
				))}
			</div>
			{d.note && <div className={s.banner}>✓ {d.note}</div>}
		</Cadre>
	);
}

function Devis({ d }: { d: EcranDevis }) {
	const nom = d.document === "facture" ? "Facture" : "Devis";
	const lignes = d.lignes.map((l) => `${l.libelle}, ${l.montant}`).join(" ; ");
	return (
		<Cadre label={`Exemple de ${nom.toLowerCase()} n° ${d.numero} pour ${d.client}, émis le ${d.date}, ${d.echeance_libelle.toLowerCase()} ${d.echeance}, statut ${d.statut}. ${lignes}. Total : ${d.total}.`}>
			<div className={s.head}>
				<b>
					{nom} n° {d.numero}
				</b>
				<Chip texte={d.statut} ton={d.ton} />
			</div>
			<div className={s.meta}>
				<div>
					<span className={s.lbl}>Client</span>
					<b>{d.client}</b>
				</div>
				<div>
					<span className={s.lbl}>Émis le</span>
					<b>{d.date}</b>
				</div>
				<div>
					<span className={s.lbl}>{d.echeance_libelle}</span>
					<b>{d.echeance}</b>
				</div>
			</div>
			{d.lignes.map((l, i) => (
				<div key={i} className={s.line}>
					<span>{l.libelle}</span>
					<span>{l.montant}</span>
				</div>
			))}
			<div className={`${s.foot} ${s.tot}`}>
				<span>Total</span>
				<span className={s.v}>{d.total}</span>
			</div>
		</Cadre>
	);
}

export default function Ecran({ data }: { data: EcranData }) {
	switch (data.modele) {
		case "relance":
			return <Relance d={data} />;
		case "suivi":
			return <Suivi d={data} />;
		case "whatsapp":
			return <Whatsapp d={data} />;
		case "devis":
			return <Devis d={data} />;
	}
}
