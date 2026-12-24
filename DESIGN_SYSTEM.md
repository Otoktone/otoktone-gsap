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

Le composant `src/app/components/global/Header/Header.tsx` rend un `<header>` fixe contenant `Navbar`. Il est placé à `top: 10px`, pleine largeur, avec `z-index: 98` ; à partir de `768px`, le décalage haut passe à `20px`. Le header est animé à l’apparition par `fadeIn` dans ce composant.

Le logo textuel se trouve dans `src/app/components/global/Navbar/Navbar.tsx` et ses règles dans `Navbar.module.scss`. Il est en capitales, Geist, `20px`, poids `300`, opacité `0.8`, et utilise le fond en gradients décrit plus haut pour obtenir sa coloration. Aucun asset image de logo n’est utilisé dans ce lien.

Le conteneur principal a un fond `$black`, une bordure de `1px solid $dark`, un rayon de `20px` et un padding vertical de `10px` avec `20px` horizontal (puis `10px` horizontal à partir de `1200px`). La navigation est limitée à `1400px`.

## 4. Navigation

La navigation principale est rendue dans `src/app/components/global/Navbar/Navbar.tsx` : Accueil (`/`), Portfolio (`/portfolio`), Profil (`/profil`) et Contact (`/contact`). Le chemin courant ajoute la classe active et `aria-current="page"` ; les règles ne donnent pas de traitement visuel distinct à cette classe active.

Chaque lien contient deux copies du texte (`.text1`, `.text2`) superposées verticalement. Les liens ont une hauteur de `1.1em` et la seconde copie commence à `top: 100%`, en dehors de la zone découpée par `overflow: clip`. `animateLinks` dans `src/app/utils/animation.ts` découpe les deux textes avec SplitType et anime les caractères au survol et au focus : la première ligne monte de `110%`, la seconde de `100%`, sur `0.35s`, avec un échelonnement de `0.015s` et `power2.out`. Ce décalage resserre légèrement les deux lignes en fin de transition. L’animation est nettoyée au démontage. En réduction de mouvement, `animateLinks` ne l’installe pas.

Sur mobile et tablette, un bouton hamburger contrôle un menu plein écran noir qui entre depuis la gauche (`translateX`, `0.35s`). Les liens sont en Geist, poids `800`, taille `10vw`, puis `8vw` à partir de `768px`. Les réseaux sociaux sont centrés en bas. À partir de `1200px`, le menu devient une ligne de navigation visible en permanence, les liens passent à `20px` et poids `500`, et le bouton hamburger disparaît.

Le bouton hamburger est un SVG animé en traits blancs, avec une variation cyan sur le dernier trait à l’ouverture. Il expose `aria-expanded` et `aria-controls`; Échap ferme le menu et replace le focus sur le bouton. En ouverture, le défilement du document est bloqué. Le fond décoratif du menu ouvert référence `public/oda_white.svg`. Les transitions du menu et de l’icône sont désactivées par `prefers-reduced-motion: reduce`.

Les boutons GitHub et LinkedIn utilisent `public/icons/github.svg` et `public/icons/linkedin.svg`, chacun affiché à `20 × 20px`. Ils ouvrent leurs destinations externes dans un nouvel onglet avec `rel="noopener noreferrer"`. Leur conteneur a une bordure `2px solid $dark`, un rayon de `10px` et `20px` de padding. Au survol, deux ombres internes blanches et cyan apparaissent progressivement (`0.35s`). Aucun état hover distinct pour le clavier n’est défini ; l’outline global `:focus-visible` s’applique.

## 5. Boutons, liens et états interactifs

`src/app/styles/globals.scss` applique aux liens la couleur blanche à `0.8` d’opacité. Les liens externes `.blank` ont une petite flèche angulaire violette, qui devient rose au survol (`0.35s`). Les liens dans les paragraphes soulignent leur texte avec une ligne rose qui s’étend sur `0.5s`.

Le style global `:focus-visible` dessine un contour cyan de `2px`, décalé de `4px`, avec une lueur `0 0 10px rgba($electric, 0.35)`. La sélection de texte a un fond blanc à `0.8` d’opacité et un texte `$dark`.

