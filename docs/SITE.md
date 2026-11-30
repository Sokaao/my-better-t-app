<!-- Version validée par Fred le 30/11/2026. Destinée à devenir docs/SITE.md dans le dépôt du site (Sokaao/my-better-t-app, branche main). Chaque règle vient d'une source listée en fin de fichier. -->

# SITE.md : règles éditoriales des guides de mysynapsis.fr

Ce fichier est lu à chaque exécution par les workflows du Blog (B-01 propose des sujets, B-02 rédige). Il porte les règles éditoriales, pas le format : le format JSON est défini par `apps/web/src/lib/guides.ts`.

## 1. Pour qui

- **Cible** : les PME de 5 à 49 salariés, dont les outils (mails, fichier clients, agenda, factures) ne se parlent pas et dont l'équipe recopie les mêmes informations d'un logiciel à l'autre. Le lecteur est le dirigeant.
- **Lieu** : sur place jusqu'à 2 h de route autour de Nîmes, en visio dans toute la France.
- **Niche ouverte sur le site** : les organismes de formation (suivi des stagiaires, preuves Qualiopi), page `/guides/organismes-de-formation`.
- **Hors cible** : les experts-comptables et leurs cabinets (décision de Fred du 30/11/2026 : on ne les touche plus), les entreprises de plus de 49 salariés, les particuliers, les indépendants seuls.

## 2. Ce que fait Synapsis

Une phrase, tirée du site : Synapsis relie les outils d'une PME sans lui en faire changer, et un assistant IA prépare le travail (relances, brouillons, tri) pendant que le dirigeant valide. Un seul interlocuteur, Frédéric Mallet, de l'audit à la mise en service.

Phrase de référence à reprendre telle quelle : « Il relance, il classe, il prépare. Vous décidez, vous validez, vous signez. »

Ce que Synapsis ne promet pas : pas d'envoi à un client sans validation humaine, pas de remplacement de personne, pas de changement d'outil imposé.

## 3. Ton et voix

- Vouvoiement du lecteur. Frédéric parle à la première personne du singulier (« je conseille », « c'est ce que je fais au quotidien »).
- Écrire comme Frédéric parle à un client : phrases simples et concrètes, des faits et des chiffres plutôt que des adjectifs.
- Transparence sur les limites et sur les hypothèses : dire ce qu'un outil ne fait pas, citer la source et le mois d'une information sur un logiciel (modèle : « relevés sur leur documentation en novembre 2026 »).
- Sobre. Aucune promesse ronde.
- En cas de doute sur un chiffre, écrire le mécanisme, pas la statistique.

## 4. Lexique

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

## 5. Preuve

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

## 6. Prix

Aucun prix ni tarif de Synapsis dans un guide (décision de Fred du 30/11/2026). Quand c'est utile, renvoyer vers `/offres`. Les prix d'autres logiciels, cités avec leur source et leur date, restent possibles.

## 7. Liens internes et appel à l'action

Pages qui existent sur `main` (vérifié dans `apps/web/src/app`) :

| Chemin | Usage |
|---|---|
| `/diagnostic` | Appel à l'action de tout guide (« Faire mon diagnostic », 3 minutes, gratuit, aucun email demandé pour voir le résultat) |
| `/rendez-vous` | Audit gratuit de 30 minutes en visio, pour qui a fait le diagnostic ou veut parler tout de suite |
| `/offres` | Offre, prix et déroulement (au pluriel : `/offre` n'existe pas) |
| `/methode` | Méthode, semaine par semaine |
| `/zone-intervention` | Pages locales (Nîmes, Montpellier, Sud) |
| `/guides/organismes-de-formation` | Niche formation |
| `/guides/<slug>` | Autre guide publié |
| `/` | Accueil, par exemple pour « relier vos outils sans en changer » |

- `/conformite` et `/qui` figurent au plan du site mais n'existent pas : ne pas les citer.
- Liens internes uniquement, chemin commençant par « / ». Au moins deux par guide : `/diagnostic`, la page de la fiche sujet, et un guide existant si c'est pertinent.
- Un seul appel à l'action, en fin de guide, vers `/diagnostic`.

## 8. Types de guides et sujets hors cible

**Types** (champ `article_type` de `blog_topics`) : guide pratique avec modèles prêts à copier, comparaison d'outils, guide par métier. Modèle de structure : `relance-devis-sans-reponse` (problème, méthode, modèles, tableau, rappels de messagerie, outils reliés, ce que l'IA peut faire et ne doit pas faire seule, erreurs, FAQ, appel à l'action vers le diagnostic).

**Hors cible** (à écarter en B-01) :
- tout sujet destiné aux experts-comptables ou à leurs cabinets ;
- tout sujet qui vise des entreprises de plus de 49 salariés ou des particuliers ;
- tout sujet qui promet de remplacer une personne ou d'envoyer sans validation humaine ;
- tout sujet qui ne se rattache à aucune page du site.

## Sources utilisées par section

| Section | Sources |
|---|---|
| 1 Pour qui | `docs/seo-log.md` (11/11 : cible 5 à 49 salariés ; 13/11 : organismes de formation), `apps/web/src/app/zone-intervention/page.tsx`, `BLOG.md` (Pilotage) §4, décision de Fred du 30/11/2026 (experts-comptables hors cible) |
| 2 Ce que fait Synapsis | `apps/web/src/app/zone-intervention/page.tsx`, titre de `(site)/page.tsx`, guide `relance-devis-sans-reponse.json`, `docs/positionnement-et-acquisition.md` §4 |
| 3 Ton | guide `relance-devis-sans-reponse.json`, `docs/plan-site.md` §1 et §2, prompt de V-10g (`n8n/offre-solution.json`, Pilotage), `docs/avatar-expert-comptable.md` §12 |
| 4 Lexique | `docs/avatar-expert-comptable.md` §9 (mots bannis), prompt de V-10g « Style d'écriture (Fred, 05/10/2026) », skill humanizer (motifs 1 à 33), décision de Fred du 30/11/2026 (mot « agence » autorisé), `docs/seo-log.md` (17/11) |
| 5 Preuve | `docs/plan-site.md` §1 règle 2, §4.1, §5, `docs/seo-log.md` (13/11), guide existant, `BLOG.md` §7 |
| 6 Prix | décision de Fred du 30/11/2026, `apps/web/src/app/offres/page.tsx`, `BLOG.md` §6 (étape 4) et §7 |
| 7 Liens et CTA | arborescence de `apps/web/src/app` sur `main`, `rendez-vous/page.tsx`, `diagnostic/page.tsx`, `apps/web/src/lib/guides.ts` (liens relatifs seulement), `BLOG.md` §6 |
| 8 Types et hors cible | `BLOG.md` §4 (`article_type`) et §7, guide existant, décision de Fred du 30/11/2026 |
