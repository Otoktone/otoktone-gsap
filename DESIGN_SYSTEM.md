# Otoktone Design System

## 1. Présentation

Ce document décrit les styles et comportements présents dans le site. Il sert de repère pour les évolutions futures ; il ne définit pas de composants ni de valeurs qui ne figurent pas déjà dans le code.

Les sources principales sont les CSS Modules `.module.scss` associés aux composants, `src/app/styles/variables.scss` et `src/app/styles/globals.scss`. Les composants cités ci-dessous restent la référence en cas de divergence.

## 2. Identité visuelle et ressources

La palette Sass déclarée dans `src/app/styles/variables.scss` comprend :

| Variable | Valeur |
| --- | --- |
| `$black` | `#040404` |
| `$dark` | `#1a1a1a` |
| `$white` | `#ffffff` |
| `$electric` | `#00f0ff` |
| `$purple` | `#6a0dad` |
| `$pink` | `#ff6ec7` |

La police globale est Geist (`$font-geist-sans: 'Geist', sans-serif`), et le code utilise Geist Mono. Ubuntu est également déclarée dans les variables (`$ubuntu`), sans usage global établi. Les logos sociaux sont les SVG de `public/icons/`.

Le mot-symbole « Otoktone » du header et du footer est actuellement du texte HTML, coloré par `background-clip: text` et une succession de gradients cyan, violet, rose et sombre. Il n’utilise pas d’image de logo dans ces deux emplacements. `public/oda_white.svg` existe et est référencé comme décor du menu mobile ouvert, avec une opacité de `0.05`.

## 3. Header

Le composant `src/app/components/Header/Header.tsx` rend un `<header>` fixe contenant `Navbar`. Il est placé à `top: 10px`, pleine largeur, avec `z-index: 98` ; à partir de `768px`, le décalage haut passe à `20px`. Le header est animé à l’apparition par `fadeIn` dans ce composant.

Le logo textuel se trouve dans `src/app/components/Navbar/Navbar.tsx` et ses règles dans `Navbar.module.scss`. Il est en capitales, Geist, `20px`, poids `300`, opacité `0.8`, et utilise le fond en gradients décrit plus haut pour obtenir sa coloration. Aucun asset image de logo n’est utilisé dans ce lien.

Le conteneur principal a un fond `$black`, une bordure de `1px solid $dark`, un rayon de `20px` et un padding vertical de `10px` avec `20px` horizontal (puis `10px` horizontal à partir de `1200px`). La navigation est limitée à `1400px`.

## 4. Navigation

La navigation principale est rendue dans `src/app/components/Navbar/Navbar.tsx` : Accueil (`/`), Portfolio (`/portfolio`), Profil (`/profil`) et Contact (`/contact`). Le chemin courant ajoute la classe active et `aria-current="page"` ; les règles ne donnent pas de traitement visuel distinct à cette classe active.

Chaque lien contient deux copies du texte (`.text1`, `.text2`) superposées verticalement. Les liens ont une hauteur de `1.1em` et la seconde copie commence à `top: 100%`, en dehors de la zone découpée par `overflow: clip`. `animateLinks` dans `src/app/utils/animation.ts` découpe les deux textes avec SplitType et anime les caractères au survol et au focus : la première ligne monte de `110%`, la seconde de `100%`, sur `0.35s`, avec un échelonnement de `0.015s` et `power2.out`. Ce décalage resserre légèrement les deux lignes en fin de transition. L’animation est nettoyée au démontage. En réduction de mouvement, `animateLinks` ne l’installe pas.

Sur mobile et tablette, un bouton hamburger contrôle un menu plein écran noir qui entre depuis la gauche (`translateX`, `0.35s`). Les liens sont en Geist, poids `800`, taille `10vw`, puis `8vw` à partir de `768px`. Les réseaux sociaux sont centrés en bas. À partir de `1200px`, le menu devient une ligne de navigation visible en permanence, les liens passent à `20px` et poids `500`, et le bouton hamburger disparaît.

Le bouton hamburger est un SVG animé en traits blancs, avec une variation cyan sur le dernier trait à l’ouverture. Il expose `aria-expanded` et `aria-controls`; Échap ferme le menu et replace le focus sur le bouton. En ouverture, le défilement du document est bloqué. Le fond décoratif du menu ouvert référence `public/oda_white.svg`. Les transitions du menu et de l’icône sont désactivées par `prefers-reduced-motion: reduce`.

Les boutons GitHub et LinkedIn utilisent `public/icons/github.svg` et `public/icons/linkedin.svg`, chacun affiché à `20 × 20px`. Ils ouvrent leurs destinations externes dans un nouvel onglet avec `rel="noopener noreferrer"`. Leur conteneur a une bordure `2px solid $dark`, un rayon de `10px` et `20px` de padding. Au survol, deux ombres internes blanches et cyan apparaissent progressivement (`0.35s`). Aucun état hover distinct pour le clavier n’est défini ; l’outline global `:focus-visible` s’applique.

