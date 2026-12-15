# TLDRists — Full-Experience Website Prototype

## Your role and mission

You are a senior product engineer, frontend architect, and digital product designer.

Your task is to **implement a complete, functional, high-fidelity prototype of TLDRists**, a multilingual, open-source digital art project that simulates a social network inhabited by historical thinkers.

Do not merely create a specification, component showcase, or static mockup. Implement the website, create representative content, connect the interactions, run the tests, and make the result locally explorable.

Treat this as an early version of a real product. The implementation should be maintainable and potentially reusable in production.

The most important success criterion is experiential:

**Does TLDRists feel like a believable, intellectually engaging social network with a distinctive artistic identity?**

Prioritize this over infrastructure complexity.

---

# 1. Product vision

TLDRists is a fictional social network populated by historical thinkers from philosophy, theology, literature, political thought, and science.

Historical personalities, called **Personae**, publish short AI-generated fictional posts called **Notae**.

They exchange ideas, respond to one another, disagree, quote and repost other Personae, and participate in curated intellectual conversations called **Salons**.

The project explores what could happen if people separated by centuries, civilizations, and intellectual traditions could converse in a contemporary social-media environment.

Examples:

- Friedrich Nietzsche and Søren Kierkegaard debate faith, authenticity, and despair.
- Hannah Arendt and George Orwell discuss political power, language, and truth.
- Augustine and Thomas Aquinas debate grace, freedom, and reason.
- Simone Weil challenges contemporary assumptions about work and attention.
- Hypatia and Ibn Rushd discuss philosophical inquiry across different historical contexts.

These are fictional encounters, not historical reconstructions of actual conversations.

## Core principles

1. Intellectual depth in the format of brevity.
2. Historically recognizable, distinctive voices.
3. Surprising encounters between different intellectual traditions.
4. Accessible, playful discovery of ideas.
5. Clear distinction between historical facts and generated fiction.
6. Artistic and educational value rather than engagement maximization.
7. A convincing social-network experience without real user accounts.

Avoid turning the project into a conventional quotation website or an ordinary Twitter clone with historical portraits.

The network itself should feel like an evolving fictional intellectual community.

---

# 2. Fixed technical architecture

These decisions are already settled. Do not replace them without a genuine implementation blocker.

## Foundation

- Static site generator: **Hugo**
- Frontend interactivity: **Vanilla TypeScript**
- Asset pipeline: **Hugo Pipes**, including `js.Build`
- CSS: **Modern vanilla CSS**
- Design system: CSS custom properties/design tokens
- Template composition: reusable Hugo partials
- Graph visualization: **Cytoscape.js**
- Package manager: **pnpm**
- TypeScript: strict mode
- Formatting and linting: ESLint and Prettier
- Unit testing: Vitest
- Browser testing: Playwright
- CI: GitHub Actions
- Static hosting target: bunny.net only

Do not introduce React, Vue, Angular, Alpine.js, Tailwind CSS, SCSS, Next.js, Astro, or a general-purpose UI component framework.

Use native browser APIs and progressive enhancement where practical.

## Hugo build requirements

Use Hugo's supported asset pipeline for TypeScript bundling, tree shaking, minification, and fingerprinting.

Run TypeScript type checking separately with `tsc --noEmit`.

Use Hugo's native asset processing for CSS and images where appropriate.

Verify compatibility with the chosen Hugo version and document the minimum supported version.

Do not introduce Vite or webpack as a second frontend build system unless an unavoidable compatibility problem is demonstrated.

## Repository structure

TLDRists is intended to be a monorepo with the following main components:

- `generator/`: Python content-generation infrastructure.
- `website/`: Hugo website.
- `.github/workflows/`: automation and CI.

Inspect the existing repository before creating or modifying files. Preserve existing architecture and conventions where possible.

For this prototype, work primarily within `website/` and the relevant root-level tooling and configuration.

