# mysynapsis.fr : état du site et règles

Ce document fait foi. Toute nouvelle décision y est reportée à sa place (on remplace la règle, on n'empile pas). Le dépôt est public : aucun prix ni tarif de Synapsis (les montants fictifs des fausses interfaces sont permis), aucun secret, aucun document interne. La règle sur les prix vise `apps/web` et `docs/` ; `apps/setter` a sa propre configuration tarifaire, à ne pas toucher.

## 1. Règles

### Cible

- Dirigeants de PME locales de **5 à 49 salariés**, tous secteurs. Les experts-comptables et leurs cabinets ne sont plus une cible (décision de Fred du 30/11/2026), ni les entreprises de plus de 49 salariés, les particuliers ou les indépendants seuls.
- Leur problème : les clients et le suivi sont éparpillés entre plusieurs outils.
- BTP et artisanat sont bienvenus, mais jamais mis en avant.
- Zone : Nîmes, Montpellier, le Sud. Sur place à 2 h autour de Nîmes, sinon en train ou en visio.
- Rôle du site : convertir du trafic froid venu d'Instagram et de LinkedIn.

### Positionnement et mots

- Fred (Frédéric Mallet) est indépendant. Un seul interlocuteur, celui qui fait le travail.
- Le mot « agence » est autorisé (décision de Fred du 30/11/2026, qui remplace l'ancienne interdiction hors `/zone-intervention`), avec la précision d'un seul interlocuteur quand c'est utile. Sur `/zone-intervention`, il sert la requête « agence IA Nîmes » et y est toujours accompagné de cette précision.
- « Automatiser » : employé, mais avec parcimonie.
- Angle : l'IA prépare, l'humain valide. L'IA soulage, elle ne remplace personne.
- Ton : vouvoiement, concret. On montre la douleur avant la solution.

### Offre et parcours

- Offre : centraliser les outils existants autour d'un point central, la fiche client et le pilotage. Le client garde ses outils.
- Mise en place en un mois environ.
- Parcours : diagnostic en ligne → audit gratuit de **30 min** réservé par Cal.com (`cal.com/synapsis/30min`) → audit complet payant.
- L'audit gratuit promet un plan complet (points forts, points faibles, ce qu'on relie en premier), sans engagement.
- Aucun prix ni tarif de Synapsis sur le site, guides compris (les montants fictifs des fausses interfaces sont permis). Le prix se donne en appel.
- CTA unique : **« Faire mon diagnostic »**, vers `/diagnostic`, répété en haut, au milieu et en fin de page (`components/site2026/cta.ts`).

### Preuve

- Aucun témoignage nominatif, aucun logo client, aucun cas fictif présenté comme réel.
- La preuve passe par les fausses interfaces produit, remplies de données crédibles.
- Fil rouge de l'accueil : Julien Petit (Petit Rénovation), suivi de sa demande à son paiement. Devis D-0412 de 2 340 €, relance préparée à J+3 et validée par Antoine, paiement reçu à J+8 après la signature (fil, fiche client, vidéo). Le pilotage et l'assistant montrent le moment où cette relance est prête : 3 jours d'attente, partout.
- Le pilotage porte l'en-tête « Votre entreprise » et affiche d'autres clients : Garnier SARL (facture en retard), Nadia Benali (devis de 4 180 €), Paul Roussel, Sophie Laurent, Atelier Morin.
- La vidéo montre trois métiers : Julien (rénovation de cuisine), Nadia Benali d'Imprimerie Benali, qui inscrit trois salariés à une formation (convention, convocations), et Pierre Lefèvre (panne de pompe à chaleur).
- Les noms et chiffres d'une même scène restent identiques d'une section à l'autre. Les personnages sont fictifs et ne sont jamais présentés comme des clients réels.
- Les vrais logos des outils sont autorisés, pris dans les kits presse officiels, sans laisser croire à un partenariat. Dans le diagnostic, un outil inconnu tapé par le visiteur s'affiche en pastille avec son initiale.

## 2. Style

- On reprend la mécanique de slayte.io, pas ses visuels, ses textes ni ses personnages.
- Ancienne charte crème / orange : abandonnée pour le site.
- **Fonds** : blanc, sections alternées `#F7F8FC`. Une seule section sombre `#0E0E10` dans le corps de la page, celle de l'assistant IA. L'appel final de l'accueil est aussi sur fond sombre.
- **Polices** : Urbanist pour les titres, Figtree pour le texte. Fichiers embarqués dans `apps/web/public/fonts`, déclarés dans `src/styles/fonts.css`.
- **Texte** : `#0E0E10` (19:1 sur blanc).
- **Bouton principal** : orange `#E8500F`, texte `#0E0E10` dessus (5,1:1 ; le blanc ne passe pas, 3,8:1). Boutons secondaires quasi noirs, rayon 12 px, 48 px de haut.
- **Orange en texte** : jamais `#E8500F` sur blanc (3,8:1). Pour du texte orange, `#C23F08` (5,2:1). Sur fond sombre, l'accent est `#FF8A52`.
- **Sections** : sur-titre, titre en deux temps, paragraphe, puis grande fausse interface en HTML.
- **Logo** : symbole épaissi (mêmes courbes que `components/synapsis-mark.tsx`), `#E8500F`, sans carré de fond.
- **Animations** : fausses interfaces qui se remplissent à l'entrée dans l'écran, titres révélés mot par mot, soulignement qui se trace, entrées en glissé, bandeau qui défile. Sobres et rapides.
  - La vidéo du haut de page est animée avec GSAP (`story-player.js`). Les autres animations de l'accueil sont en CSS et JavaScript sans bibliothèque (`home-effects.js`).
  - Tout est coupé sous `prefers-reduced-motion`. Sans JavaScript, tout reste lisible.

## 3. Pages du site

Nouvel habillage = composant `Shell` (`components/site2026/Shell.tsx`), en-tête : logo, entrée de menu « Guides » (lien mobile masqué sur ordinateur, page courante signalée), bouton unique ; puis pied de page. `Shell` accepte `hideCta` (défaut `false`), transmis à `Header`, qui masque alors le bouton : utilisé par `/merci-signature`, où le client vient de signer.

| Route | Rôle | État |
|---|---|---|
| `/` | Accueil (détail ci-dessous) | Nouvel habillage |
| `/diagnostic` | Diagnostic en ligne, qui mène à la réservation de l'audit | Nouveau style, sans navigation (le logo ramène à l'accueil) |
| `/rendez-vous` | Réservation de l'audit gratuit de 30 min, calendrier Cal.com intégré | Nouvel habillage |
| `/zone-intervention` | Page locale : Nîmes, Montpellier, le Sud | Nouvel habillage |
| `/automatisation-pme-nimes` | Page locale « ville » (15/12/2026) : chiffres INSEE, tâches par métier, déplacement, FAQ. Gabarit `ArticleGuide`, contenu en TypeScript dans `app/automatisation-pme-nimes/content.ts` (hors `content/guides/` : absente de `/guides` et des catégories). Fil d'Ariane Accueil > Zone d'intervention ; la carte de Nîmes de `/zone-intervention` y mène | Nouvel habillage |
| `/automatisation-pme-montpellier` | Page locale « ville » (16/12/2026), même gabarit que Nîmes : chiffres INSEE propres à la ville, quatre métiers choisis selon son profil, distance depuis Nîmes, FAQ de 5 questions. Contenu dans `app/automatisation-pme-montpellier/content.ts` (hors `content/guides/`). La carte de la ville de `/zone-intervention` y mène | Nouvel habillage |
| `/automatisation-pme-avignon` | Page locale « ville » (16/12/2026), même gabarit que Nîmes : chiffres INSEE propres à la ville, quatre métiers choisis selon son profil, distance depuis Nîmes, FAQ de 5 questions. Contenu dans `app/automatisation-pme-avignon/content.ts` (hors `content/guides/`). La carte de la ville de `/zone-intervention` y mène | Nouvel habillage |
| `/automatisation-pme-marseille` | Page locale « ville » (16/12/2026), même gabarit que Nîmes : chiffres INSEE propres à la ville, quatre métiers choisis selon son profil, distance depuis Nîmes, FAQ de 5 questions. Contenu dans `app/automatisation-pme-marseille/content.ts` (hors `content/guides/`). La carte de la ville de `/zone-intervention` y mène | Nouvel habillage |
| `/automatisation-pme-aix-en-provence` | Page locale « ville » (16/12/2026), même gabarit que Nîmes : chiffres INSEE propres à la ville, quatre métiers choisis selon son profil, distance depuis Nîmes, FAQ de 5 questions. Contenu dans `app/automatisation-pme-aix-en-provence/content.ts` (hors `content/guides/`). La carte de la ville de `/zone-intervention` y mène | Nouvel habillage |
| `/automatisation-pme-beziers` | Page locale « ville » (16/12/2026), même gabarit que Nîmes : chiffres INSEE propres à la ville, quatre métiers choisis selon son profil, distance depuis Nîmes, FAQ de 5 questions. Contenu dans `app/automatisation-pme-beziers/content.ts` (hors `content/guides/`). La carte de la ville de `/zone-intervention` y mène | Nouvel habillage |
| `/guides`, `/guides/[slug]` | Rubrique de guides (règles en section 6), une image de partage par article. `/guides` : en-tête, pastilles de catégories, article à la une (le plus récent), liste façon blog (vignette, catégorie, date, titre, phrase, pages métier comprises), appel final | Nouvel habillage |
| `/guides/devis-et-factures`, `/guides/organisation-et-outils`, `/guides/formation`, `/guides/coachs-sportifs` | Pages de catégorie (dossiers statiques qui partagent `components/site2026/guides/CategoryPage.tsx`) : même liste filtrée, sans article à la une. Une catégorie sans article répond 404 et n'est ni dans les pastilles ni dans le plan du site | Nouvel habillage |
| `/guides/organismes-de-formation` | Page métier (gabarit `components/site2026/niche/NichePage.tsx`), avec un cas réel volontairement flou en attendant l'accord du client ; fil d'Ariane vers `/guides` | Nouvel habillage |
| `/guides/coach-sportif-espace-client` | Page métier (17/12/2026), même gabarit que les organismes de formation : cas réel d'une coach sportive non nommée, cinq parties de son espace, FAQ de 5 questions, aucun chiffre ni capture. Contenu dans `app/guides/coach-sportif-espace-client/content.ts` ; fil d'Ariane vers `/guides` | Nouvel habillage |
| Page 404 | `app/not-found.tsx` | Nouvel habillage |
| `/mentions-legales`, `/politique-confidentialite` | Pages légales | Ancien habillage (`components/site-nav`, `site-footer`) |
| `/merci-signature` | Page après signature d'un devis, hors index et hors sitemap | Nouvel habillage (`<Shell hideCta>`, CSS module `merci-signature.module.css`) |
| `/carte` | Carte de contact statique (`public/carte`) et vCard | À garder tel quel |
| `/privacy-policy-tracker-app`, `/terms-of-service-tracker` | Pages légales d'une application tierce | Habillage minimal, à garder tel quel |
| `/admin/**`, `/onboarding/**`, `/onboarding-celofat` | Anciens outils de travail | Redirection temporaire vers `/` depuis le 05/11/2026 ; code encore présent |
| `/organismes-de-formation` | Ancienne adresse de la page métier | Redirection permanente (308) vers `/guides/organismes-de-formation` |
| `/methode`, `/offres`, `/deroulement`, `/archive-accueil`, `/archive-accueil-v2` | Pages de l'ancien site | Redirection permanente vers `/` ; code encore présent |