Le bouton global `src/app/components/global/ScrollUp/ScrollUp.tsx` utilise `ScrollButton.module.scss` : diamètre `48px`, bordure `2px solid $dark` et fond `$black` à `0.9` d’opacité. Il est fixe à `24px` du bas et de la droite, apparaît après `400px` de défilement et reste au-dessous de la bannière de cookies (`z-index: 98`). Il remonte au haut du document avec un défilement fluide, passe en comportement `auto` sous `prefers-reduced-motion` et applique une respiration discrète au bouton entier, désactivée lorsque le mouvement réduit est demandé.

## 6. Footer

`src/app/components/global/Footer/Footer.tsx` rend le pied de page ; ses styles sont dans `Footer.module.scss`. Le logo est le même mot « Otoktone » en texte capitales, poids `200`, opacité `0.8`, transparent et coloré par les gradients décrits dans la section Identité visuelle. Il n’emploie pas d’image.

Le contact e-mail passe par le composant `src/app/components/global/Email.tsx` : l’adresse `alexandre.desmot@otoktone.fr` est reconstruite côté client, puis le lien `mailto:` apparaît. Tant que ce JavaScript n’a pas tourné, ce lien n’est pas rendu. Le téléphone est un lien `tel:+33635443347`. Les deux liens affichent des icônes de `public/icons/mail.svg` et `phone.svg` de `20 × 20px`; les boutons ont padding `20px`, bordure de `2px solid $dark`, rayon `10px`. Les icônes ont une opacité de `0.75`. Au survol, la même combinaison d’ombres internes blanche et cyan que les boutons sociaux du header est appliquée.

Les liens sociaux sont Facebook, Instagram et X / Twitter, avec les icônes correspondantes dans `public/icons/`. Ils ouvrent des destinations externes dans un nouvel onglet avec `noopener noreferrer`. Ils utilisent la classe globale `.blank`, donc sa flèche violette devient rose au survol. Le style global de focus visible s’applique également.

Le footer a une bordure supérieure de `1px solid $dark`. Son contenu est en une colonne avec `40px` de padding et de gap ; à partir de `992px`, il adopte trois colonnes et `40px` de padding horizontal. La ligne de copyright est centrée, avec `20px` de padding bas ; son texte et ses liens sont à `15px` et `0.5` d’opacité.

## 7. Hero

Les Hero sont volontairement animés : leurs fadeIn de background et leurs animations de titre font partie de la direction artistique Otoktone. Ce sont des effets à préserver lors d’une correction technique. Ne pas les supprimer, les simplifier, les rendre statiques ou uniformiser les animations sans demande explicite, y compris au nom de la robustesse, du mouvement réduit ou du SEO.

Les six Hero forment un ensemble cohérent et partagent la même composition DOM et la même initialisation GSAP :

```tsx
<section>
    <div className="heroContainer">
        <div className="heroBackground" aria-hidden="true" />
        <div className="heroHeaderTitle">
            <h1>
                <span className="mainTitle">…</span>
                <span className="subTitle">…</span>
            </h1>
        </div>
    </div>
</section>
```

Les noms de classes du conteneur et du background restent propres à chaque module CSS, tandis que `.heroHeaderTitle` désigne le conteneur du titre sur les six pages. Le conteneur principal règle la hauteur et le positionnement du Hero. Chaque composant utilise `backgroundRef` et `h1Ref`. Le background décoratif est rendu avec `style={{ opacity: 0 }}` et `aria-hidden="true"`; GSAP anime ensuite son opacité vers la cible propre à la page. Les animations sont regroupées dans `gsap.context()` et nettoyées au démontage avec `ctx.revert()`. Aucun script global ne modifie le DOM avant l’hydratation.

Le `<h1 ref={h1Ref}>` contient deux spans : titre principal puis sous-titre. Les six titres utilisent `fadeIn(h1Ref.current, 0, 0.65, 1.6)`. L’utilitaire `fadeIn` utilise `power1.out` par défaut et, si `prefers-reduced-motion` est actif, applique directement l’opacité finale. Portfolio conserve en plus son ScrollTrigger de défilement propre au titre principal. Ne pas modifier ces conventions ni rendre les backgrounds statiques sans demande explicite ; toute évolution doit préserver la cohérence de l’ensemble et les effets spécifiques indiqués ci-dessous.