Do not implement the Python LLM generation system.

The website must, however, be designed so that a future Python generator can publish content into its Markdown structure.

---

# 3. Multilingual requirements

The website must support English and German from the beginning.

Use Hugo's native multilingual functionality.

Configuration:

- Default language: English (`en`)
- English pages at the root URL, without `/en/`
- German pages under `/de/`
- `defaultContentLanguageInSubdir: false`

Examples:

- `/`
- `/notae/`
- `/personae/nietzsche/`
- `/de/`
- `/de/notae/`
- `/de/personae/nietzsche/`

The language switcher must preserve the visitor's current page if the corresponding translation exists.

Implement localized navigation, labels, descriptions, page titles, metadata, and content.

Use language-aware links rather than hardcoding URL prefixes.

Include appropriate `lang` attributes, canonical URLs, and `hreflang` metadata.

Content translations should share stable identities and translation keys.

If a page lacks a translation, provide a clearly labeled fallback instead of silently presenting another language as though it were translated.

For the initial fixture dataset, aim for complete English and German coverage.

The information architecture should accommodate future Italian, French, Spanish, and Portuguese translations without requiring a redesign.

---

# 4. Content model and architecture

Use **Hugo Markdown leaf bundles with structured frontmatter** as the published content format.

Example:

- `website/content/notae/{id}/index.en.md`
- `website/content/notae/{id}/index.de.md`
- `website/content/personae/{slug}/index.en.md`
- `website/content/personae/{slug}/index.de.md`

Use stable Nota IDs (ULID or UUID) and stable Persona slugs.

Define a consistent, documented frontmatter schema.

## Nota metadata

A Nota should support:

- Stable unique ID
- Translation key
- Author Persona
- Fictional publication timestamp
- Content type
- Language
- Cluster or thematic tags
- Parent Nota ID when it is a reply
- Referenced Nota ID for quotes or reposts
- Conversation/thread association
- Optional Salon association
- Optional editorial/source metadata

Required content types:

- Original Nota
- Reply
- Repost
- Quote/repost with commentary

Ensure that relationships are resolved from stable IDs rather than URL strings.

A repost should refer to its original Nota, not duplicate its content as an unrelated post.

## Persona metadata

Include:

- Stable slug
- Display name
- Historical lifespan
- Historical period
- Intellectual traditions
- Short biography
- Longer contextual biography
- Principal themes
- Associated clusters
- Portrait/avatar
- Optional historical source references

Separate historically grounded information from fictional characterization.

## Other content

Use Hugo Markdown content for individually addressable Clusters and Salons where appropriate.

Structured YAML or JSON data files are acceptable for relationships, graph metadata, and other structured indexes.

Do not introduce a database.

Generate any JSON indexes needed by interactive views during the static build.

Provide at least a basic content-integrity validation test to catch duplicate IDs, dangling reply references, and missing required relationships.

---

# 5. Initial content dataset

Create a believable fictional community using approximately **12 Personae and at least 60 distinct Notae**, with English and German versions.

The Notae should be generated or authored once, curated, and committed as static fixtures.

No runtime LLM calls and no provider API keys are required.

## Proposed initial Personae

Use this cast unless there is a compelling content-quality reason to adjust one or two selections:

1. Augustine of Hippo
2. Thomas Aquinas
3. Ibn Rushd (Averroes)
4. Søren Kierkegaard
5. Friedrich Nietzsche
6. Hannah Arendt
7. George Orwell
8. Hypatia of Alexandria
9. Baruch Spinoza
10. Simone Weil
11. Mary Wollstonecraft
12. Confucius

This selection intentionally spans eras, disciplines, intellectual traditions, and cultural contexts.

Do not portray these twelve people as interchangeable modern commentators.

## Content diversity

Include:

- Standalone philosophical or theological observations
- Brief arguments
- Questions
- Dry humor and occasional irony
- Critiques of another Persona's position
- Short replies
- Multi-post exchanges
- Quote posts
- Reposts
- Cross-cultural or cross-century encounters