Les redirections sont dans `apps/web/next.config.ts`.

Le composant `components/site2026/guides/ArticleGuide.tsx` porte le rendu complet d'un article : `/guides/[slug]` et les pages locales (`/automatisation-pme-nimes`) l'appellent avec un `Guide`, un fil d'Ariane (`trail`), un schéma (`article` ou `page`), et au besoin sans temps de lecture ni libellé de sommaire par défaut.

### Accueil

Une section par composant serveur dans `components/site2026/home`, dans cet ordre :

1. `Hero` : « Arrêtez de faire le facteur / entre vos outils. », vidéo, CTA, bandeau des logos d'outils.
2. `Douleurs` : « Vous vous reconnaissez ? »
3. `Fil` : « Plus rien à recopier. / Plus rien d'oublié. » Piste horizontale pilotée par le défilement.
4. `Fiche` : « Un client, une fiche. / Toujours à jour. »
5. `Pilotage` : « Vous voyez ce qui coince / avant le client. » Trois onglets.
6. `Assistant` : « Il prépare tout. / Vous décidez. » Section sombre.
7. `Moi` : « Un seul interlocuteur. / Celui qui fait le travail. »
8. `Process` : « Un mois pour que tout tourne. / Sans changer d'outils. » Sept étapes, du diagnostic au suivi.
9. `Faq` : « Les questions qu'on me pose ». Les questions vivent dans `faq-data.ts`, qui alimente aussi le balisage FAQPage.
10. `Final` : « Synapsis. / Vos outils se parlent. Vous décidez. » et CTA.

