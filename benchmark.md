# Benchmark selection

These references provide context for the coding and image tasks. Their scores use different scales and should be compared separately.

| Reference | What it measures | How it relates to this experiment | Limitation |
| --- | --- | --- | --- |
| [SWE-bench Verified](https://www.swebench.com/verified.html) | Whether a system resolves real software issues in existing repositories, evaluated with tests | Compare coding performance with the finance tracker balance checks | Repairing existing code differs from building a small app from scratch. Passing tests says little about mobile usability. |
| [Arena Image](https://arena.ai/leaderboard/image) | Human preferences between competing image outputs | Compare the visual appeal of Istanbul scenes with the preference ranking | A voter may prefer a dramatic skyline even if it omits Galata Tower. |
| [GenEval](https://github.com/djghosh13/geneval) | Whether generated images satisfy object, count, color and spatial constraints | Check the requested elements of the Istanbul scene separately from style | Generic object checks cannot establish whether a depicted landmark is geographically accurate. |

GenEval is the additional reference selected beyond the assignment list. The Istanbul checklist is a manual adaptation, not an official GenEval score.

## Comparison after testing

1. Record the source date and match exact model versions where possible. Mark unavailable matches explicitly.
2. Compare the ordering of matching models with the corresponding task scores. Inspect one concrete output for each disagreement.
3. For the study assistant, check whether each feature addresses a stated student need. For churn prediction, check the prediction window, leakage risks and metric choice. These benchmarks do not directly evaluate either plan.
4. Report time and cost alongside quality. Keep subscription prices, free limits and per-request charges separate.

## Interim observations

- In the finance P0 run, ChatGPT guest provided a design and asked a follow-up question. Gemini produced an HTML app. Mistral produced a TSX app whose bundled sample misclassified purchases. These differences concern artifact delivery and sample correctness. SWE-bench Verified evaluates fixes to existing code, and the web sessions did not disclose matching model IDs. No rank agreement can be claimed.
- For product design, the P0 wording allowed different interpretations. Gemini recommended existing tools, while Mistral simulated slide analysis. P1 explicitly asked for a proposal and both responses delivered one. Changes in the deliverable and prompt length are confounded.
- Churn P0 and P1 concern general subscriptions. P2 and P3 narrow the task to banking and 60 days. The scores cannot isolate prompt structure from the extra context.

See the [component scores and outputs](puanlama.md#evidence-and-component-scores). Nano Banana 3 produced four screenshots. P2 shows the requested street, aircraft and bridge, while P3 shifts to an elevated viewpoint. GenEval-style object checks help identify omissions but cannot verify local geography. A single image model cannot support an Arena ranking comparison.


