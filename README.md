# COZYWORK — Site web sur mesure (prototype front-end)

## Contenu
- Site responsive multi-pages : accueil, catalogue, personnalisation, panier, contact, concept, engagements, FAQ, pages légales.
- Identité visuelle : palette vert forêt / sauge / crème / sable / terracotta, DM Sans + Inter, logo SVG.
- Catalogue : 3 abonnements + 6 box ponctuelles.
- Panier interactif persistant dans le navigateur (localStorage).
- Formulaires de contact et de personnalisation qui préparent un email via `mailto:`.
- SEO de base : titres, descriptions, URL canoniques de démonstration, Open Graph, Organization JSON-LD, robots.txt, sitemap.xml.

## Lancer en local
Ouvrir `index.html` dans un navigateur. Pour un test plus fiable, lancer un serveur local :
```bash
python -m http.server 8000
```
Puis visiter http://localhost:8000.

## Avant mise en ligne
1. Acheter un nom de domaine et un hébergement statique (ex. Netlify, Cloudflare Pages, Vercel ou hébergement web classique).
2. Remplacer toutes les occurrences de `https://www.cozywork.fr/` par le domaine réellement acquis.
3. Remplacer `bonjour@cozywork.fr` par une adresse contrôlée par l'entreprise.
4. Compléter mentions légales, identité juridique, politique de confidentialité, médiateur de la consommation si applicable et politique cookies.
5. Vérifier les prix, la TVA, les frais de livraison, la disponibilité des produits et les autorisations d'utilisation des marques / images.
6. Connecter un backend sécurisé pour les commandes, comptes clients, stocks, facturation et données.
7. Intégrer un prestataire de paiement (Stripe Checkout par exemple) côté serveur. Ne jamais collecter ni stocker les numéros de carte dans ce site statique.
8. Pour les abonnements : mettre en place la facturation récurrente, consentement explicite, renouvellement, gestion des impayés, résiliation et webhooks serveur.
9. Ajouter un vrai système de consentement cookies si des traceurs non essentiels sont déployés.
10. Tester accessibilité, performances, formulaires, responsive, sécurité, sauvegardes et indexation.

## Limites importantes
Ce livrable est un prototype front-end fonctionnel, pas une boutique transactionnelle prête à encaisser. Le panier est local au navigateur et les formulaires utilisent le logiciel de messagerie du visiteur. Le bouton « Payer » lance uniquement un parcours de test local : aucun paiement bancaire, compte client, abonnement récurrent, envoi de commande ou stockage serveur n’est activé. Les prix sont indicatifs et les partenaires restent à confirmer. Les images distantes sont des images d'illustration Unsplash et nécessitent une vérification des droits et une optimisation avant production.

## Mises à jour (v2)
- **Envoi des formulaires** : renseigner l'URL d'un service de formulaires (Formspree, Netlify Forms, Getform…) dans la constante `FORM_ENDPOINT` en haut de `assets/app.js`. Tant qu'elle est vide, le site retombe sur le `mailto:`.
- **Panier B2B** : chaque ligne a un nombre de collaborateurs, les abonnements sont totalisés « HT / mois » et les box « HT, paiement unique ». Le panier est `noindex` et retiré du sitemap.
- **Configurateur** : estimation indicative en direct (effectif × budget par personne).
- **Contenus** : étapes « Comment ça marche », contenus de présentation à actualiser avec de vrais retours clients, compositions d'exemple des box, FAQ étendue (HT, minimum, délais, devis).
- **SEO** : en-tête et pied de page écrits en dur dans chaque page, Open Graph partout, JSON-LD (FAQPage, ItemList/Product, BreadcrumbList), page `404.html` (à déclarer comme page d'erreur chez l'hébergeur).
- **Accessibilité** : lien d'évitement, focus visible, textes minimum 12 px, gris plus contrastés.
- **À faire** : remplacer les images Unsplash par des visuels libres de droits hébergés localement (WebP), fixer le minimum de commande, les délais et la résiliation, et compléter les pages légales.

