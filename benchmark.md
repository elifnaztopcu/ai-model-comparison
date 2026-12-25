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

See the [component scores and outputs](puanlama.md#evidence-and-component-scores). Nano Banana 3 produced four screenshots. P2 shows the requested street, aircraft and bridge, while P3 shifts to an elevated viewpoint. GenEval-style object checks help identify omissions but cannot verify local geography. At the time of this initial observation only one image model was available. The current dataset has two primary scored image models with complete four-run sets, plus two supplemental image models, but only Nano Banana 3 has an identifiable Arena model match; see the updated comparison below.

## Verified external benchmark research (25 December 2026)

**Scope and identity policy.** The external values below were retrieved from the benchmark operators' own pages or, where clearly labeled, the model developer's report on 25 December 2026. The run labels come from [the cost log](maliyet.md), [original output headers](outputs/) and [scorecards](puanlama.md). A UI label is not proof of an immutable API snapshot, backend routing, or identical evaluation harness. Scores are external reference measurements, not results of running these benchmark suites ourselves. No missing values have been estimated.

### Additional benchmark selection

| Benchmark | Metric and relevance | Limitation |
| --- | --- | --- |
| [Artificial Analysis Intelligence Index v5.1](https://artificialanalysis.ai/models/gemini-helium) | Composite measure of coding, science, knowledge and professional tasks; useful context for the three text tasks | Results depend on reasoning effort, evaluation setup and task mix; the study and churn deliverables are plans, not the standardized tasks in this index. |
| [Arena Text](https://arena.ai/leaderboard/chat/text/models/claude-sonnet-5.6-medium-wq1s) | Preference-based rating, including a coding category; contextualizes response quality | Voter preference is not an automated correctness test and is not the same as finance-app runtime or our five-point rubric. |
| [Artificial Analysis AA-Image-T2I v2.1](https://artificialanalysis.ai/embed/text-to-image-leaderboard/leaderboard/text-to-image) | Pairwise human preference ratings for image creation from text; relevant to visual appeal in the Istanbul task | Changing samples and confidence ranges affect rank; geographic accuracy and adherence to individual prompt constraints require separate inspection. |
| [FrontierCode 2.0 Main](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) | Agentic coding benchmark reported by Anthropic; relevant to the finance coding task | Reported with a different execution environment and task distribution; not a direct test of our HTML artifacts. |

### Text models: matched or conditional reference scores

| Experiment model / mode | Benchmark configuration | Published score | Source date / retrieved | Source |
| --- | --- | --- | --- | --- |
| Claude Sonnet 5.6 Medium (Free) | AA Intelligence Index v5.1, Medium (default fallback) | **49** | Model released 2026-12-21; retrieved 2026-12-25 | [AA model page](https://artificialanalysis.ai/models/claude-sonnet-5-6) |
| Claude Sonnet 5.6 Medium (Free) | Arena Text, Medium, overall | **1,492 +/- 12**, rank 20/436 (rank range 6-42; 3,078 votes) | Leaderboard 2026-12-24; retrieved 2026-12-25 | [Arena model page](https://arena.ai/leaderboard/chat/text/models/claude-sonnet-5.6-medium-wq1s) |
| Claude Sonnet 5.6 Medium (Free) | Arena Text, Medium, coding category | **1,520**, rank 44/430 | Leaderboard 2026-12-24; retrieved 2026-12-25 | [Arena coding category](https://arena.ai/leaderboard/chat/text/coding/models/claude-sonnet-5.6-medium-wq1s) |
| Claude Sonnet 5.6 Medium (Free) | FrontierCode 2.0 Main, Medium | **47%** | Developer report released 2026-12-21; retrieved 2026-12-25 | [Anthropic release, score vs. cost discussion](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Gemini Helium (Plus; effort not recorded) | AA Intelligence Index v5.1: minimal / low / medium / high / xhigh | **21 / 25 / 40 / 50 / 55** | Release analysis 2026-12-18; retrieved 2026-12-25 | [AA model page](https://artificialanalysis.ai/models/gemini-helium), [dated release analysis](https://artificialanalysis.ai/articles/gemini-helium) |
| ChatGPT guest | Exact underlying model and effort unknown | N/A | Checked 2026-12-25 | [Run evidence](maliyet.md) |
| Mistral Vibe Fast | Fast is a UI mode; exact model revision unknown | N/A | Checked 2026-12-25 | [Run evidence](maliyet.md) |
| Grok Fast (Free) | Fast is a UI mode; exact model revision unknown | N/A | Checked 2026-12-25 | [Run evidence](maliyet.md) |

Claude's model name and effort match the recorded UI label, although the API fallback and web routing cannot be verified as identical. Gemini's model name matches, but its effort does not: AA reports high as the API default, not a verified setting for our web runs. The five reported Gemini values are therefore conditional reference values, not one assigned score. The Sonnet 5.6 maximum-effort score of 59 is not used as the Medium-run score. No current GPT, Mistral or Grok leaderboard row is attributed to an unidentified web session.

### Image models: matched and attempted reference scores

| Experiment model | Benchmark | Published score | Source date / retrieved | Source |
| --- | --- | --- | --- | --- |
| Nano Banana 3 | Arena Text-to-Image, overall | **1,341 +/- 9**, rank 8/90 (rank spread 8-9; 9,072 votes) | Leaderboard 2026-12-16; retrieved 2026-12-25 | [Arena model page](https://arena.ai/leaderboard/image/text-to-image/models/gemini-nano-banana-3-jjha) |
| Nano Banana 3 | Arena Text-to-Image, photorealistic/cinematic | **1,343**, rank 8/90 | Leaderboard 2026-12-16; retrieved 2026-12-25 | [Arena model categories](https://arena.ai/leaderboard/image/text-to-image/models/gemini-nano-banana-3-jjha) |
| Nano Banana 3 | AA-Image-T2I v2.1, overall | **1,214 +/- 13 Elo**, rank 5 (rank range 3-7; 5,504 samples) | Dynamic leaderboard snapshot retrieved 2026-12-25 | [AA official leaderboard](https://artificialanalysis.ai/embed/text-to-image-leaderboard/leaderboard/text-to-image) |
| OpenAI ImageGen | Exact model and effort unknown | N/A | Checked 2026-12-25 | [Run evidence](maliyet.md) |
| Qwen-Image-2.1 (supplemental P0) | AA-Image-T2I v2.1, overall | **1,046 +/- 11 Elo**, rank 33 (rank range 32-36; 7,390 samples) | Dynamic leaderboard snapshot retrieved 2026-12-25 | [AA official leaderboard](https://artificialanalysis.ai/embed/text-to-image-leaderboard/leaderboard/text-to-image) |
| Ideogram 4 (supplemental; configuration unknown) | AA-Image-T2I v2.1, Ideogram 4.0 (conditional reference) | **1,001 +/- 9 Elo**, rank 57 (rank range 54-63; 11,698 samples) | Retrieved 2026-12-25; released June 2026 | [AA official leaderboard](https://artificialanalysis.ai/image/leaderboard/text-to-image/) |
| Claude, Mistral, Grok image slots | No image output scored | N/A | Checked 2026-12-25 | [Run evidence](sonuc.md) |

Qwen and Ideogram P0 original images were subsequently inspected and scored; original binaries are not yet locally archived. Ideogram 4.0 is a conditional family reference; the demo used local Qwen rewriting and unspecified quantization, so it is not an exact configuration match. External ratings are not experiment results. OpenAI ImageGen has four scored outputs but no exact backend version in the run log; assigning GPT Image 2.5 or 2.6 scores would be speculation. Arena and AA image ratings have different voter populations and rating scales, so 1,341 and 1,214 cannot be directly compared. The dynamic AA values and ranks are a dated retrieval snapshot, not fixed model properties.

### Original benchmark availability check

- [SWE-bench Verified](https://www.swebench.com/verified.html), checked 2026-12-25: the official description identifies a reviewed subset of 500 repair tasks and explains the difference between full system and minimal-agent evaluations. A numerical entry matching a recorded experiment model and configuration was not verified in the accessible source. Leave the score N/A; do not substitute a different Sonnet/Gemini release or a different agent setup. The external FrontierCode and Arena coding values above provide separate coding context, not SWE-bench scores.
- [GenEval official repository](https://github.com/djghosh13/geneval), checked 2026-12-25: the published main-results table covers earlier text-to-image systems and does not establish an exact score for Nano Banana 3, OpenAI ImageGen or Qwen-Image-2.1. No matched value was verified. The manually judged Istanbul object/landmark checklist remains a qualitative adaptation only, not a GenEval benchmark run.

### Comparison with our recorded experiment

All local averages are from [puanlama.md](puanlama.md), with four scored variants required per task. Status: **59/80 primary scored, 21 pending; two supplemental scored**, including provisional and partly inaccessible evidence as described in [sonuc.md](sonuc.md). The previously incomplete Grok churn P1 was recovered from its original session and scored; Qwen and Ideogram P0 were scored as supplemental runs, excluded from the primary count; all prior scores were preserved.

| Local task | Claude Sonnet 5.6 Medium / 5 | Gemini Helium / 5 | Interpretation against external evidence |
| --- | ---: | ---: | --- |
| Personal Finance Tracker | 4.00 | 3.50 | Claude leads locally; the external AA Medium-to-Medium comparison (49 vs 40) is directionally consistent only if Gemini used medium. At high (50) or xhigh (55), the external order reverses. Claude produced four artifacts whereas Gemini P3 supplied only CSV/instructions without accessible HTML. Arena coding (1,520) and FrontierCode (47%) show capability on different coding tasks, not guaranteed app correctness. |
| AI-Powered Study Assistant | 4.62 | 4.25 | Claude leads locally, consistent with the conditional medium-to-medium AA ordering. Gemini P0 recommended existing tools rather than a product concept, while its P2 scored 5/5. The rubric rewards deliverable alignment, not general reasoning alone. |
| Customer Churn Prediction | 5.00 | 4.88 | Claude leads slightly; scores are near the rubric ceiling. Neither model trained a classifier or produced measured predictive performance. P2/P3 add the banking context and prediction horizon, which confounds prompt-format effects. |

| Local image model | Four-run local average / 5 | External evidence | Interpretation |
| --- | ---: | --- | --- |
| Nano Banana 3 | 4.25 | Arena overall 1,341; cinematic 1,343; AA overall 1,214 Elo | High external placement is compatible with appealing local images, but P1 and P3 lost points for unclear transport/changed viewpoint or doubtful landmark geography. Pairwise preference alone cannot prove geographic accuracy. |
| OpenAI ImageGen | 4.50 | N/A (version unverified) | Locally ahead by 0.25/5; no valid external rank comparison with Nano Banana 3 is possible. |
| Qwen-Image-2.1 (supplemental) | N/A (P0 only: 4.0) | AA overall 1,046 Elo | Clean but generic skyline; no four-run average. |
| Ideogram 4 (supplemental) | N/A (P0 only: 3.5) | AA Ideogram 4.0 overall 1,001 Elo (conditional) | Stronger heritage cues, but text artifacts lower the score. Single-variant order is directionally consistent with AA references; configuration and coverage prevent a ranking claim. |

**Conclusion.** The available official benchmark data provide useful context, but the only same-effort text reference is Claude Sonnet 5.6 Medium; Gemini's effort must be established before asserting rank agreement. A cross-model image ranking cannot be validated externally because OpenAI ImageGen's identity is missing and Qwen and Ideogram have only one local variant each, with Ideogram configuration unverified. No correlation, universal model ranking, speed ranking or cost ranking is defensible from the current incomplete experiment. Keep external API benchmark metrics, web-session times, subscription/access costs and local quality ratings separate. Recover exact model IDs/effort from recorded sessions if available, complete pending runs and verify runnable artifacts before making stronger claims.