### Accueil

- **Composant :** `src/app/components/sections/Hero/Hero.tsx` et `Hero.module.scss`.
- **Structure :** `section#hero` → `.heroHeaderContainer` → `.heroBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** `public/abstract_background_home.webp`, défini une seule fois comme background CSS sur l’élément dédié. Hyperspeed n’est pas intégré ni chargé dans ce hero.
- **Responsive :** hauteur `100dvh` avec minimum `100vh`; padding titre `40px`, puis `80px` à partir de `768px`. Le titre principal est `12vw`; le sous-titre `3.5vw`, puis `2.5vw` à `768px` et `2vw` à `1200px`. L’image utilise `background-size: cover` et `background-position: right` à tous les breakpoints.
- **Effets :** `fadeIn(backgroundRef.current, 0, 0.75, 1.8)` anime le background vers `0.75` sur `1.8s` (`power1.out`). Le titre utilise `fadeIn(h1Ref.current, 0, 0.65, 1.6)`.
- **Mouvement réduit :** le helper applique directement les cibles d’opacité.

### Portfolio

- **Composant :** `src/app/portfolio/components/Hero/HeroPortfolio.tsx` et `HeroPortfolio.module.scss`.
- **Structure :** `section#heroPortfolio` → `.heroPortfolioContainer` → `.heroPortfolioBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** `public/abstract_background_portfolio.webp`, couvrant le conteneur, opacité `0.65`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`. À partir de `768px`, titre centré.
- **Effets :** le background utilise `fadeIn(backgroundRef.current, 0, 0.65, 1.6)` et le titre `fadeIn(h1Ref.current, 0, 0.65, 1.6)`. Le ScrollTrigger existant agrandit `.mainTitle` jusqu’à l’échelle `75` et le translate de `-40vh` avec `scrub: 0.5` ; il est conservé indépendamment du fadeIn du `<h1>`.
- **Mouvement réduit :** `fadeIn` applique immédiatement les opacités finales ; le ScrollTrigger de mise à l’échelle n’est pas créé.

### Profil

- **Composant :** `src/app/profil/components/Hero/HeroProfile.tsx` et `HeroProfile.module.scss`.
- **Structure :** `section#heroProfile` → `.heroProfileContainer` → `.heroBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** `public/abstract_background_profile.webp`, couvrant le conteneur, opacité `0.5`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `3.5vw`; principal centré et `8vw` dès `768px`, puis `6.5vw` à `1200px`.
- **Effets :** le background utilise `fadeIn(backgroundRef.current, 0, 0.5, 1.6)` et le titre `fadeIn(h1Ref.current, 0, 0.65, 1.6)`. Aucun ScrollTrigger n’est utilisé dans ce Hero.
- **Mouvement réduit :** le helper applique directement les cibles d’opacité.

### Contact

- **Composant :** `src/app/contact/components/Hero/HeroContact.tsx` et `HeroContact.module.scss`.
- **Structure :** `section#heroContact` → `.heroContactContainer` → `.heroContactBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** `public/abstract_background_contact.webp`, couvrant et centré, opacité `0.8`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`; texte centré dès `768px`.
- **Effets :** le background utilise `fadeIn(backgroundRef.current, 0, 0.8, 1.6)` et le titre `fadeIn(h1Ref.current, 0, 0.65, 1.6)`.
- **Mouvement réduit :** `fadeIn` applique immédiatement les opacités finales.

### Mentions légales