## Pages produit
Une page par offre (3 abonnements `abonnement-*.html`, 6 box `box-*.html`), générées avec le même gabarit : visuel, prix HT, bouton d'ajout au panier, contenu, partenaires à confirmer, étapes, FAQ, offres liées, données structurées `Product`. Elles sont listées dans `sitemap.xml` et liées depuis l'accueil, le catalogue et le panier. Un clic sur « Ajouter » ajoute 1 unité ; l'effectif se règle ensuite dans le panier.

## Icônes
Les emojis et symboles décoratifs ont été remplacés par des icônes SVG en traits (style Lucide), colorées via `currentColor`. Dans le HTML elles sont en ligne ; dans `assets/app.js` elles sont regroupées dans la constante `ICONS`.


## Parcours de commande
La page `commande.html` collecte les coordonnées de facturation et de livraison et prépare un e-mail récapitulatif vers bonjour@cozywork.fr. Aucun paiement en ligne ni enregistrement serveur n'est effectué sans intégration backend/prestataire de paiement.


## Mises à jour (v3)
- **Simulateur de budget** (accueil, section `#simulateur`) : formule, nombre de collaborateurs (1 à 250), durée (1 à 12 mois). Affiche le prix mensuel HT, le prix par collaborateur et le coût total HT. Les tarifs sont lus dans `PRODUCTS` (`assets/app.js`) : une seule source de vérité avec le panier. Le bouton « Ajouter au panier » remplace la ligne d'abonnement correspondante avec l'effectif et la durée choisis.
- **Témoignages** (accueil, `#temoignages`) : trois emplacements réservés, sans faux avis ni faux clients. À remplacer par de vrais retours (balises `figure.testimonial-card`).
- **FAQ** : 15 questions regroupées (abonnement, commande et devis, livraison et contact, bon à savoir), JSON-LD `FAQPage` synchronisé.
- **Page `qui-sommes-nous.html`** : concept, raison d'être, problématiques, valeurs, QVCT, contribution des box. Ajoutée à la navigation, au pied de page et au sitemap.
- **Offres réelles** : abonnements Confort « Le moment d'équipe » (40 € HT) et Premium « L'expérience » (60 € HT) ; box à la carte Bienvenue, Pause Cosy, Cohésion, Fêtes de fin d'année ; calendrier des box à thème (`catalogue.html#themes`). Les box Séminaire et Energy sont supprimées (pages retirées du site et du sitemap).
- **À confirmer** : prix des box à la carte (conservés de la v2), date de la semaine QVCT, producteurs et partenaires, minimum de commande, délais, livraison, engagement et résiliation.

