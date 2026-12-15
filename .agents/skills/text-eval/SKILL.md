---
name: text-eval
description: Use when measuring whether generated Notae or Persona voice sheets got better or worse, comparing a prompt or model change against the previous version, choosing judges, or reading an evaluation report in TLDRists.
---

# Evaluating generated text

The method is fixed in docs/adr/0009. The harness (pydantic-evals datasets and runs) arrives with the evaluation spec; until then, apply the method by hand and keep the same rules.

## Order of checks

1. **Deterministic first.** Content validation, length (280 characters per language), `docs/STYLE_GUIDE.md` rules, readability (Flesch for English, Wiener Sachtextformel for German) and n-gram overlap with the Persona's known quotations. A Nota that fails here is not judged further.
2. **Blind attribution.** A judge sees the Nota without author and picks the Persona from the cast. Report accuracy per Persona and the confusion pairs; two Personae that get confused need sharper voice sheets.
3. **Rubric judges.** Voice fidelity, plain language, plausibility for a reader today. Each score comes with a written reason. Judges are from other model families than the writer.
4. **Pairwise for changes.** Old and new version side by side, both orders. An answer that flips with the order counts as a tie; report the flip rate. A high flip rate means the judges cannot tell the versions apart.

## Reading results

- Report spread and sample size, never a single score as a finding. A difference counts only when it is larger than two standard errors.
- Compare runs only with the same judges and the same dataset.
- Judges share blind spots with the writer, above all wording that sounds machine-written. More calls do not fix that; the `unslop` patterns and Felix's reading do.
- Calibration: compare judge verdicts with Felix's accept and reject decisions (Cohen's κ). Until a judge reaches the agreed threshold over about 100 reviewed Notae, scores inform review and never accept or publish anything.
- Facts (dates, works, quotations) are never settled by a judge majority. A claimed fact in a Nota goes to a person with the source open.

## Runs and reports

- Commit before a run so the report can name the commit it measured.
- Outputs go to `eval-runs/` (gitignored). Copy a report to `docs/reviews/<date>-<topic>.md` when a decision rests on it.
- Runs call paid models. Ask Felix before runs above roughly 200 calls or $5, and never put keys into reports.
- Suggestions from judges are raw material. Content changes go to Felix as a before and after list; only style fixes may be applied without him.