- **Composant :** `src/app/mentions/components/Hero/HeroMentions.tsx` et `HeroMentions.module.scss`.
- **Structure :** `section#heroMentions` → `.heroMentionsContainer` → `.heroMentionsBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** `public/abstract_background_mentions.webp`, couvrant le conteneur, positionné à droite, opacité `0.35`.
- **Responsive :** hauteur `100vh`, minimum `50vh`, padding horizontal `40px`. Titre principal `12vw`, sous-titre `6.5vw`, puis `5vw` à `1200px`; texte centré dès `768px`.
- **Effets :** le background utilise `fadeIn(backgroundRef.current, 0, 0.35, 1.6)` et le titre `fadeIn(h1Ref.current, 0, 0.65, 1.6)`.
- **Mouvement réduit :** `fadeIn` applique immédiatement les opacités finales.

### Accessibilité

- **Composant :** `src/app/accessibilite/components/Hero/HeroAccessibilite.tsx` et `HeroAccessibilite.module.scss`.
- **Structure :** `section#heroAccessibilite` → `.heroAccessibiliteContainer` → `.heroAccessibiliteBackground[aria-hidden="true"]` et `.heroHeaderTitle` → `h1` → `.mainTitle` et `.subTitle`.
- **Fond :** image prévue à `public/abstract_background_accessibilite.webp`, couvrant le conteneur, positionnée à droite, opacité `0.35`. Le fichier image reste à fournir.
- **Responsive :** reprend les dimensions et règles de typographie du Hero Mentions.
- **Effets :** le background utilise `fadeIn(backgroundRef.current, 0, 0.35, 1.6)` et le titre `fadeIn(h1Ref.current, 0, 0.65, 1.6)`.
- **Mouvement réduit :** `fadeIn` applique immédiatement les opacités finales.

## 8. Cards

Les trois présentations ci-dessous sont indépendantes. Elles ont des contenus, structures, styles et comportements distincts ; aucune règle commune de composant ou de rendu ne les relie.

### Skill Card — Homepage

**Sources :** `src/app/components/sections/Skills/Skills.tsx` et `Skills.module.scss`.

**Rôle et structure :** la section rend une `div.skillsContainer` contenant cinq `div.skillCard`. Chaque carte présente un `<h3>` (intitulé) et un `<p>` (description courte). Les données sont locales au composant. Il ne s’agit pas d’un `<article>` et la carte n’est pas un lien.

**Style :** `#skills` est une grille de pleine largeur, avec débordement masqué et une bordure supérieure `1px solid $dark`. Le conteneur commence avec `80px 20px` de padding, une colonne et `40px` de séparation verticale (`20px` horizontal). Une carte a `20px` de padding, une hauteur de `50vw`, un fond `rgba($dark, 0.65)`, un rayon de `2px`, un contour transparent de `1px` et une ombre initialement transparente. Son contenu est distribué en colonne avec `space-between`.

Le `<h3>` est en Geist Mono, en capitales, avec un repère carré de `7.5 × 7.5px` précédé de `20px` de padding. Le titre et le repère sont cyan `$electric` à `0.5`. Le paragraphe est en Geist Sans, poids `300`, taille `4vw` sur petit écran, ligne normale et blanc à `0.5`. Les deux textes désactivent la sélection utilisateur. Pas de bordure permanente autour de la carte.

**Responsive et disposition :** à `768px`, le conteneur est limité à `95vw`, passe à deux colonnes et les cartes mesurent `35vw` de haut ; leur padding devient `1.5vw 2vw` et le paragraphe `2.5vw`. À `992px`, le comportement d’activation passe du scroll au hover ; le titre reçoit un petit angle blanc en haut à droite. À `1200px`, la grille a quatre colonnes, les cartes font `25vw` de haut et les cinq éléments occupent les emplacements explicitement associés à leur ordre dans la feuille (`nth-child(n + 1)` jusqu’à `nth-child(n + 5)`) ; le texte de paragraphe passe à `1.5vw`.

**Interactions et animation :** sous `992px`, `Skills.tsx` crée pour chaque carte un ScrollTrigger (`top 45%` à `bottom 40%`) qui ajoute/retire la classe CSS Module `.active` en entrant ou sortant de la zone, dans les deux sens. À partir de `992px`, `:hover` applique le traitement visuel actif. L’état actif renforce le fond à `$dark` `0.9`, ajoute contour cyan `rgba($electric, 0.2)`, lueur `0 0 12px 2px rgba($electric, 0.8)` et ombre interne `inset 0 0 12px 2px rgba($electric, 0.05)` ; titres, repères et paragraphes deviennent plus opaques (`0.75`). Les changements de carte, de texte et de repère utilisent des transitions `0.4s` ou `0.35s ease-in-out` selon la propriété. Aucun traitement de focus spécifique ni interaction clavier de carte n’est défini.

