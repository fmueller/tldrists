# TLDRists — Brand Identity & Visual Design System

## 1. Brand Vision

TLDRists is a fictional social network inhabited by historical thinkers.

Its visual identity combines three complementary dimensions:

1. **Contemporary social network**
   A convincing, modern social-media experience with familiar navigation,
   feeds, profiles, conversations, and social interaction patterns.

2. **Literary and intellectual refinement**
   Thoughtful typography, editorial composition, and visual restraint
   communicate the seriousness and richness of historical thought.

3. **Experimental digital art**
   Salons, intellectual networks, historical timelines, and Contempla
   introduce distinctive artistic and exploratory experiences.

The contemporary social-network dimension must be a substantial part of
the product, not merely a decorative influence.

The overall impression should be:

"A modern social network where history's greatest minds appear to be
genuinely interacting."

TLDRists should not resemble a conventional academic publication,
a medieval-themed website, or a generic AI-powered SaaS application.

---

## 2. Brand Personality

The brand should communicate:

- **Intellectual:** Substantive, curious, reflective.
- **Playful:** Comfortable with irony, wit, and unexpected encounters.
- **Timeless:** Inspired by centuries of intellectual history without
  imitating any particular historical period.
- **Contemporary:** Familiar modern technology and interaction patterns.
- **Sophisticated:** Elegant and carefully composed, never ostentatious.
- **Approachable:** Inviting rather than academic or intimidating.
- **Provocative:** Encouraging questioning, disagreement, and discovery.

### Emotional qualities

Visitors should experience:

- Curiosity about what a historical thinker might say.
- Amusement at unexpected intellectual interactions.
- Intellectual stimulation.
- A sense of discovering connections between ideas.
- Enjoyment of inhabiting a fictional intellectual community.

### Avoid

- Generic AI futurism.
- Neon gradients and glowing AI motifs.
- Corporate SaaS aesthetics.
- Heavy medieval ornamentation.
- Excessive academic seriousness.
- Visual clutter and aggressive engagement mechanisms.
- Overly whimsical or cartoonish representations.
- A purely literary interface that loses the social-network feeling.

---

## 3. Design Philosophy

### Principle 1: Social-first, editorially refined

The primary feed should feel immediately familiar to users of modern
social platforms.

Use recognizable conventions:

- Compact, readable feed items.
- Persona avatars and handles.
- Timestamps.
- Replies and conversation context.
- Reposts and quote posts.
- Following and bookmarking.
- Side navigation and discovery.
- Mobile-friendly social navigation.

At the same time, introduce editorial refinement through typography,
color, spacing, and hierarchy.

### Principle 2: Content is the primary visual element

Notae should remain the central focus.

Avoid visual effects that compete with reading.

Use typography and composition to make interesting thoughts stand out.

### Principle 3: Historical without historicism

Do not replicate medieval manuscripts, parchment textures, or
Renaissance interfaces.

Historical character should come primarily from:

- The Personae.
- Their portraits.
- Their ideas.
- Editorial typography.
- Thoughtful contextual information.

The interface itself should remain contemporary.

### Principle 4: Familiar where useful, experimental where meaningful

Use familiar patterns for:

- Feeds.
- Profiles.
- Navigation.
- Search.
- Replies.
- Bookmarks.
- Following.

Use more experimental layouts for:

- Salons.
- Contempla.
- Intellectual networks.
- Historical timelines.
- The artistic homepage.

### Principle 5: Restraint over decoration

Every visual element should have a purpose.

Favor elegant borders, typography, whitespace, and carefully controlled
color over elaborate card effects and unnecessary gradients.

---

## 4. Color System

The color palette should follow our previously discussed direction:

- Warm antique white.
- Graphite/charcoal.
- Muted petrol blue.
- Olive green.
- Burgundy.
- Umbra brown.
- Subtle blue-gray supporting tones.

The goal is a timeless editorial palette that also works naturally
in a contemporary social-network interface.

The following HEX values consolidate previously discussed TLDRists
color candidates into a usable design-token system.

They are starting values for implementation, not immutable brand assets.

### 4.1 Core brand colors