## 5. Boutons, liens et états interactifs

`src/app/styles/globals.scss` applique aux liens la couleur blanche à `0.8` d’opacité. Les liens externes `.blank` ont une petite flèche angulaire violette, qui devient rose au survol (`0.35s`). Les liens dans les paragraphes soulignent leur texte avec une ligne rose qui s’étend sur `0.5s`.

Le style global `:focus-visible` dessine un contour cyan de `2px`, décalé de `4px`, avec une lueur `0 0 10px rgba($electric, 0.35)`. La sélection de texte a un fond blanc à `0.8` d’opacité et un texte `$dark`.

## 6. Footer

`src/app/components/Footer/Footer.tsx` rend le pied de page ; ses styles sont dans `Footer.module.scss`. Le logo est le même mot « Otoktone » en texte capitales, poids `200`, opacité `0.8`, transparent et coloré par les gradients décrits dans la section Identité visuelle. Il n’emploie pas d’image.

Le contact e-mail passe par le composant `src/app/components/Email.tsx` : l’adresse `alexandre.desmot@otoktone.fr` est reconstruite côté client, puis le lien `mailto:` apparaît. Tant que ce JavaScript n’a pas tourné, ce lien n’est pas rendu. Le téléphone est un lien `tel:+33635443347`. Les deux liens affichent des icônes de `public/icons/mail.svg` et `phone.svg` de `20 × 20px`; les boutons ont padding `20px`, bordure de `2px solid $dark`, rayon `10px`. Les icônes ont une opacité de `0.75`. Au survol, la même combinaison d’ombres internes blanche et cyan que les boutons sociaux du header est appliquée.

Les liens sociaux sont Facebook, Instagram et X / Twitter, avec les icônes correspondantes dans `public/icons/`. Ils ouvrent des destinations externes dans un nouvel onglet avec `noopener noreferrer`. Ils utilisent la classe globale `.blank`, donc sa flèche violette devient rose au survol. Le style global de focus visible s’applique également.

Le footer a une bordure supérieure de `1px solid $dark`. Son contenu est en une colonne avec `40px` de padding et de gap ; à partir de `992px`, il adopte trois colonnes et `40px` de padding horizontal. La ligne de copyright est centrée, avec `20px` de padding bas ; son texte et ses liens sont à `15px` et `0.35` d’opacité.

## 7. Hero

Les cinq pages ont une section hero avec un titre `<h1>` contenant généralement deux `<span>` : titre principal et sous-titre. Les conteneurs occupent la hauteur de la fenêtre (avec certaines différences listées ci-dessous). Les arrière-plans des pages internes sont des `div` CSS avec des images WebP de `public/`.

Les titres ont un état CSS visible (`opacity: 0.65`) comme fallback sans JavaScript. Lorsque GSAP fonctionne, `fadeIn` applique une apparition depuis une opacité nulle, sur `1.6s`. Cette initialisation se fait en `useLayoutEffect` pour éviter de masquer le contenu avant que l’animation puisse réellement démarrer. `fadeIn` rend directement l’opacité finale si la préférence de réduction de mouvement est active ou si GSAP échoue.

### Accueil

- **Composant :** `src/app/components/Sections/Hero/Hero.tsx` et `Hero.module.scss`.
- **Structure :** `<section>` contenant le conteneur pleine hauteur, un élément décoratif `.heroBackground`, puis le `<h1>` avec « Otoktone » et « Conception et développement d'applications web ».
- **Fond :** `public/abstract_background_home.webp`, défini une seule fois comme background CSS sur l’élément dédié. Hyperspeed n’est pas intégré ni chargé dans ce hero.
- **Responsive :** hauteur `100dvh` avec minimum `100vh`; padding titre `40px`, puis `80px` à partir de `768px`. Le titre principal est `12vw`; le sous-titre `3.5vw`, puis `2.5vw` à `768px` et `2vw` à `1200px`. L’image est centrée et couvre le fond mobile ; à partir de `768px`, elle est cadrée à droite et sa hauteur suit celle du hero (`background-size: auto 100%`) sans déformation.
- **Effets :** GSAP anime l’opacité de l’élément background de `0` à `0.55` sur `1.8s`. L’opacité CSS `0.55` reste le fallback sans JavaScript ou en cas d’échec GSAP.
- **Mouvement réduit :** le helper `fadeIn` applique directement l’opacité finale ; le background est immédiatement visible.

### Portfolio