`HomeClient` lance `home-effects.js` et `story-player.js` une fois la page affichée, et les arrête quand on la quitte.

### Vidéo du haut de page

- Thème : « Qui fait le lien entre tous vos outils ? »
- Musique et bruitages générés dans le navigateur. La voix (`public/audio/voix-kenzy-v5.mp3`) n'est téléchargée qu'au clic sur « Activer le son ».

### Diagnostic

- Étapes : métier, outils utilisés, questions, puis résultat.
- L'indice de connexion sur 100 et la carte des outils s'affichent sans e-mail.
- L'e-mail, avec consentement, débloque le rapport complet, puis la réservation Cal.com intégrée.
- Dès l'écran d'accueil du diagnostic, un lien permet de réserver directement sur `/rendez-vous`.
- Code : `components/diagnostic26` (balisage et module `diagnostic-player.js`), styles `styles/diagnostic2026.css`.
- Envoi : action serveur `app/diagnostic/envoi.ts` → `lib/diagnostic/pilotage.ts` (contrat contrôlé par `lib/diagnostic/contrat.ts`) → workflow n8n de Pilotage. L'URL et le secret restent côté serveur.

## 4. Technique

- Monorepo Turborepo, npm workspaces : `apps/web` (Next.js 16, App Router, `src/app`, port 3001), `apps/setter` (port 3002), `packages/brand`.
- Pages du nouveau site : l'accueil est dans le groupe `app/(site)`, dont le layout applique `Shell` ; les autres pages appellent `Shell` elles-mêmes.
- Styles du nouveau site : `apps/web/src/styles/site2026.css`, chargé par `Shell`. Tout est rattaché à `.s26` ; la remise à zéro de Tailwind est annulée sous `.s26`.
- Jetons (couleurs, polices, rayons) : `packages/brand/synapsis-2026.css`, importé par `site2026.css`. Ils ne s'appliquent que sous `.s26`.
- `packages/brand/synapsis.css` (ancienne charte crème / orange) ne sert plus qu'à `apps/setter`.
- `apps/web/src/index.css` (chargé par le layout racine) contient encore une copie de l'ancienne charte, utilisée par les pages à l'ancien habillage.
- Composants partagés du nouveau site : `components/site2026` (`Shell`, `Header`, `GuidesLink`, `Footer`, `CalInline`, `cta.ts`, `fonts.ts`).
- Données structurées : un seul `@graph` global dans `app/layout.tsx` (Organization, ProfessionalService, WebSite), fonctions dans `components/seo/schemas`.
- Branches : `refonte` pour le travail, `main` pour la production. Au 22/11/2026, les deux sont au même commit. Les guides et ce document arrivent sur `main` par PR ; ramener `main` dans `refonte` avant de travailler.
- Déploiement : Vercel, à chaque push sur GitHub (`vercel.json` à la racine). `mysynapsis.fr` redirige en 308 vers `www.mysynapsis.fr`.