Cette card de compétence est une vignette textuelle sans image, alors que les deux Project Cards incluent une image et une description de projet.

### Project Article — Homepage

**Sources :** `src/app/components/sections/Project/Project.tsx` et `Project.module.scss`.

**Rôle et structure :** cette section met en avant trois projets codés directement dans le JSX, dans l’ordre Otoktone, Vortex, FRED GAFFORI. Chaque `article.projectArticle` contient `.projectTitle` (titre `<h4>`, sous-titre `<h5>`, stack `.projectTitleStack` et son `<span>`), `.projectImage` (`next/image`, dimensions déclarées `650 × 315`, lazy loading) et `.projectContent` (paragraphe). La description comprend des liens intégrés ; l’article lui-même n’est pas un lien. Les sous-titres passent par `splitText`. Aucun GSAP ou ScrollTrigger de carte n’est défini dans ce composant.

**Classes et apparence :** les articles ont `position: relative`, `20px` de padding et de gap, et s’empilent en colonne sur mobile. Deux angles blancs de `10 × 10px` décorent le coin haut gauche et bas droit, avec transition `0.35s ease-in-out`. La carte ne reçoit pas de gradient ni de fond spécifique. Les images sont à `width/height: 100%`, `object-fit: contain`, opacité `0.85` et rayon `2px`. Le paragraphe est justifié.

Le titre `.projectTitle h4` est en capitales, poids `300`, ligne `1`, taille `8vw` sur mobile puis `4vw` à partir de `768px`. Le sous-titre `h5` est poids `200`, opacité `0.75`, taille `4vw`, puis `2vw`. `.projectTitleStack` est une rangée avec `5px` de gap et `20px` de marge haute. Son badge a `5px 10px` de padding, bordure `2px solid $dark`, rayon `10px`, taille `12px`, poids `600`, `$electric` à `0.5` et l’ombre `0px 5px 18px hsla(0, 0%, 80%, 0.1)`.

**Alternance responsive :** avant `768px`, ordre vertical titre → image → description. Dès `768px`, chaque article devient une grille de deux colonnes avec `40px` de gap. Cette alternance dépend de l’ordre des articles :

- `:nth-child(even)` place titre en colonne gauche, ligne supérieure (`1 / 1 / 2 / 2`), aligné en bas ; l’image occupe la colonne droite sur les deux lignes et la description la cellule en bas à gauche.
- `:nth-child(odd)` place l’image en colonne gauche sur deux lignes ; titre en haut à droite, aligné en bas et à droite, texte aligné à droite, stack justifiée à droite ; description en bas à droite.

Le conteneur fait `max-width: 1400px`, avec padding `40px 20px` et gap `40px` sur petit écran, `80px 20px` et gap `80px` dès `768px`, puis gap `120px` à `992px`. L’alternance et les alignements desktop sont propres à cette présentation homepage.

### Project Card — Portfolio

**Sources :** `src/app/portfolio/components/Main/Main.tsx`, `Main.module.scss` et données de `projectsData.tsx`.

**Rôle et structure :** la liste rend les projets de la page Portfolio dans leur ordre de données. Chaque `<article className={styles.projectCard}>` contient `.projectCardHero`, composé de `.projectTitle` (`<h3>` titre et `<h4>` sous-titre) et de `.projectImage`, puis `.projectCardContent` composé de `.projectTech` (un badge `<span>` par technologie) et `.projectDescription`. L’image `next/image` utilise les dimensions déclarées `650 × 315` et le lazy loading. Les données alimentent le contenu ; le champ `link` n’est pas utilisé par le rendu des cards. Les éventuels liens dans les descriptions conservent leur propre comportement.

**Fond et couleurs :** sous `992px`, `.projectCard` reçoit un gradient `150deg` commun du noir opaque (`rgba(0, 0, 0, 1)`, `0%`) à l’anthracite (`rgba(26, 26, 26, 0.52)`, `55%`), puis l’accent à `100%` avec alpha `0.5`. L’accent varie selon la position :