- **Composant :** `src/app/portfolio/components/Hero/HeroPortfolio.tsx` et `HeroPortfolio.module.scss`.
- **Structure :** section avec fond en `div`, puis `<h1>` avec « Otoktone » dans un span dédié et le sous-titre « Portfolio ».
- **Fond :** `public/abstract_background_portfolio.webp`, couvrant le conteneur, opacité `0.65`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`. À partir de `768px`, titre centré.
- **Effets :** fondu de fond et titre ; animation ScrollTrigger distincte qui agrandit le titre principal jusqu’à l’échelle `75` et le translate verticalement pendant le défilement. Cette animation est omise en mouvement réduit.

### Profil

- **Composant :** `src/app/profil/components/Hero/HeroProfile.tsx` et `HeroProfile.module.scss`.
- **Structure :** fond en `div`, puis `<h1>` avec « Alexandre Desmot » et « Développeur web ».
- **Fond :** `public/abstract_background_profile.webp`, couvrant le conteneur, opacité `0.5`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `3.5vw`; principal centré et `8vw` dès `768px`, puis `6.5vw` à `1200px`.
- **Effets :** fondu du fond et du titre ; le titre descend selon le défilement avec ScrollTrigger. Le mouvement de défilement est omis en mouvement réduit.

### Contact

- **Composant :** `src/app/contact/components/Hero/HeroContact.tsx` et `HeroContact.module.scss`.
- **Structure :** fond en `div`, puis `<h1>` avec « Otoktone » et « Contact ».
- **Fond :** `public/abstract_background_contact.webp`, couvrant et centré, opacité `0.8`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`; texte centré dès `768px`.
- **Effets :** fondu GSAP du fond et du titre. En mouvement réduit, les éléments restent immédiatement lisibles.

### Mentions légales