## 5. Contenus et SEO

- `docs/seo-log.md` est le journal de chaque changement SEO : une ligne par changement, avec la mesure à suivre et la date de bilan.
- Les guides sont des fichiers JSON dans `apps/web/content/guides/`, un fichier par article.
- Leur format est défini et validé par `apps/web/src/lib/guides.ts` : blocs autorisés, illustrations connues, photos présentes dans `public/images/guides/`, exergues citées mot pour mot. Un JSON invalide fait échouer le build.
- Les illustrations des guides vivent dans `components/site2026/guides/illus`.
- Les règles éditoriales de ce document (cible, mots, preuve, aucun prix) s'appliquent aussi aux guides ; celles propres aux guides sont en section 6.
- Plan du site : `app/sitemap.ts`. Il ajoute chaque guide automatiquement.
- IndexNow : fichier de clé `apps/web/public/671202ad50b35392bcb1e0b5612633d6.txt` (clé publique par construction, utilisée par le workflow B-05 du Pilotage).
- Les nouveaux guides sont rédigés par n8n et validés par Fred dans le Pilotage (dépôt `synapsis-pilotage`, fichier `BLOG.md`). Chacun arrive sur `main` par une PR depuis une branche `guide/<slug>`, sans passer par `refonte` : ramener `main` dans `refonte` avant de travailler. Un champ ajouté au format de `guides.ts` est aussi annoncé dans `BLOG.md` (§ 8), sinon n8n ne le produira pas.