| Sélecteur | Accent du gradient |
| --- | --- |
| `:nth-child(3n + 1)` | `$electric` (`#00f0ff`) |
| `:nth-child(3n + 2)` | `$purple` (`#6a0dad`) |
| `:nth-child(3n + 3)` | `$pink` (`#ff6ec7`) |

À partir de `992px`, la règle desktop remplace le gradient positionnel par un même gradient `140deg` pour toutes les cartes : noir opaque à `0%`, anthracite `rgba(26, 26, 26, 0.52)` à `75%`, violet `rgba(106, 13, 173, 0.75)` à `100%`. Cette différence de breakpoint est spécifique au Portfolio. Un angle décoratif blanc de `10 × 10px` est tracé en haut à gauche en desktop.

**Typographie et dimensions :** rayon `5px`, padding `20px`, gap `20px`, largeur `100%` ; le padding devient `25px` à `768px`. Le titre est uppercase, poids `300`, taille `clamp(40px, 6vw, 70px)`. Le sous-titre est poids `200`, `clamp(20px, 3vw, 40px)`, ligne `1`, opacité `0.75`. Les images occupent `100%` en largeur et hauteur, opacité `0.85`, `object-fit: contain` et rayon `2px`. Le bloc Content est vertical avec `10px` entre technologies et description. Les technologies s’enveloppent, avec `5px` de gap, badges `5px 10px`, bordure `2px solid $dark`, rayon `10px`, taille `12px`, poids `600`, blanc à `0.5`. La description utilise une grille avec `10px` de séparation et `10px 0` de padding.

À partir de `768px`, le conteneur passe à `80px 20px`. À partir de `992px`, le conteneur a `120px` de séparation verticale et chaque carte devient une grille `minmax(0, 1fr)` sur deux colonnes, sans padding propre. `.projectCardHero` reçoit `30px 30px 0` ; l’image reçoit `10px 0 30px`. Le contenu est aligné en bas, avec `30px` de padding ; les technologies sont positionnées en haut à droite et la description reçoit `20px 10px` de padding.

**Animation :** `Main.tsx` anime les cards avec GSAP/ScrollTrigger à `top 75%`. La carte apparaît depuis opacité `0` et translation verticale `40px`, durée `0.6s`, `power3.out`. Les enfants du titre apparaissent depuis `y: 20`, durée `0.4s`, `power2.out`, stagger `0.05`; les badges depuis `y: 10`, durée `0.3s`, `power2.out`, stagger `0.05`. Les timelines se rejouent en entrée/sortie (`play reverse play reverse`). `prefersReducedMotion()` empêche l’installation de cette animation. Ces mouvements et gradients appartiennent à la variante Portfolio ; ils ne s’appliquent ni aux Project Articles homepage ni aux Skill Cards.

## 9. Effets visuels et animations

Les utilitaires partagés sont dans `src/app/utils/animation.ts` : `fadeIn`, `fadeInStaggered` et `animateLinks`. Ils consultent `prefers-reduced-motion`. Plusieurs animations de page utilisent GSAP et ScrollTrigger ; leurs différences sont documentées dans chaque hero ci-dessus. Le composant Hyperspeed et ses réglages résident dans `src/app/components/sections/Hero/`.

Les transitions récurrentes clairement identifiables sont `0.35s` pour les boutons et certains liens, `0.5s` pour le soulignement des liens de paragraphe, et `0.35s` pour l’ouverture du menu mobile. Les autres durées varient selon l’effet et sont spécifiées près de leurs composants.

## 10. Responsive

Les seuils présents comprennent `768px`, `992px` et `1200px`. Ils sont écrits directement dans les feuilles Sass ; aucun système centralisé de breakpoints n’est déclaré. Le menu passe à la navigation horizontale à `1200px`, tandis que le footer passe à trois colonnes à `992px`.

## 11. Conventions et éléments restant à définir

### Pages de contenu