## Mises à jour (v3.1)
- La **Box à thème** est une box mensuelle : elle remplace la formule Essentiel (page `abonnement-theme.html`, identifiant panier `sub-theme`) et se place au milieu, entre Confort et Premium.
- Le **calendrier des 12 thèmes** et les règles communes sont sur la fiche de la Box à thème (`abonnement-premium.html#calendrier`) et ne figurent plus dans le catalogue.
- **À confirmer** : le tarif de la Box à thème (19,90 € HT / collaborateur / mois est l'ancien tarif Essentiel, conservé en attendant).

## Mises à jour (v3.2)
- **Simulateur** : repère URSSAF 2026 (200 € par salarié et par événement = 5 % du plafond mensuel de la Sécurité sociale, 4 005 €), avec jauge et note explicative ; la constante `URSSAF_CAP` est dans `assets/app.js` (à revoir chaque année).
- **Estimation imprimable** `estimation.html?f=<formule>&q=<effectif>&m=<mois>` : enregistrement en PDF via l'impression, partage par e-mail, lien vers un devis prérempli. Page en `noindex`, absente du sitemap.
- **Contact** : champs téléphone et créneau de rappel, option « Être rappelé(e) », préremplissage depuis le simulateur.
- **Envoi automatique** : tant que `FORM_ENDPOINT` (`assets/app.js`) est vide, le formulaire ouvre la messagerie du visiteur. Pour recevoir les demandes directement, renseigner l'URL d'un service de formulaires.
- **Catalogue** : section « Des producteurs de chez nous » (5 pistes réelles du Cambrésis et du Nord, aucun partenariat confirmé).

## Mises à jour (v3.3)
- **Témoignages** : trois avis fictifs (personnes et entreprises inventées), adaptés au cadre pédagogique du site. Les mentions légales précisent que le site est un projet pédagogique et que ces éléments sont fictifs. À remplacer par de vrais retours si le site devient public (`figure.testimonial-card` dans `index.html`).

## Mises à jour (v3.4)
- **Formules** : Essentiel (19,90 € HT, un thème par mois, calendrier des 12 thèmes sur `abonnement-premium.html#calendrier`), Confort (40,00 € HT), Premium (60,00 € HT, « l'expérience sur-mesure »). Identifiant panier `sub-essentiel`.
- **Partenaires** : bloc « Nos partenaires engagés » sur les 4 fiches box ; les marques sont citées à titre d'illustration (voir mentions légales, « Cadre du site »).
- **Commande B2B** (`commande.html`, `assets/checkout.js`) : fonction, SIRET (14 chiffres contrôlés), TVA intracommunautaire, bon de commande (PO), date de livraison, mode de règlement ; la validation affiche une référence de commande, la TVA indicative à 20 % et un bon de commande imprimable. Simulation : aucun paiement ni envoi réel.
- **SEO / AEO / GEO** : `assets/schema-cozywork.json` (Organization, OfferCatalog, FAQPage produits), JSON-LD intégré à `index.html` (Organization + OfferCatalog) et à `faq.html` (Organization + FAQPage de 20 questions, identique au contenu visible).

## Mise à jour (v3.5)
- **Contenu des formules échangé** : Essentiel (19,90 € HT) porte « l'expérience sur-mesure » (sélection étendue d'artisans, atelier guidé ou activité partenaire, mini-bilan RH) ; Premium (60,00 € HT) porte l'abonnement à thème, avec le calendrier des 12 thèmes (`abonnement-premium.html#calendrier`). Noms, prix, fichiers et identifiants panier inchangés.

## Mise à jour (v3.6)
- **Formules rééquilibrées** : Essentiel (19,90 € HT) = abonnement à thème avec le calendrier des 12 thèmes (`abonnement-premium.html#calendrier`) ; Confort (40,00 € HT) ; Premium (60,00 € HT) = « l'expérience sur-mesure » (artisans, atelier guidé ou activité partenaire, mini-bilan RH).
- **Conditions fixées** : aucun minimum de commande ; livraison en 5 à 7 jours ouvrés (frais sur devis) ; engagement d'un mois pour les abonnements (durée de 1 à 12 mois dans le simulateur, le panier, l'estimation et la commande), box à la carte sans engagement.
- **Catalogue** en 2 catégories : « Box événementielles » (Bienvenue, Fêtes) et « Box bien-être & cohésion » (Pause Cosy, Cohésion).
- **Accueil** : bouton « Découvrir les box à la carte » sous les formules mensuelles.
- **FAQ** : raccourcis en haut de page (L'abonnement, Commander, Livraison, Bon à savoir, Par produit).
- **Fiches** : une question propre au produit en tête de la mini-FAQ de chacune des 7 fiches.

## Mise à jour (v3.7)
- **Engagement ramené à un mois** : durée minimale de 1 mois (maximum 12) dans le simulateur, le panier, l'estimation, la commande et la FAQ.

## Mise à jour (v3.8)
- **Visuels des 4 box** (dossier `assets/images/`, noms de fichiers descriptifs pour le référencement) :
  - `box-bienvenue-cozywork-mug-carnet-betises-de-cambrai.jpg`
  - `box-pause-cosy-cozywork-the-gaufres-bougie-micro-pauses.jpg`
  - `box-cohesion-cozywork-jeu-de-plateau-quiz-jus-de-pomme.jpg`
  - `box-fetes-fin-annee-cozywork-coffret-gourmand-nord.jpg`
- Intégrés dans les fiches box, le catalogue, les balises `og:image`, le JSON-LD (propriété `image`) et le sitemap (balises `image:image`), avec un texte alternatif descriptif et les dimensions (width/height) pour limiter les décalages de mise en page. Les images externes (Unsplash) ont été retirées : le site est autonome.

## Mise à jour (v3.9)
- **Vignettes produit** dans le pop-up « Votre panier » et dans chaque ligne de la page panier (champ `img` de `PRODUCTS` dans `assets/app.js`, fichiers légers dans `assets/images/vignettes/`). Les abonnements réutilisent des visuels de box à titre illustratif ; remplaçables par des visuels dédiés.

## Mise à jour (v3.10)
- **Page `qui-sommes-nous.html`** : section « L'équipe derrière COZYWORK » (3 fondateurs, pastilles à initiales), 2 photos de box, bandeau de 4 chiffres clés, ancrage local (Cambrai, Cambrésis, Hauts-de-France) dans l'introduction, la raison d'être et les métadonnées, JSON-LD `AboutPage` avec les fondateurs. La grille de 6 cartes et l'encart « phase de lancement » sont remplacés par un bandeau à deux boutons (catalogue, simulateur).
- **À valider** : les intitulés de poste des fondateurs et le chiffre « 13 partenaires » (nombre de partenaires cités dans les fiches box).

## Mise à jour (v3.11)
- **Sous-titres des formules** : Essentiel (19,90 €) « Le moment d'équipe » ; Confort (40,00 €) « L'expérience sur-mesure » ; Premium (60,00 €) « Un thème différent chaque mois ».
- **Fiches** : Premium porte l'abonnement à thème et le calendrier des 12 thèmes (`abonnement-premium.html#calendrier`) ; Essentiel reprend le contenu « moment d'équipe » ; Confort ne change que de sous-titre.

## Mise à jour (v3.12)
- **Essentiel** : 3 produits et une activité de cohésion de 10 à 20 minutes (fiche, carte, estimation, FAQ, données structurées).
- **Confort et Premium** : atelier guidé par QR code (ou bon pour une activité locale) et mini-bilan pour le RH ajoutés aux inclusions, avec une question « mini-bilan » dans la mini-FAQ de chaque fiche.

## Mise à jour (v3.13)
- **Visuels des 3 abonnements** (`assets/images/abonnement-*-cozywork-*.jpg`, 1000 × 900, fond prolongé pour les cadres portrait) intégrés aux fiches d'abonnement, aux cartes de l'accueil, aux vignettes du panier et du pop-up, aux balises `og:image`, au JSON-LD et au sitemap. Les images d'origine font environ 500 px de large : fournir des fichiers plus grands donnerait un rendu plus net.

## Mise à jour (v3.13, suite)
- **Nombre de produits par formule** : Essentiel 3, Confort 5, Premium 6.

## Mise à jour (v3.14)
- **CGV retirées** : page `cgv.html`, lien de pied de page et entrée du sitemap supprimés.
- **Page « Notre concept »** : introduction avec photo, ancrage Cambrai / Hauts-de-France, section « Nos partenaires » (4 groupes par box avec leurs partenaires), liste « Dans chaque box » complétée, appel à l'action final.
- **Pop-up du panier** : sélecteur − / + pour les box à la carte (les abonnements se règlent dans le panier). Le pop-up reste ouvert tant qu'on le survole ou qu'on l'utilise.

## Mise à jour (v3.15)
- **Catalogue** : espace réduit entre les box événementielles et les box bien-être & cohésion (classes `catalogue-first` et `catalogue-alt`).

## Mise à jour (v3.16) : fiches produit conformes au cours
- **Titres et méta** : H1 avec mots-clés (sous-titre de H1), balises `<title>`, meta descriptions et accroches orientées bénéfices.
- **Description** : courte (2-3 phrases) sous l'accroche, longue (section « storytelling » avec bénéfices) et inclusions reformulées en avantages. Pas de sélecteur de variante, de fiche technique ni de guide d'utilisation (produits sans variantes, box).
- **Prix et disponibilité** : mention « Disponible sur commande / à la souscription », délai de livraison (5 à 7 jours ouvrés), modes de règlement B2B ; `availability` et `shippingDetails` dans le JSON-LD.
- **Favoris** (mémorisés dans le navigateur, cœur visible sur les cartes du catalogue) et **partage** (LinkedIn, e-mail, copie du lien).

## Mise à jour (v3.17)
- **Premium** : 6 produits locaux par box (au lieu de « 8 à 10 »), partout : fiche, accueil, FAQ, estimation, données structurées.
- **Calendrier des box à thème** : lien présent uniquement sur la fiche Premium (retiré des fiches Essentiel et Confort). Confort a son propre texte « Pour quelles équipes ? ».