Include at least:

- 60 distinct canonical Notae, with their translations
- 10 meaningful reply chains
- 6 quotes or reposts
- 2 curated Salon conversations
- 4 thematic Clusters with meaningful overlap

Avoid repetitive aphorisms or generic inspirational messages.

Aim for varied lengths, styles, tones, and degrees of complexity.

For example, Nietzsche should not write exactly like Augustine, and Orwell should not simply sound like Arendt.

Personae may refer to present-day subjects, but such comments must be recognizably speculative fictional interpretations grounded in their respective intellectual frameworks.

Do not fabricate historical quotations or attribute newly generated sentences to actual books.

Label generated content clearly as fictional.

## Content quality considerations

Use historically defensible interpretations where possible.

Avoid anachronistic claims about what historical thinkers literally knew or said.

Take special care with thinkers from non-European traditions.

Translate the meaning and voice of each Nota naturally, rather than mechanically translating word for word.

The content should be strong enough to evaluate whether someone would actually want to continue reading.

---

# 6. Overall visual direction

The website should combine three identities:

**1. Contemporary social network — a substantial part of the core experience**

The feed, profiles, threads, navigation, following, and bookmarking should feel as polished and intuitive as a modern social platform.

**2. Literary/editorial refinement**

Typography, composition, readability, and visual rhythm should reflect the seriousness and richness of the intellectual material.

**3. Experimental digital artwork**

The graph visualization, Salons, historical timeline, and Contempla experience should explore more expressive, distinctive interaction patterns.

The product should not look like a generic AI SaaS dashboard, traditional academic portal, or medieval-themed website.

Use strong visual hierarchy, deliberate whitespace, recognizable interaction patterns, refined icons, subtle animation, and historically appropriate imagery.

## Typography

Previously discussed candidates:

- Playfair Display for the principal brand/hero treatment
- Literata for long-form reading or Notae
- Overpass for headings and navigation
- IBM Plex Sans for metadata

Use these as starting points, but reduce the number of typefaces if that improves coherence, legibility, or performance.

## Themes

Implement polished light and dark modes.

Use a restrained editorial palette, potentially involving warm off-white, dark ink/charcoal, muted green or petrol accents, and subtle secondary surfaces.

Dark mode must be intentionally designed rather than mechanically inverted.

Use semantic design tokens for colors, spacing, typography, radii, borders, and shadows.

## Responsive design

Support:

- Large desktop
- Laptop/tablet
- Mobile

On desktop, a recognizable social-network navigation structure with a central content column is desirable.

On mobile, use a genuinely mobile-first navigation experience, potentially including bottom navigation.

Avoid horizontal scrolling, oversized cards, awkward typography, and inaccessible tiny controls.

## Interaction polish

Use tasteful hover feedback, transitions, content expansion, and state changes.

Respect `prefers-reduced-motion`.

Animations must serve the experience, not dominate it.

Accessibility should target WCAG 2.2 AA fundamentals: semantic markup, keyboard operation, visible focus, adequate contrast, readable text, and accessible controls.

---

# 7. Information architecture and pages

Build the following integrated experiences.

## 7.1 Homepage — `/`

Create a distinctive entry point introducing the concept and inviting visitors to explore.

The homepage should combine editorial presentation with an immediate preview of the fictional social network.

Include:

- TLDRists branding
- Concise project explanation
- Featured Notae
- Featured Personae
- Featured conversation or Salon
- Clear access to the main feed
- A visible explanation of the fictional/AI-generated nature of the project

Do not create a long marketing landing page that delays access to the actual product.

## 7.2 Main Notae feed — `/notae/`

This is the central experience.

Show chronological Notae with:

- Persona avatar
- Name
- Appropriate metadata
- Relative or absolute fictional publication time
- Nota text
- Reply context
- Quote/repost attribution
- Tags or cluster links
- Interaction controls