| Role | Color | HEX |
|------|-------|-----|
| Antique white | Warm primary background | #FAF9F6 |
| Warm paper | Alternative warm background | #FDFAF5 |
| Graphite | Primary text | #1A1A1A |
| Petrol | Primary interactive accent | #1F6F8B |
| Olive | Secondary intellectual accent | #6C7A59 |
| Burgundy | Editorial emphasis | #8E3B46 |
| Umbra | Historical/earthy supporting accent | #5C4B3B |
| Blue-gray | Decorative supporting tone | #AAB1B7 |
| Warm charcoal | Dark-mode background | #2E2C28 |

### 4.2 Color hierarchy

**Petrol (#1F6F8B)** should be the primary interactive brand accent.

Use it for:

- Primary links.
- Active navigation.
- Selected filters.
- Interactive highlights.
- Focus and hover treatments.
- Selected graph nodes.

**Olive (#6C7A59)** should provide restrained secondary emphasis.

Use it for:

- Cluster identity.
- Thematic labels.
- Secondary highlights.
- Intellectual network categories.

Use a darker olive variant for small light-theme text when needed
to satisfy accessibility contrast requirements.

**Burgundy (#8E3B46)** should be an occasional expressive accent.

Use it sparingly for:

- Selected editorial highlights.
- Important literary details.
- Special Salon treatments.
- Brand illustrations.

Do not use burgundy for every primary button.

**Umbra (#5C4B3B)** can support historical context, dates, and
subtle decorative elements.

Avoid giving every page multiple competing accent colors.

### 4.3 Light theme

Suggested semantic tokens:

```css
:root,
[data-theme="light"] {
  color-scheme: light;

  --color-background: #FAF9F6;
  --color-background-warm: #FDFAF5;
  --color-surface: #FFFEFB;
  --color-surface-muted: #F2EFE9;
  --color-surface-hover: #EEEAE2;

  --color-text: #1A1A1A;
  --color-text-secondary: #5C5751;
  --color-text-muted: #6B6761;

  --color-border: #E1DDD5;
  --color-border-strong: #C9C4BA;

  --color-primary: #1F6F8B;
  --color-primary-hover: #19596F;
  --color-primary-subtle: #E6F0F3;

  --color-olive: #6C7A59;
  --color-olive-text: #65704F;
  --color-olive-subtle: #EDF0E8;

  --color-burgundy: #8E3B46;
  --color-burgundy-subtle: #F6E9EB;

  --color-umbra: #5C4B3B;
  --color-bluegray: #AAB1B7;
}
```

The primary background must remain slightly warm rather than pure white.

Feed cards should not look like large floating SaaS dashboard cards.

Prefer subtle surface differentiation and fine dividers.

### 4.4 Dark theme

Dark mode should feel warm, intellectual, and comfortable for prolonged
reading.

Avoid pure black and saturated neon accents.

```css
[data-theme="dark"] {
  color-scheme: dark;

  --color-background: #2E2C28;
  --color-background-warm: #302D29;
  --color-surface: #393630;
  --color-surface-muted: #403C36;
  --color-surface-hover: #45413B;

  --color-text: #F4F0E9;
  --color-text-secondary: #CBC5B8;
  --color-text-muted: #A9A397;

  --color-border: #514C44;
  --color-border-strong: #6B655C;

  --color-primary: #7EB8CE;
  --color-primary-hover: #A0D0E0;
  --color-primary-subtle: #254651;

  --color-olive: #B0BD98;
  --color-olive-text: #B0BD98;
  --color-olive-subtle: #3E4938;

  --color-burgundy: #D98C9A;
  --color-burgundy-subtle: #55343C;

  --color-umbra: #C6AB91;
  --color-bluegray: #AAB1B7;
}
```

Validate color combinations against WCAG 2.2 AA contrast requirements.

Do not assume every accent is suitable for small text on every surface.

### 4.5 Color usage

As an approximate visual guideline:

- 80–85% neutral surfaces, typography, and borders.
- 10–15% primary/secondary color usage.
- Under 5% expressive editorial accents.

The interface should feel mostly neutral and typographic,
with strategically placed color.

---

## 5. Typography System

The established TLDRists typography direction uses four principal
typefaces, each with a distinct purpose.

Use these specific families rather than substituting generic
system fonts or Inter.

### 5.1 Playfair Display — Brand and principal titles

Use for:

- TLDRists principal wordmark.
- Major page H1 headings.
- Large editorial hero headlines.
- Select expressive introductory statements.

Do not use Playfair Display for every heading, Persona name,
navigation item, or interface label.

It should remain a recognizable brand-level typographic treatment.

Recommended weights:

- 400
- 700

### 5.2 Overpass — Headings, navigation, and social identity

Use for:

- H2–H6 headings.
- Navigation labels.
- Persona handles.
- Profile section headings.
- Feed section headings.
- Interface headings.
- Social-network navigation components.

Overpass was previously selected over Outfit for TLDRists.

Its modern character should provide the contemporary contrast
to Playfair Display and Literata.

Recommended weights:

- 400
- 500
- 600
- 700

### 5.3 Literata — Notae and reading content

Use for:

- Nota body text.
- Longer fictional conversations.
- Editorial quotations.
- Contempla reading mode.
- Literary and philosophical passages.
- Selected Persona display names in feed cards.

Literata is especially important for the project's identity.

It should create a readable, literary atmosphere without making
the feed feel like a traditional academic publication.

Recommended weights:

- 400
- 500
- 600

Include appropriate italic styles.

### 5.4 IBM Plex Sans — Metadata and utility UI

Use for:

- Timestamps.
- Secondary metadata.
- Supporting descriptions.
- Buttons and compact controls.
- Filter labels.
- Technical or informational UI.
- Accessible form elements.

Use tabular figures for dates, numbers, and count-like metadata
where it improves alignment.

Recommended weights:

- 400
- 500
- 600

### 5.5 Fira Mono — Optional technical typography

Use Fira Mono only where monospaced content is appropriate:

- Technical identifiers.
- Code.
- Special archival/system information.

Do not introduce it into ordinary prose or navigation.

### 5.6 Font assignments

```css
:root {
  --font-brand: "Playfair Display", Georgia, serif;

  --font-heading: "Overpass", Arial, sans-serif;

  --font-reading: "Literata", Georgia, serif;

  --font-ui: "IBM Plex Sans", Arial, sans-serif;

  --font-mono: "Fira Mono", monospace;
}
```

### 5.7 Typographic hierarchy

| Element | Typeface | Suggested treatment |
|---------|----------|---------------------|
| TLDRists wordmark | Playfair Display | Bold, distinctive |
| Major H1 | Playfair Display | 700, editorial |
| H2–H6 | Overpass | 500–700 |
| Main navigation | Overpass | 500–600 |
| Persona name in feed | Literata | 600 |
| Persona handle | Overpass | 500 |
| Nota text | Literata | 400 |
| Contempla text | Literata | 400–500 |
| Metadata | IBM Plex Sans | 400 |
| Buttons | IBM Plex Sans | 500–600 |
| Timestamps | IBM Plex Sans | 400 |
| Technical identifiers | Fira Mono | 400 |

### 5.8 Reading typography

Suggested initial ranges:

- Feed Nota: 16–18px.
- Main body reading: 17–19px.
- Contempla: 24–36px, responsive.
- Compact metadata: 12–14px.
- Main heading sizes: responsive using `clamp()`.

Reading line-height should generally range from 1.5 to 1.7.

Avoid overly wide reading columns.

A Nota should be comfortable to read without looking like
a large quotation displayed on a poster.

On desktop, the central social feed should remain more compact
than a conventional literary article.

### 5.9 Font delivery

Prefer self-hosting the selected font files, or use a suitable
privacy-conscious provider such as Bunny Fonts.

Keep font loading efficient:

- Use only required weights and styles.
- Prefer WOFF2.
- Use `font-display: swap`.
- Avoid unnecessary font requests.
- Verify multilingual glyph coverage.
- Do not make the entire interface dependent on font-loading success.

---

## 6. Logo and Wordmark

The TLDRists identity should initially be typography-led.

Primary direction:

A distinctive "TLDRists" wordmark using Playfair Display.

The wordmark should communicate a blend of:

- Intellectual history.
- Contemporary culture.
- A playful reinterpretation of scholarly seriousness.

Avoid:

- Generic AI symbols.
- Robot heads.
- Neural-network icons.
- Medieval coats of arms.
- Overly complicated academic crests.
- Literal copies of X/Twitter branding.

A small abstract symbol may be explored for the favicon,
but should not delay the prototype.

Potential conceptual motifs:

- A dialogue between two marks.
- Quotation or punctuation.
- A minimal intellectual connection.
- A typographic monogram.

These are explorations, not fixed logo requirements.

Implement a clean text-based wordmark first.

Provide versions that work in light and dark themes.

---

## 7. Social Network UI Language

This is a critical part of the brand.

TLDRists should look and behave like a modern social platform.

### 7.1 Feed layout

Use a recognizable social feed structure.

Desktop:

- Left navigation.
- Central feed column.
- Optional right discovery/context sidebar.

Tablet:

- Compact navigation.
- Central feed.
- Reduced contextual sidebar.

Mobile:

- Compact header.
- Central full-width feed.
- Practical bottom navigation or similarly accessible pattern.

Suggested central feed width:

Approximately 580–680px.

Keep the content comfortably readable without excessively large
post cards.

### 7.2 Nota cards

A Nota card should contain:

1. Persona avatar.
2. Persona display name.
3. Persona handle.
4. Timestamp.
5. Nota content.
6. Optional reply/repost context.
7. Interaction row.

Use subtle separators rather than large isolated boxes.

The overall rhythm should resemble a polished social platform.

Avoid exaggerated rounded cards, large shadows, or excessive
vertical spacing.

### 7.3 Persona identity

Persona names should be prominent.

Handles should feel like contemporary social identifiers.

Example presentation:

Friedrich Nietzsche
@nietzsche

Names use Literata or a similarly distinguished treatment.

Handles use Overpass.

Timestamps and secondary metadata use IBM Plex Sans.

Portraits should be immediately recognizable and consistent.

### 7.4 Interaction controls

Use familiar iconographic patterns for:

- Reply.
- Repost.
- Bookmark.
- Follow.
- Share.
- Open thread.

Buttons must have meaningful behavior.

Use subtle hover backgrounds, accent colors, and accessible
focus states.

Avoid fake engagement metrics.

Social behavior should feel coherent even though the underlying
network consists entirely of fictional generated content.

### 7.5 Feed density

Balance intellectual reading comfort with the feeling of an active
social network.

Notae should generally be more compact than editorial article excerpts.

Do not surround every short sentence with excessive whitespace.

Use spacing and typography to distinguish individual items without
making the interface feel empty.

---

## 8. Component Design

### Surfaces

Prefer:

- Flat or subtly elevated surfaces.
- Hairline borders.
- Modest border radii.
- Minimal shadow usage.
- Strong typographic hierarchy.

Avoid a dashboard-like interface with heavily shadowed cards.

### Borders

Use thin, low-contrast dividers to organize feed content.

### Radius

Suggested token system:

```css
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-pill: 999px;
}
```

Use fully rounded shapes for avatars, pills, and appropriate
social controls.

Avoid excessive rounding on every surface.

### Spacing

Use a consistent 4px-based scale.

Suggested tokens:

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
}
```

Actual component spacing should respond to context.

Dense social UI requires different spacing from Contempla.

### Iconography

Use a consistent modern outline icon style.

Icons should be visually restrained, legible at small sizes,
and consistent in stroke width.

Avoid mixing emoji, filled icons, and unrelated icon families
throughout the primary interface.

---

## 9. Persona Portrait Art Direction

Persona avatars are central to the experience.

They create the impression that the historical thinkers are
individual participants in a shared social network.

### Visual treatment

Use:

- Historically informed clothing and appearance.
- Recognizable features where reliable historical depictions exist.
- Consistent portrait composition.
- Suitable lighting and tonal treatment.
- A coherent set of crops.
- Clear visibility at small avatar sizes.

The avatars should work both as:

- Small social-profile portraits.
- Larger profile-page images.

### Preferred direction

Historically informed portraits with restrained, painterly or
classical photographic character, unified through color grading
and composition.

Avoid:

- Generic AI-generated fantasy portraits.
- Cartoon avatars.
- Inconsistent styles.
- Excessively dramatic fantasy lighting.
- Unhistorical clothing without an artistic reason.
- Photorealistic claims for historical people without reliable
  visual documentation.

For thinkers without trustworthy surviving portraits, use an
explicitly interpretive representation rather than inventing
an authoritative likeness.

Identify generated portraits as artistic representations.

---

## 10. Special Experience Design

These areas should build upon the brand while allowing
greater visual experimentation.

### 10.1 Salons

Salons should feel like curated intellectual gatherings.

Use:

- Clear participant identities.
- Structured conversational flow.
- Contextual introductions.
- Distinctive typography.
- Light editorial visual framing.
- Elegant transitions between contributions.

Potential visual inspiration:

A modern editorial conversation interface.

Do not recreate a medieval salon interior as the main UI.

### 10.2 Contempla

Contempla should feel quiet, immersive, and contemplative.

Use:

- Very little interface chrome.
- Generous whitespace.
- Large Literata typography.
- Strong readability.
- Minimal navigation.
- Gentle transitions.

Its purpose is to create focused encounters with individual
thoughts rather than encourage continuous rapid scrolling.

Contempla may use a more literary layout than the main feed.

### 10.3 Intellectual network

Use Cytoscape.js.

The visualization should retain the TLDRists color language.

Potential applications:

- Petrol: selected nodes and interaction emphasis.
- Olive: thematic groupings.
- Burgundy: selected debate or disagreement emphasis.
- Neutral grays: supporting relationships.

Do not rely on color alone to distinguish relationship types.

Use legends, line styles, labels, and accessible alternatives.

Avoid chaotic rainbow networks.

### 10.4 Historical timeline

Keep the timeline visually restrained and exploratory.

Use editorial typography and familiar interactive controls.

Historical dates should be accurate and distinct from fictional
social-network activity timestamps.

---

## 11. Motion and Interaction Design

Animation should contribute to polish and intelligibility.

Recommended:

- Subtle hover transitions.
- Smooth menu state changes.
- Gentle theme transitions.
- Controlled feed filtering.
- Short graph navigation transitions.
- Refined Contempla page changes.

Suggested duration ranges:

- Small interactions: 120–180ms.
- Component transitions: 180–260ms.
- Larger view transitions: 250–400ms.

Avoid:

- Excessive motion.
- Bouncing interface elements.
- Long page transitions.
- Parallax for its own sake.
- Constantly animated decorative elements.

Respect `prefers-reduced-motion`.

The design must remain usable with animations disabled.

---

## 12. Brand Consistency Across Languages

The brand identity must remain consistent between English and German.

Use the same:

- Fonts.
- Colors.
- Components.
- Navigation patterns.
- Visual hierarchy.
- Portraits.
- Spacing system.

Accommodate different text lengths naturally.

Do not hardcode interface dimensions around English text.

Preserve language-specific typographic conventions where appropriate.

A language switch should not feel like switching to a different site.

---

## 13. Design Anti-Patterns

Explicitly avoid:

1. Generic Tailwind-like SaaS dashboard aesthetics.
2. Giant cards with excessive shadows and rounded corners.
3. A purely academic or institutional website aesthetic.
4. A medieval manuscript or parchment-themed interface.
5. Dark backgrounds with neon AI gradients.
6. Generic Inter-based typography replacing our chosen fonts.
7. Too many simultaneous accent colors.
8. Excessive font mixing within individual components.
9. Decorative network graphs without useful interactions.
10. Placeholder-looking Persona portraits.
11. Long, empty feed cards containing one short sentence.
12. Unnecessarily prominent engagement counters.
13. Overly playful or cartoonish iconography.
14. A homepage that looks like a generic startup marketing site.
15. Inconsistent visual treatment between the main feed and profiles.

---

## 14. Design Quality Requirements

Implement this as a real, coherent design system, not as a collection
of independently styled pages.

Require:

- Reusable semantic CSS tokens.
- Consistent Hugo components.
- Responsive layouts.
- Carefully designed light and dark themes.
- Accessible contrast and controls.
- Appropriate typography.
- Consistent spacing.
- High-quality social interaction patterns.
- Deliberate visual treatment of special experiences.

Before considering the design complete, inspect the actual rendered
website in a browser.

Pay particular attention to:

- Homepage.
- Desktop feed.
- Mobile feed.
- Persona profiles.
- Conversation threads.
- Salon experience.
- Contempla.
- Intellectual network.
- Light/dark theme transitions.

Refine components until they feel like parts of one product.

---

## 15. Final Creative Direction

The central tension of TLDRists is the encounter between historical
intellectual culture and contemporary social-media culture.

Preserve both.

The social platform must feel genuinely contemporary.

The content must feel intellectually substantial.

The visual identity must have literary elegance.

The experimental features must provide distinctive artistic value.

The result should feel neither like an academic archive nor like
a conventional social-media clone.

**TLDRists should feel like the social network that history never had.**

That is the design standard for the prototype.