- **Composant :** `src/app/mentions/components/Hero/HeroMentions.tsx` et `HeroMentions.module.scss`.
- **Structure :** fond en `div`, puis `<h1>` avec « Otoktone » et « Mentions légales ».
- **Fond :** `public/abstract_background_mentions.webp`, couvrant le conteneur, positionné à droite, opacité `0.35`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`; texte centré dès `768px`.
- **Effets :** fondu GSAP du fond et du titre. En mouvement réduit, les éléments restent immédiatement lisibles.

## 8. Project Cards

Le site a deux implémentations indépendantes. Elles utilisent toutes deux `<article>`, mais gardent leurs propres structures, styles et interactions. Ne pas les uniformiser lors de leur évolution.

### Homepage

`src/app/components/Sections/Project/Project.tsx` rend trois articles distincts et contient directement leurs titres, technologies et descriptions JSX. Leur ordre est Otoktone, Vortex, FRED GAFFORI. Les descriptions comportent des liens externes ; il n’y a pas de lien global sur chaque carte ni d’animation GSAP de carte.

La structure de chaque article est `.projectTitle` (titre `h4`, sous-titre `h5`, puis badge technologique), `.projectImage` (`next/image`, dimensions déclarées `650 × 315`, chargement différé) et `.projectContent` (paragraphe justifié). Les images s’affichent à `width: 100%`, `height: 100%`, opacité `0.85` et `object-fit: contain`.

Les styles propres sont dans `src/app/components/Sections/Project/Project.module.scss`. Les cartes n’ont pas de gradient de fond ; deux petits angles de bordure blanche marquent le haut gauche et le bas droit. Le titre est uppercase, poids `300`, taille `8vw` (puis `4vw` à `768px`), ligne `1`. Le sous-titre est poids `200`, opacité `0.75`, taille `4vw` (puis `2vw` à `768px`). La technologie est un badge unique sous le sous-titre, avec padding `5px 10px`, bordure `2px solid $dark`, rayon `10px`, taille `12px`, poids `600`, couleur `$electric` à `0.5` et l’ombre CSS indiquée dans la feuille.

Sur mobile, les articles empilent titre, image et contenu, avec padding et gap de `20px`. À partir de `768px`, chaque article devient une grille à deux colonnes : l’image alterne gauche/droite selon l’ordre et titre/texte occupent l’autre colonne. Le conteneur passe à `80px 20px` de padding et `80px` de gap à `768px`, puis `120px` de gap à `992px`.

### Portfolio

`src/app/portfolio/components/Main/Main.tsx` rend séparément les quatre projets depuis `src/app/portfolio/components/Main/projectsData.tsx`. Cette page conserve son ordre, ses descriptions, images et technologies propres. Les données contiennent un champ `link`, mais le rendu de carte ne l’utilise pas ; les liens intégrés dans les descriptions gardent leur comportement actuel.

La structure de chaque article est `.projectCardHero` (titre `h3`, sous-titre `h4`, puis image) suivi de `.projectCardContent` (badges technologiques et description). Les images utilisent `next/image`, dimensions déclarées `650 × 315`, chargement différé, largeur et hauteur `100%`, opacité `0.85` et `object-fit: contain`.

Les styles se trouvent dans `src/app/portfolio/components/Main/Main.module.scss`. Les cartes ont un rayon de `5px`, un padding `20px` (puis `25px` à `768px`) et un gap de `20px`. Jusqu’à `991px`, le gradient à `150deg` va du noir à l’anthracite puis alterne par position entre cyan, violet et rose ; l’accent final a une opacité de `0.5` à `55%`. À partir de `992px`, les cartes forment une grille à deux colonnes sans padding propre, avec un gradient à `140deg` noir / anthracite / violet à `75%` et opacité `0.75`. Un angle blanc marque le coin supérieur gauche.

Le titre principal est uppercase, poids `300`, taille `clamp(40px, 6vw, 70px)` ; le sous-titre est poids `200`, taille `clamp(20px, 3vw, 40px)`, ligne `1`, opacité `0.75`. Les technologies sont des badges avec gap `5px`, padding `5px 10px`, bordure `$dark` de `2px`, rayon `10px`, taille `12px`, poids `600` et texte blanc à `0.5`. En desktop, le bloc `.projectCardHero` reçoit `30px` de padding en haut et côtés ; les badges sont placés en haut à droite du bloc description. Le conteneur portfolio passe à `80px 20px` dès `768px`, et à un écart vertical de `120px` dès `992px`.

L’apparition ScrollTrigger est spécifique au Portfolio : déclenchement à `top 75%`, carte révélée par opacité et translation verticale (`40px`, `0.6s`, `power3.out`), puis éléments du titre et badges révélés en séquence. `prefers-reduced-motion` évite cette animation. Les Skill Cards pourront faire l’objet d’une évolution distincte inspirée de certains effets, tout en gardant leur contenu et leur identité ; elles ne sont pas modifiées ici.

## 9. Effets visuels et animations

Les utilitaires partagés sont dans `src/app/utils/animation.ts` : `fadeIn`, `fadeInStaggered` et `animateLinks`. Ils consultent `prefers-reduced-motion`. Plusieurs animations de page utilisent GSAP et ScrollTrigger ; leurs différences sont documentées dans chaque hero ci-dessus. Le composant Hyperspeed et ses réglages résident dans `src/app/components/Sections/Hero/`.

Les transitions récurrentes clairement identifiables sont `0.35s` pour les boutons et certains liens, `0.5s` pour le soulignement des liens de paragraphe, et `0.35s` pour l’ouverture du menu mobile. Les autres durées varient selon l’effet et sont spécifiées près de leurs composants.

## 10. Responsive

Les seuils présents comprennent `768px`, `992px` et `1200px`. Ils sont écrits directement dans les feuilles Sass ; aucun système centralisé de breakpoints n’est déclaré. Le menu passe à la navigation horizontale à `1200px`, tandis que le footer passe à trois colonnes à `992px`.

## 11. Conventions et éléments restant à définir

- Les styles de composants sont organisés dans des CSS Modules Sass colocalisés, avec variables partagées importées depuis `src/app/styles/variables.scss`.
- Les styles globaux, couleurs de focus, typographie du document, styles de liens et règles de base sont dans `src/app/styles/globals.scss`.
- Il n’existe pas d’échelle centralisée de tailles de texte ou d’espacements ; les tailles sont définies au composant, souvent en `vw`.
- Les rayons clairement réutilisés ici sont `20px` pour le conteneur du header et `10px` pour les boutons de contact/réseaux. Aucun token global de rayon n’est déclaré.
- L’ombre de référence du conteneur de navigation est `0px 5px 18px hsla(0, 0%, 80%, 0.1)` : décalage horizontal `0`, vertical `5px`, flou `18px`, couleur blanche/grise à `10%`. Elle n’est pas déclarée comme variable partagée. Les boutons sociaux du header et les liens de contact du footer partagent une autre ombre interne au survol : `rgba($white, 0.1) -30px -30px 60px -12px inset` et `rgba($electric, 0.15) -60px -30px 60px -18px inset`.
- Les états actifs ont un traitement visuel spécifique uniquement lorsqu’une règle le définit explicitement ; la navigation signale la page courante avec `aria-current`, mais n’a pas de style actif distinct.
- Les valeurs globales de focus, ainsi que les règles hover décrites plus haut, sont les états interactifs identifiés. Les variantes spécifiques de focus pour chaque lien restent à définir lorsqu’elles ne sont pas héritées du style global.
- Une échelle formelle de typographie, d’espacement, de rayons, de breakpoints et de niveaux d’ombre reste à définir.