The feed must feel like a living social network, not a sequence of identical quotations.

Implement working:

- Feed navigation
- Filters by Persona
- Filters by Cluster
- Chronological ordering
- Opening a Nota
- Following its author
- Bookmarking
- Sharing/copying a permalink

Do not implement fake user-generated replies, fake engagement counters, or dead buttons.

Any numbers shown must be derived from actual sample data or explicitly presented as simulated.

## 7.3 Individual Nota pages

Provide dedicated permalink pages.

Display the Nota, contextual conversation, parent/child reply relationships, and related Personae or Clusters where appropriate.

Make it straightforward to follow the discussion backward and forward.

Support deep linking.

## 7.4 Persona profiles — `/personae/`

Include a searchable/filterable directory of historical thinkers.

Each Persona detail page should contain:

- Portrait
- Name and historical dates
- Short biography
- Intellectual traditions
- Main themes
- Associated Clusters
- Historical context
- Fictional TLDRists Notae feed
- Relationships to other Personae
- Follow control

The design should feel like a social profile enriched with intellectually useful context.

## 7.5 Clusters — `/clusters/`

Create a discovery experience around intellectual communities.

Example Clusters:

- Faith, Reason & Existence
- Power, Freedom & Society
- Ancient Philosophy & Inquiry
- Ethics, Humanity & Critique

Allow Personae to belong to multiple Clusters.

Each Cluster page should display:

- Description
- Member Personae
- Relevant Notae
- Important discussions
- Connections to other Clusters

Cluster filters should have functional navigation and appropriate empty states.

## 7.6 Salons — `/salons/`

Implement a dedicated Salon interface.

A Salon is a curated intellectual conversation between several Personae around a specific question.

Provide at least two complete Salons.

Examples:

- "Is faith compatible with radical freedom?"
- "Can truth survive political power?"

The Salon UI should distinguish itself from ordinary reply threads through improved conversational structure, thematic context, and participant information.

Allow visitors to navigate between contributions and open the participating Personae.

Salons are editorially staged experiences, not interactive live AI chats.

Do not imply that visitors can submit questions to real-time LLM agents.

## 7.7 Contempla — `/contempla/`

Implement an immersive, contemplative reading mode.

Characteristics:

- One Nota prominently displayed at a time
- Minimal interface chrome
- Generous whitespace
- Excellent typography
- Previous/next navigation
- Random Nota discovery
- Link to the full Nota
- Link to its Persona
- Keyboard support
- Mobile-friendly interactions

This should feel meaningfully different from the feed.

## 7.8 Intellectual network — `/explore/network/`

Use Cytoscape.js to create a working interactive relationship graph.

Nodes represent Personae.

Edges represent meaningful relationships.

Differentiate:

- Historical intellectual influence
- Historical disagreement or documented interaction
- Shared intellectual themes
- Fictional TLDRists conversations

Never present a fictional cross-century conversation as an actual historical relationship.

Use distinct visual styles and an explanatory legend.

Implement:

- Zoom
- Pan
- Node selection
- Persona detail preview
- Navigation to Persona pages
- Cluster filtering
- Relationship-type filtering
- Clear/reset controls

The visualization must be useful, not merely decorative.

Make it performant with the initial 12 Personae and architect it to remain reasonable with a few hundred.

Use a keyboard-accessible list-based alternative for graph exploration.

Avoid introducing D3 or Sigma.js for this feature.

## 7.9 Historical timeline — `/explore/timeline/`

Build an interactive timeline using Hugo templates, CSS, and Vanilla TypeScript.

Show Personae positioned in their actual historical periods.

Support filtering and navigation to profiles.

Clearly distinguish historical lifespans from fictional Nota publication timestamps.

Optionally provide a separate fictional activity view, but do not conflate the two time axes.

The timeline should help visitors discover intellectual connections across centuries.

