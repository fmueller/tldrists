# 0009: How generated text is evaluated

Status: accepted (2026-12-15)

## Context

TLDRists publishes generated text in the voices of real people. A Nota must sound like that way of thinking, stay readable for lay readers, avoid paraphrasing famous quotations and never pass invented claims off as fact. Model judges are cheap but share blind spots with the writer, flatter long answers and change their verdict with the order of options.

## Decision

Evaluations use [pydantic-evals](https://ai.pydantic.dev/evals/) for datasets, runs and reports, with these rules on top:

1. **Deterministic checks first:** style lint (docs/STYLE_GUIDE.md), length, readability (Flesch for English, Wiener Sachtextformel for German) and an n-gram overlap check against known quotations of the Persona.
2. **Blind attribution is the core metric:** judges see a Nota without its author and pick the Persona from the cast. If voices cannot be told apart, the voice sheets are not working.
3. **Rubric judges** score voice fidelity, plain language and plausibility, each with written reasons. Judges come from other model families than the writer.
4. **Pairwise comparison** of two versions runs in both orders; an answer that flips with the order counts as a tie, and the flip rate is reported.
5. **Calibration:** judge scores are compared with Felix's review decisions (Cohen's κ for accept and reject). Until a judge reaches the agreed threshold over about 100 reviewed Notae, scores inform review but never accept or publish.
6. **Facts are never settled by a judge majority.** Claims about dates, works and quotations are checked against sources by a person.

Runs write to `eval-runs/` (gitignored) with the commit they measured. A report that a decision rests on is copied to `docs/reviews/`. The `text-eval` skill describes the procedure.

## Consequences

- Everything generated goes to review first. Automatic publishing by score is a later decision with its own threshold, recorded when calibration supports it.
- Evaluation costs money; runs above roughly 200 calls or $5 need Felix's approval.