Les pages éditoriales et informatives (actuellement Mentions légales et Accessibilité) utilisent le socle global `src/app/styles/contentPages.scss`, chargé par le point d’entrée unique `src/app/styles/main.scss`. Le layout importe uniquement `main.scss` pour les styles globaux. Chaque page applique `contentPage` à sa section et `contentPage__container` à son conteneur de contenu. Les composants de route gardent leur contenu et leur structure HTML ; ils ne portent pas de copie locale des règles communes.

Le socle définit la largeur maximale de `1200px`, les espacements de section et de conteneur, la bordure supérieure, les trois halos atmosphériques, les titres `h2`, les paragraphes, les listes et les angles décoratifs du conteneur. Le padding horizontal du conteneur est réduit à `28px` sous `600px`. La typographie et les liens héritent des règles globales, y compris le focus visible et le comportement de lien défini dans `globals.scss`.

Le fond atmosphérique est la seule variante commune autorisée à ce stade : un halo `$electric` dominant, accompagné de halos `$purple` et `$pink`, avec les opacités et positions déclarées dans `contentPages.scss`. Il doit rester discret derrière le texte et réutiliser exclusivement les couleurs de la palette. Toute évolution future des halos se fait dans cette définition partagée, sans redéclaration par page. Les variantes typographiques ou décoratives propres à une page ne sont à ajouter que lorsqu’un besoin de contenu le justifie.

Pour créer une page de contenu, importer et appliquer les deux classes existantes dans sa structure, puis garder dans son composant uniquement le contenu et les particularités réellement nécessaires. Ne pas recopier le fond ou les règles éditoriales dans un CSS Module de route.

- Les styles de composants sont organisés dans des CSS Modules Sass colocalisés, avec variables partagées importées depuis `src/app/styles/variables.scss`.
- `src/app/styles/main.scss` est l’unique point d’entrée des styles globaux et charge `variables.scss`, `globals.scss` et `contentPages.scss` avec Sass `@use`. `layout.tsx` importe uniquement ce fichier.
- Les styles globaux, couleurs de focus, typographie du document, styles de liens et règles de base sont définis dans `src/app/styles/globals.scss`.
- Il n’existe pas d’échelle centralisée de tailles de texte ou d’espacements ; les tailles sont définies au composant, souvent en `vw`.
- Les rayons clairement réutilisés ici sont `20px` pour le conteneur du header et `10px` pour les boutons de contact/réseaux. Aucun token global de rayon n’est déclaré.
- L’ombre de référence du conteneur de navigation est `0px 5px 18px hsla(0, 0%, 80%, 0.1)` : décalage horizontal `0`, vertical `5px`, flou `18px`, couleur blanche/grise à `10%`. Elle n’est pas déclarée comme variable partagée. Les boutons sociaux du header et les liens de contact du footer partagent une autre ombre interne au survol : `rgba($white, 0.1) -30px -30px 60px -12px inset` et `rgba($electric, 0.15) -60px -30px 60px -18px inset`.
- Les états actifs ont un traitement visuel spécifique uniquement lorsqu’une règle le définit explicitement ; la navigation signale la page courante avec `aria-current`, mais n’a pas de style actif distinct.
- Les valeurs globales de focus, ainsi que les règles hover décrites plus haut, sont les états interactifs identifiés. Les variantes spécifiques de focus pour chaque lien restent à définir lorsqu’elles ne sont pas héritées du style global.
- Une échelle formelle de typographie, d’espacement, de rayons, de breakpoints et de niveaux d’ombre reste à définir.

## 12. Références graphiques générales

Ces propriétés sont des références du design system, pas des obligations à appliquer à chaque composant. Les composants qui ont un traitement visuel particulier conservent leur identité.

### Bordure standard

```scss
border: 2px solid $dark;
```

Cette bordure est notamment utilisée sur les éléments sociaux. Elle sert aussi de référence pour les champs de formulaire, sauf lorsqu’un composant possède une variante particulière. Le hover peut ajouter un traitement `box-shadow` sans changer la couleur de la bordure.

### Ombre standard

```scss
box-shadow: 0px 5px 18px hsla(0, 0%, 80%, 0.1);
```

Cette ombre constitue une référence visuelle réutilisable ; elle n’est pas imposée aux composants dont les besoins graphiques appellent une autre ombre ou aucune ombre.