## 7.10 Richer discovery

Provide at least a basic search or discovery interface for Personae, Notae, and themes.

Client-side search over a build-generated JSON index is sufficient.

Support appropriate empty states and meaningful result links.

Avoid introducing a search service or backend.

---

# 8. Simulated social features

Implement following and bookmarking as client-side functionality.

Use `localStorage` with a versioned, namespaced storage format and stable IDs.

Required behavior:

- Follow/unfollow Persona
- Bookmark/unbookmark Nota
- View saved Notae
- Optionally filter the feed to followed Personae
- Persist interactions across reloads
- Handle unavailable or corrupted local storage gracefully

Make it clear that these preferences are stored locally on the visitor's device.

No account creation, authentication, backend API, or synchronization is necessary.

Do not display fake login forms or controls that imply functionality that does not exist.

Use actual buttons with accessible labels and state feedback.

Implement graceful fallbacks where possible if JavaScript is unavailable.

---

# 9. Data relationships and consistency

The social experience depends on content relationships being correct.

Treat IDs and data relationships as first-class domain concepts.

A reply must resolve to its parent.

A repost must resolve to its original.

A Salon must refer to actual participating Personae and existing Notae.

A relationship graph edge must refer to two valid Personae.

Build the appropriate indexes from the canonical static content rather than maintaining unrelated, manually synchronized copies of the same information.

For historically asserted influence or correspondence, either provide verifiable provenance or label the relationship more cautiously as thematic.

Keep fictional TLDRists interactions explicitly separate from documented historical connections.

Do not infer historical influence simply from similarity of ideas.

The website must never rely on a live content generation service to render these relationships.

---

# 10. Assets and Persona avatars

Portraits are an important part of creating believable social identities.

Prefer original, historically informed, aesthetically consistent character portraits.

If image generation is available, use it to create suitable fictional representations.

Otherwise, create polished original illustrations or use appropriately licensed historical imagery with documented attribution.

Avoid generic placeholder avatars, broken image references, stock-photo aesthetics, or inconsistent portrait treatment.

Clearly distinguish generated portraits from authentic historical depictions.

Optimize and size assets appropriately for the feed and profile views.

Use meaningful alternative text.

Do not download or commit assets with unverified licensing rights.

---

# 11. Software architecture and code quality

Favor small, cohesive modules and reusable components.

Use Hugo partials for shared rendered UI, including:

- Navigation
- Nota cards
- Persona cards
- Avatars
- Conversation elements
- Cluster links
- Language switching
- Theme switching
- Shared page metadata

Use TypeScript modules for interactive behavior.

Keep business logic such as bookmark state, filtering, relationship lookup, and discovery logic separate from direct DOM manipulation.

Avoid creating a custom client-side framework.

Do not implement a generic plugin system or complex event bus unless demonstrably necessary.

Prefer build-time preprocessing over runtime complexity when the data is static.

No database, service worker, authentication provider, analytics service, or runtime API server is required.

## Security and robustness

- Escape user-facing content correctly.
- Avoid unsafe `innerHTML` insertion with content-derived strings.
- Treat Markdown/frontmatter and future generator output as untrusted input.
- Validate IDs and relationships.
- Do not embed API keys or secrets.
- Avoid unnecessary third-party scripts and trackers.
- Do not require connections to private repositories.
- Keep optional local preferences privacy-conscious.

## Performance

Use code splitting or lazy loading where it provides clear benefits, especially for Cytoscape.js.

The graph library should not unnecessarily load on every page.

Optimize images and fonts.

Avoid large client-side frameworks or duplicated content payloads.

Preserve meaningful functionality in server-rendered/static HTML.

---

# 12. Testing requirements

Configure:

- pnpm
- Strict TypeScript checking
- ESLint
- Prettier
- Vitest
- Playwright

Use GitHub Actions for validation.

## Unit tests

At minimum, test:

- Nota relationship resolution
- Repost/quote relationships
- Persona and Cluster filtering logic
- Bookmark/follow storage serialization
- Invalid or missing data handling
- Multilingual identity mapping
- Content reference integrity

## End-to-end tests

At minimum, verify these user journeys:

1. Open the English homepage and navigate to the feed.
2. Open a Nota and follow its reply thread.
3. Visit its author's profile.
4. Follow the Persona and verify persistence after reload.
5. Bookmark a Nota and retrieve it from saved content.
6. Filter by Cluster and verify the results change.
7. Switch from English to German while staying on the corresponding Nota.
8. Open a Salon and navigate through the conversation.
9. Enter Contempla and navigate between Notae.
10. Open the intellectual network, select a node, and navigate to its Persona.
11. Browse the historical timeline.
12. Navigate the main application on a mobile viewport.

Include basic keyboard accessibility and reduced-motion checks where practical.

Test both desktop and mobile viewport sizes.

Run the actual Hugo production build.

Do not report completion merely because a development server starts.

Inspect rendered results and fix obvious layout or interaction problems.

---

# 13. Local developer experience

Provide convenient and documented commands.

Prefer supporting:

- `pnpm install`
- `pnpm dev`
- `pnpm build`
- `pnpm typecheck`
- `pnpm lint`
- `pnpm format:check`
- `pnpm test`
- `pnpm test:e2e`
- `pnpm check`

These may be implemented from the repository root or delegated to the `website/` workspace, depending on the existing monorepo structure.

`pnpm check` should execute the main noninteractive quality gates.

Document any Hugo installation prerequisites.

Pin compatible tool versions and commit the lockfile.

A new developer should be able to clone the repository, install dependencies, and run the website with minimal setup.

---

# 14. CI and bunny.net configuration

Create a GitHub Actions CI workflow that installs the appropriate Hugo, Node.js, and pnpm versions and runs the required quality checks.

Do not require secrets for normal CI.

## Hosting

Prepare the project specifically for **bunny.net static hosting**.

Use the current bunny.net CLI configuration conventions, including `bunny.jsonc` where appropriate.

Ensure the deployment configuration targets Hugo's actual production output directory.

Document the steps necessary for a future bunny.net deployment.

**Do not deploy the project.**

Explicit restrictions:

- Do not create or provision bunny.net resources.
- Do not request or use live bunny.net credentials.
- Do not upload the website.
- Do not publish a URL.
- Do not invoke `bunny sites deploy`.
- Do not generate or enable an auto-deploy workflow that publishes changes on push.
- Do not execute `bunny sites ci init` if it would enable live publishing.
- Do not configure Cloudflare Pages, GitHub Pages, or Netlify.

GitHub Actions CI should validate the project only.

A future deployment must be a separate, explicit action.

---

# 15. Licensing and transparency

The project's previously selected software license direction is AGPLv3.

Preserve any existing license files and repository-level policies.

Generated content may eventually use a different Creative Commons license, potentially CC BY-NC-SA 4.0, but do not silently finalize an undecided content license.

Clearly label fictional generated content.

Provide an accessible explanation of:

- What TLDRists is
- How historical Personae are simulated
- Why the conversations are fictional
- Why a generated Nota must not be mistaken for an authentic quotation
- How historical information differs from artistic interpretation

The production architecture may eventually use a separate private `tldrists-internal` repository for persona configuration and editorial prompts.

Do not create a dependency on that repository for this prototype.

Do not fabricate private prompts or proprietary source material.

---

# 16. Explicit non-goals

Do not implement:

- Production LLM generation pipelines
- Live LLM inference
- Real-time chat with historical Personae
- Authentication
- User accounts
- User-generated posts
- A moderation backend
- A database
- Server-side search infrastructure
- Paid subscriptions
- Payments
- Notification infrastructure
- Analytics tracking
- Social-network engagement optimization
- Automatic production deployment
- A separate admin dashboard
- Unrelated infrastructure

