# Task 3 - Interim comparison report

**Status: 25 December 2026.** All 16 prompts have been prepared. 58 of 80 planned trials have provisional scores (72.5%). 54 scored trials have local evidence; four completed ChatGPT responses are linked from their guest browser sessions but do not yet have local exports. One additional Grok response was captured incompletely and is not scored. This is an interim report, not a claim that all 80 trials were completed.

## Coverage

| Task | Scored / planned | Remaining |
| --- | ---: | --- |
| Personal Finance Tracker | 14 / 20 | 6 |
| Futuristic Istanbul | 8 / 20 | 12 |
| AI-Powered Study Assistant | 20 / 20 | 0 |
| Customer Churn Prediction | 16 / 20 | 4 |
| **Total** | **58 / 80** | **22** |

## Findings based on matched runs

Only models with all four scored prompt variants are included in each row below. The averages are descriptive, not general model rankings. All scores are out of five.

| Task | Complete model sets | P0 | P1 | P2 | P3 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Finance | 3 | 3.67 | 4.00 | 3.83 | 3.33 |
| Istanbul | 2 | 4.50 | 4.25 | 4.50 | 4.25 |
| Study assistant | 5 | 3.60 | 4.90 | 5.00 | 4.80 |
| Churn | 3 | 4.67 | 4.83 | 5.00 | 4.83 |

- **Finance:** a more detailed prompt did not guarantee a usable artifact. Gemini P3 supplied sample CSV and instructions but no accessible HTML. Claude delivered all four artifacts; scores remain provisional because browser execution has not been independently checked. Mistral P0 also exposed a sample transaction classification error.
- **Image:** both image systems visually preserve historic buildings and introduce modern transport, but landmark arrangement is geographically doubtful. Nano Banana 3 and OpenAI ImageGen have all four variants. A Qwen Image 2.1 P0 appeared on the public demo, but download timed out; it is not scored. Five-model image ranking is not possible yet.
- **Study assistant:** the largest observed gains occur from P0 to P1/P2. Some P0 responses recommend existing tools instead of defining a new product. P2's explicit constraints yield more actionable proposals with study workflows and dashboard structure. The complete-set comparison favors P2, but does not isolate prompt length or format from task specificity.
- **Churn:** all complete model sets score strongly. P2 and P3 narrow the problem to banking and a 60-day horizon; this contextual change confounds the effect of prompt construction. Mistral P3 incorrectly suggests selecting a model on the final test set. Validation should be used for selection.

## Model, time and cost limitations

- Guest/free access and usage limits prevented a complete balanced run. Some web interfaces did not disclose exact model versions. Do not equate platform labels with verified model IDs.
- No additional purchases were recorded in the existing run log. Subscription tiers are not per-request costs, and unknown actual costs cannot be recorded as zero.
- Elapsed times are mostly upper bounds measured at later observation, or unrecorded. A reliable speed/price leaderboard cannot be constructed.
- SWE-bench Verified measures repository repair, unlike the finance app creation task. Arena Image measures preferences, unlike the manual landmark checks here. GenEval checks specified objects, but does not verify geographic accuracy. Exact benchmark rank agreement is not supported by our evidence.
- Scores are provisional single-reviewer judgments, not independent blinded ratings. A more robust design would repeat each run and use multiple reviewers.

## Missing run checklist

| Task | Platform/model slot | Missing variants |
| --- | --- | --- |
| Finance | ChatGPT | P1, P2, P3 |
| Finance | Grok | P1, P2, P3 |
| Istanbul | Three additional distinct image models | P0, P1, P2, P3 for each |
| Churn | ChatGPT | P1, P2, P3 |
| Churn | Grok | P1 (incomplete capture; verify before scoring) |

Also export the four linked ChatGPT responses locally, verify finance runtime behavior with the supplied fictional CSV data, and record the model IDs and costs where the service makes them available. Resume only where models are accessible; do not invent missing outputs, times or costs.

## Conclusion

The evidence supports the narrower conclusion that clearer task requirements help models produce relevant and actionable study concepts and churn plans. It does not establish that longer prompts are always better, that a particular platform is universally best, or that the extra prompt complexity is worth a measured monetary or time premium. For the observed tasks, clarity, verifiability and a specific deliverable are more useful signals than length alone.

[Prompts](prompts/) | [Original evidence](outputs/) | [Scorecards](puanlama.md) | [Cost and timing](maliyet.md) | [Benchmark rationale](benchmark.md)

### Resume note
ChatGPT churn P1 and P2 were submitted in separate guest conversations on 25 December. The browser became unresponsive before completion could be verified. Do not resubmit until checking these sessions: [P1](https://chatgpt.com/uc/6b2dcfc9-aac4-83ea-85e7-bf9128b58a2a), [P2](https://chatgpt.com/uc/6b2dcfd9-1db4-83ea-9d94-c0f824c6dd78). These are not counted as completed.

### Final archival notes
Mistral P1-P3 original HTML files and P3 sample CSV retained, with JavaScript syntax checks. OpenAI ImageGen P1-P3 native PNGs retained. Guest ChatGPT churn P1 reopened without transcript; the previous four scored guest responses were observed live but the links may no longer be accessible, so their evidence is provisional and not independent of reviewer notes. Do not count the attempted Qwen run without an archived output.