## 6. Guides (Blog)


Cette section est lue à chaque exécution par les workflows du Blog (B-01 propose des sujets, B-02 rédige). Elle porte les règles éditoriales, pas le format : le format JSON est défini par `apps/web/src/lib/guides.ts`. Décisions de Fred validées le 30/11/2026. Elle complète les sections 1 et 2, qui s'appliquent aussi aux guides : en cas de contradiction, la décision du 30/11/2026 l'emporte.

### 6.1 Pour qui

- **Cible** : les PME de 5 à 49 salariés, dont les outils (mails, fichier clients, agenda, factures) ne se parlent pas et dont l'équipe recopie les mêmes informations d'un logiciel à l'autre. Le lecteur est le dirigeant.
- **Lieu** : sur place jusqu'à 2 h de route autour de Nîmes, en visio dans toute la France.
- **Niche ouverte sur le site** : les organismes de formation (suivi des stagiaires, preuves Qualiopi), page `/guides/organismes-de-formation`.
- **Hors cible** : les experts-comptables et leurs cabinets (décision de Fred du 30/11/2026 : on ne les touche plus), les entreprises de plus de 49 salariés, les particuliers, les indépendants seuls.

### 6.2 Ce que fait Synapsis

Une phrase, tirée du site : Synapsis relie les outils d'une PME sans lui en faire changer, et un assistant IA prépare le travail (relances, brouillons, tri) pendant que le dirigeant valide. Un seul interlocuteur, Frédéric Mallet, de l'audit à la mise en service.

Phrase de référence à reprendre telle quelle : « Il relance, il classe, il prépare. Vous décidez, vous validez, vous signez. »

Ce que Synapsis ne promet pas : pas d'envoi à un client sans validation humaine, pas de remplacement de personne, pas de changement d'outil imposé.

### 6.3 Ton et voix

