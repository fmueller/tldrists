# Writing style

TLDRists has two kinds of text: our own words (interface, profiles, salon introductions, the about page, docs) and the Personae's words (Notae). Both should read like a person wrote them for a curious reader who has not studied philosophy. Some rules are enforced by `website/tests/unit/copy.test.ts`; the evaluation harness checks Notae (docs/adr/0009).

## Rules for all text

1. **Plain present-day language.** Short sentences, everyday words. A technical term only with an everyday explanation next to it. No archaic or bookish wording, in our copy or in a Persona's mouth.
2. **No dashes as punctuation.** Use a comma, a period, a colon or parentheses. En dashes only in number ranges (1906–1975). _(tested for interface copy)_
3. **No "not X, but Y" constructions.** Say what something is. Avoid "not only … but also" and "nicht nur … sondern auch".
4. **No reflexive threes.** List two things, or four, when that is what there is.
5. **No stock vocabulary.** English: delve, crucial, pivotal, foster, tapestry, landscape, testament, underscore, journey (figurative), seamless. German: vielfältig, umfassend, integraler Bestandteil, in der heutigen Zeit, es ist wichtig zu beachten, spannend.
6. **Concrete over abstract.** "The delivery rider's app tells him where to be next" beats "the conditions of platform labour".
7. **No decorative symbols in prose:** no emoji, no arrows. The middle dot is a separator in metadata lines only (`@arendt · 1906–1975`).
8. **Never a fixed number of Personae.** The cast grows; write "the Personae", "thinkers from twenty-five centuries". _(tested)_
9. **German reads as German.** Not a word-for-word translation. Informal "du" for the reader, natural word order, quotation marks „so“, no anglicisms where a German word exists.

## Facts and fiction

- Historical facts (dates, places, works, life stations, documented connections) are checked against sources and stated plainly. A fact a person has not checked does not go in.
- Everything fictional is labelled where it appears: Notae, encounters on TLDRists, voice notes, salons. Wording such as "fictional", "staged" or "invented" is part of the brand.
- Quotations from a thinker's real works are not used in Notae and not paraphrased. When our own copy quotes a work, it gives the source.

## Notae

- A Nota is at most 280 characters per language.
- Mix of everyday posts, thoughts grounded in the Persona's works and life, and replies or quotes. Not every post needs to be deep.
- A Persona moves freely between their own time and today without announcing it.
- The voice differs by how the Persona thinks: what they notice, which distinction they draw, how they build an argument. The voice sheet in `content/personae/<slug>.yaml` describes it.
- No hashtags, emoji, links or footnotes in the text; themes are metadata.

## Tone of our own words

Warm, precise, a little dry. Curious about the reader and about the Personae. Never sells, never flatters, never lectures. When something is invented, say so without apology.