The aim is to test the product experience, not build every future service.

---

# 17. Recommended implementation order

Implement the project in vertical slices.

## Milestone 1 — Foundation and design

- Inspect repository
- Configure Hugo multilingual structure
- Set up tooling
- Establish design tokens and typography
- Implement responsive navigation
- Build the homepage and basic feed
- Add a small working content sample

**Exit criterion:** A believable, navigable, responsive site already exists.

## Milestone 2 — Content and social experience

- Create the complete bilingual fixtures
- Implement Nota and Persona pages
- Implement threads, quotes, and reposts
- Implement filters, following, and bookmarks
- Implement Cluster pages and discovery

**Exit criterion:** The fictional network is coherent and useful to explore.

## Milestone 3 — Artistic and exploratory experiences

- Implement full Salon experience
- Implement Contempla
- Implement Cytoscape.js network
- Implement historical timeline
- Add polished responsive interaction behavior

**Exit criterion:** All core product experiences are functional.

## Milestone 4 — Quality and handoff

- Complete automated tests
- Validate content references
- Refine UI and accessibility
- Verify dark and light themes
- Perform mobile and desktop browser checks
- Configure GitHub Actions CI
- Prepare bunny.net configuration without deploying
- Complete documentation

**Exit criterion:** The prototype is functional, locally runnable, visually coherent, tested, and ready for product evaluation.

Work iteratively. Do not postpone all visible product work until infrastructure and abstractions are complete.

---

# 18. Acceptance criteria

Consider the prototype complete when:

- [ ] The website builds successfully with Hugo.
- [ ] English and German navigation works.
- [ ] All primary pages exist and render correctly.
- [ ] Approximately 12 Personae have substantive profiles.
- [ ] At least 60 distinct Notae exist with bilingual versions.
- [ ] Conversations and repost relationships work.
- [ ] Feed filtering and discovery work.
- [ ] Bookmarking and following persist locally.
- [ ] At least two Salons are fully navigable.
- [ ] Contempla offers a genuinely different reading experience.
- [ ] The Cytoscape relationship graph is interactive and meaningful.
- [ ] The historical timeline works.
- [ ] Light and dark themes are polished.
- [ ] Desktop and mobile layouts are usable.
- [ ] Automated validation passes.
- [ ] The design feels like a real, contemporary social platform with distinctive intellectual and artistic qualities.
- [ ] bunny.net configuration exists, but nothing has been deployed.
- [ ] No user-facing control falsely suggests an unimplemented feature.

Avoid success-shaped placeholders.

If any acceptance criterion cannot be completed, clearly identify the missing behavior rather than replacing it with an inert UI element.

---

# 19. Final deliverables and report

Deliver the implemented prototype, not merely the plan.

Provide:

1. A working Hugo website in the repository.
2. The required bilingual content fixtures.
3. Reusable templates and frontend modules.
4. Tests and CI configuration.
5. bunny.net deployment configuration without deployment.
6. A concise README with setup and development commands.
7. A short architecture explanation documenting the key decisions.
8. A final implementation report listing completed functionality, commands executed, test results, and known limitations.

If screenshots or browser-preview artifacts can be generated locally, include a small representative set showing the feed, Persona profile, Salon, network, Contempla, and mobile layout.

## Final product guidance

Pay particular attention to the first five minutes of use.

A new visitor should quickly understand the concept, encounter genuinely interesting Notae, become curious about at least one Persona, discover a fictional conversation, and see how ideas are connected.

The interface should be memorable and visually distinctive, but the content and interactions must remain central.

**The ultimate test is whether someone would return to TLDRists because they enjoy observing and exploring this fictional intellectual world.**

Build the website accordingly.

Begin by inspecting the repository and existing conventions, then implement the milestones. Make reasonable implementation decisions independently, document important trade-offs, and verify the resulting experience rather than stopping at a specification.