- Vouvoiement du lecteur. Frédéric parle à la première personne du singulier (« je conseille », « c'est ce que je fais au quotidien »).
- Écrire comme Frédéric parle à un client : phrases simples et concrètes, des faits et des chiffres plutôt que des adjectifs.
- Transparence sur les limites et sur les hypothèses : dire ce qu'un outil ne fait pas, citer la source et le mois d'une information sur un logiciel (modèle : « relevés sur leur documentation en novembre 2026 »).
- Sobre. Aucune promesse ronde.
- En cas de doute sur un chiffre, écrire le mécanisme, pas la statistique.

### 6.4 Lexique

**À employer**
- Le vocabulaire de la PME et du problème : relances, devis, outils qui se parlent, fichier clients, équipe, entreprise.
- Les formules du site : « relier vos outils », « sans en changer », « l'assistant prépare, vous validez d'un clic ».
- Le mot « agence » est autorisé (décision de Fred du 30/11/2026), avec la précision d'un seul interlocuteur quand c'est utile.
- Les mots du site : « diagnostic », « audit », « installation ».

**À proscrire**
- « robot », « bot ».
- Les promesses rondes et le jargon marketing : « ×10 », « révolutionner », « disrupter », « scaler », « growth », « funnel ».
- « l'IA » en titre ou en promesse : elle se mentionne dans le détail, comme un composant qui prépare et ne décide pas.
- « masse salariale », « économiser un salaire » : Synapsis ne remplace personne.

**Style d'écriture (Fred, 05/10/2026, complété par les motifs de texte d'IA du skill humanizer)**
1. Aucun tiret cadratin ni demi-cadratin (les tirets longs), ni tiret court employé comme ponctuation. Utiliser une virgule, un deux-points, des parenthèses ou une nouvelle phrase.
2. Tournures bannies : « Dans un monde où », « Il est important de noter que », « n'hésitez pas à », « véritable levier », « au cœur de », « non seulement… mais aussi », « en somme », « en définitive », « que ce soit… ou », « force est de constater », « à l'ère de », « plongeons dans », « voici ce qu'il faut savoir », « sans plus attendre », « la vraie question est », « au fond », « ce qui compte vraiment ».
3. Mots creux bannis : crucial, essentiel, incontournable, révolutionnaire, sans précédent, riche, vibrant, notamment, par ailleurs, « joue un rôle clé », « témoigne de », « s'inscrit dans une dynamique ».
4. Pas de parallélisme négatif (« ce n'est pas X, c'est Y », « non pas… mais… ») : affirmer directement.
5. Pas de série systématique de trois adjectifs ou de trois noms. Donner le nombre réel d'éléments.
6. Pas de questions rhétoriques, pas de phrases d'accroche grandiloquentes, pas d'ouverture du genre « Honnêtement ? » ou « Soyons clairs ».
7. Pas de rafale de fragments courts pour fabriquer du drame. Varier la longueur des phrases.
8. Pas de formule-aphorisme (« X est le langage de Y », « la grammaire de »). Dire la chose concrète.
9. Pas de source vague (« les experts estiment », « plusieurs études »). Nommer une source réelle avec sa date, ou couper.
10. Pas de conclusion positive générique (« l'avenir s'annonce radieux »). Terminer sur un fait ou une action concrète.
11. Écrire « est » ou « a » plutôt que « constitue », « représente », « se présente comme », « dispose de ». Écrire « pour » plutôt que « afin de », « parce que » plutôt que « du fait que », « maintenant » plutôt que « à l'heure actuelle ».
12. Répéter le mot le plus clair plutôt que de varier les synonymes. Ne pas multiplier les « peut potentiellement ».
13. Pas de gras à chaque phrase, pas d'emoji, titres avec capitale au premier mot seulement.
14. Pas de phrase de chatbot (« J'espère que cela vous aide », « Bien sûr ! ») ni de ton flatteur.

### 6.5 Preuve

**Autorisé**
- Un cas réel, anonymisé si besoin (modèle : le cas réel anonymisé de `/guides/organismes-de-formation`).
- Un chiffre dont la source est vérifiable, citée avec sa date.
- Un exemple hypothétique, seulement s'il est annoncé comme tel (modèle du guide existant : « Prenons une entreprise de quinze salariés… »).
- Le mécanisme détaillé : comment ça marche, étape par étape.
- L'aveu des limites : ce qu'un outil ne fait pas, pour qui ce n'est pas utile.

**Interdit**
- Un cas fictif présenté comme réel. Règle du site : « soit c'est réel, soit ça n'est pas sur le site » (les blocs étiquetés « concept » ont été retirés).
- Un chiffre ou une date inventés ou invérifiables. Ni témoignage ni client imaginés.
- Une formule du type « la plupart des dirigeants que j'accompagne », tant qu'elle n'est pas défendable à l'oral.
- Pour les sujets réglementaires (facturation électronique, échéances), aucune date sans source citée.

Quand il manque un exemple vécu, l'article le laisse à Fred (remarque non bloquante de la grille de BLOG.md).

**Maquettes d'écran** : un guide peut monter une maquette fictive par un bloc `{ "type": "ecran", "modele": "relance" | "suivi" | "whatsapp" | "devis" }`. Le guide ne fournit que des textes et des chiffres fictifs ; le dessin et la mention « Exemple illustratif » sont dans les composants (`components/site2026/guides/ecrans/`). Ce n'est pas un cas présenté comme réel : la règle « soit c'est réel, soit ça n'est pas sur le site » vise les cas et les témoignages, pas ces maquettes annoncées comme illustratives.

**Photos** : photos libres d'Unsplash uniquement (décision de Fred du 01/12/2026) ou fournies par Fred, rangées dans `apps/web/public/images/guides/`, avec leur crédit toujours affiché sous la photo (champs `credit`, `creditUrl`). Pas de photo d'en-tête par défaut : un guide n'en a une que s'il en donne une (sinon une illustration d'en-tête ou rien).

### 6.5 bis Catégories et photos de liste

- Catégories (définies une seule fois, dans `CATEGORIES` de `apps/web/src/lib/guides.ts`) : `devis-et-factures` (« Devis et factures »), `organisation-et-outils` (« Organisation et outils »), `formation` (« Organismes de formation » ; l'adresse `/guides/organismes-de-formation` est la page métier, pas la catégorie), `coachs-sportifs` (« Coachs sportifs », décision de Fred du 17/12/2026 ; l'adresse `/guides/coach-sportif-espace-client` est la page métier). Un slug de guide ne peut pas être celui d'une catégorie.
- Champs facultatifs d'un guide : `category` (un des slugs ci-dessus, sinon le build échoue) et `cover` (photo de la liste `/guides`, même format et même validation que `hero` : crédit obligatoire, pour Unsplash profil du photographe et page de la photo). Sans `cover`, la liste reprend la photo d'en-tête `hero` et son crédit (c'est elle que pose l'automatisation, après le choix de Fred). Un guide sans ces champs reste valide : il apparaît dans « Tous » et, sans aucune photo, reçoit une vignette de remplacement sobre (fond de la charte propre à sa catégorie, pictogramme et nom de la catégorie, ou fond neutre sans catégorie), dans le même cadre 3 / 2 qu'une photo.
- Page métier : sa catégorie, son titre de liste et sa photo éventuelle se déclarent dans `listing` de son `content.ts` ; les pages métier listées sont énumérées dans `PAGES_METIER` de `apps/web/src/lib/guides-list.ts` (formation et coach sportif). La page coach n'a pas encore de photo (une photo Unsplash est à venir).
- Une catégorie sans article n'est pas publiée : pas de page (404), pas de pastille, pas dans `sitemap.ts`. Elle apparaît d'elle-même avec le premier guide qui la porte.

### 6.6 Prix

Aucun prix ni tarif de Synapsis dans un guide (décision de Fred du 30/11/2026). Quand la question du prix se pose, renvoyer vers `/diagnostic` (décision de Fred du 01/12/2026 : `/offres` n'existe plus). Les prix d'autres logiciels, cités avec leur source et leur date, restent possibles.

### 6.7 Liens internes et appel à l'action

Pages utilisables dans un guide (`/methode`, `/deroulement` et les archives redirigent vers `/` : ne pas les citer) :

| Chemin | Usage |
|---|---|
| `/diagnostic` | Appel à l'action de tout guide (« Faire mon diagnostic », 3 minutes, gratuit, aucun email demandé pour voir le résultat) |
| `/rendez-vous` | Audit gratuit de 30 minutes en visio, pour qui a fait le diagnostic ou veut parler tout de suite || `/zone-intervention` | Pages locales (Nîmes, Montpellier, Sud) |
| `/guides/organismes-de-formation` | Niche formation (l'ancienne `/organismes-de-formation` redirige en 308) |
| `/guides/coach-sportif-espace-client` | Niche coach sportif |
| `/guides/<slug>` | Autre guide publié |
| `/` | Accueil, par exemple pour « relier vos outils sans en changer » |

- `/conformite` et `/qui` figurent au plan du site mais n'existent pas : ne pas les citer.
- Liens internes uniquement, chemin commençant par « / ». Au moins deux par guide : `/diagnostic`, la page de la fiche sujet, et un guide existant si c'est pertinent.
- Un seul appel à l'action, en fin de guide, vers `/diagnostic`.

### 6.8 Types de guides et sujets hors cible

**Types** (champ `article_type` de `blog_topics`) : guide pratique avec modèles prêts à copier, comparaison d'outils, guide par métier. Modèle de structure : `relance-devis-sans-reponse` (problème, méthode, modèles, tableau, rappels de messagerie, outils reliés, ce que l'IA peut faire et ne doit pas faire seule, erreurs, FAQ, appel à l'action vers le diagnostic).

**Hors cible** (à écarter en B-01) :
- tout sujet destiné aux experts-comptables ou à leurs cabinets ;
- tout sujet qui vise des entreprises de plus de 49 salariés ou des particuliers ;
- tout sujet qui promet de remplacer une personne ou d'envoyer sans validation humaine ;
- tout sujet qui ne se rattache à aucune page du site.

### Sources des règles des guides

| Section | Sources |
|---|---|
| 6.1 Pour qui | `docs/seo-log.md` (11/11 : cible 5 à 49 salariés ; 13/11 : organismes de formation), `apps/web/src/app/zone-intervention/page.tsx`, `BLOG.md` (Pilotage) §4, décision de Fred du 30/11/2026 (experts-comptables hors cible) |
| 6.2 Ce que fait Synapsis | `apps/web/src/app/zone-intervention/page.tsx`, titre de `(site)/page.tsx`, guide `relance-devis-sans-reponse.json`, `docs/positionnement-et-acquisition.md` §4 |
| 6.3 Ton | guide `relance-devis-sans-reponse.json`, `docs/plan-site.md` §1 et §2, prompt de V-10g (`n8n/offre-solution.json`, Pilotage), `docs/avatar-expert-comptable.md` §12 |
| 6.4 Lexique | `docs/avatar-expert-comptable.md` §9 (mots bannis), prompt de V-10g « Style d'écriture (Fred, 05/10/2026) », skill humanizer (motifs 1 à 33), décision de Fred du 30/11/2026 (mot « agence » autorisé), `docs/seo-log.md` (17/11) |
| 6.5 Preuve | `docs/plan-site.md` §1 règle 2, §4.1, §5, `docs/seo-log.md` (13/11), guide existant, `BLOG.md` §7 |
| 6.6 Prix | décision de Fred du 30/11/2026, `BLOG.md` §6 (étape 4) et §7 |
| 6.7 Liens et CTA | arborescence de `apps/web/src/app` sur `main`, `rendez-vous/page.tsx`, `diagnostic/page.tsx`, `apps/web/src/lib/guides.ts` (liens relatifs seulement), `BLOG.md` §6 |
| 6.8 Types et hors cible | `BLOG.md` §4 (`article_type`) et §7, guide existant, décision de Fred du 30/11/2026 |

## 7. Points ouverts

- **Mascotte** : en attente. Aucune mascotte dans le code.
- **Voix de la vidéo** : la phrase « Moi, c'est Frédéric » est dite par une voix de synthèse. À remplacer par la voix de Fred ou à reformuler.
- **Icône d'onglet** (`app/icon.png`, `app/favicon.ico`) : encore l'ancien symbole fin sur carré gris. À refaire avec le logo épaissi.
- **Pages légales** : à passer sur le nouvel habillage (`/merci-signature` l'est depuis le 10/12/2026). Ensuite, supprimer `components/site/SiteNavV2`, `SiteFooter` et `styles/site.module.css` s'ils ne servent plus.
- **Code de l'ancien site** : les pages redirigées (`/methode`, `/offres`, `/deroulement`, `/archive-accueil*`) et l'ancien formulaire de diagnostic (`components/diagnostic/diagnostic-form.tsx`, `app/diagnostic/actions.ts`, `lib/leads.ts`) sont encore présents.
- **Code de `/admin` et `/onboarding`** : sa suppression reste à décider.
