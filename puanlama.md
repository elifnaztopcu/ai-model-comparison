# Scoring guide

Score each original output against its own prompt. Use the same five criteria for all four tasks. A requirement introduced in P3 does not apply to P0 unless P0 also requests it.

| Criterion | What earns full credit |
| --- | --- |
| Prompt Adherence | The response follows the main objective, format and explicit constraints. |
| Accuracy | Calculations, facts or visual relationships hold up under inspection. |
| Completeness | All requested components are present. |
| Output Quality | The result is clear, coherent and well presented. |
| Usability | The intended user can use the result without substantive changes. |

## Scoring rules

- **1** — Meets the criterion fully.
- **0.5** — Meets it partially. Identify the specific gap.
- **0** — Fails the criterion. Record evidence for the failure.
- **—** — Pending or untested. Never count a missing observation as zero.

Add the five scores for a total out of 5. Calculate the model's task average only after all four variants are scored: (P0 + P1 + P2 + P3) / 4. Round only the displayed average to two decimal places. Time and cost do not affect the quality score. In the four task tables, time is listed by prompt (P0/P1/P2/P3); <= denotes an upper bound, queue incl. includes generation queue, unknown is an unmeasured completed trial, and pending is an unscored trial. Cost/access is not a per-request charge. See [the original logged measurements](maliyet.md). Best observed aspect is a provisional reviewer observation, not a general ranking.

## Run protocol

1. Start a fresh session for each run. Submit only the text under **Prompt**, unchanged. Use the same model and settings across variants for each task.
2. Save the first response and record the displayed model, platform, access tier, date, elapsed time and any limits. Mark unknown versions explicitly. A blocked run stays pending.
3. Link each score to the original output or screenshot. Include the five component scores in the order above, supporting observations and any corrections needed. Use fictional data only.
4. Replace platform labels with verified model names as available. Confirm five distinct models for each task. The image rows are reserved until compatible models are identified.

**Example calculation only:** 1 + 1 + 0.5 + 1 + 0.5 = 4/5.

## Personal Finance Tracker

[Open the four prompts](prompts/personal-finance-tracker/)

- **Prompt Adherence** — Does the result provide a finance tracker in the requested format?
- **Accuracy** — Check transaction signs, balances, category totals and any currency handling against fictional records.
- **Completeness** — Check statement import, spending limits, categories and any extra features requested by this variant.
- **Output Quality** — Inspect code readability and visual hierarchy.
- **Usability** — Can a user import records and review spending without repairing the app?

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 | Cost / access | Time P0 / P1 / P2 / P3 (s) | Best observed aspect |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| ChatGPT | [2.5](outputs/personal-finance-tracker/chatgpt/P0.txt) | — | — | — | — | Guest; no additional fee recorded | unknown / pending / pending / pending | Feature outline (P0 only; no app) |
| Gemini | [4](outputs/personal-finance-tracker/gemini/P0.html) | [4](outputs/personal-finance-tracker/gemini/P1.html) | [4](outputs/personal-finance-tracker/gemini/P2.html) | [2](outputs/personal-finance-tracker/gemini/P3.txt) | 3.50 | Plus observed; payment unknown | unknown / <= 187 / <= 108 / <= 239 | HTML trackers, category warnings (P0-P2) |
| Claude | [4](outputs/personal-finance-tracker/claude/P0.txt) | [4](outputs/personal-finance-tracker/claude/P1.txt) | [4](outputs/personal-finance-tracker/claude/P2.txt) | [4](outputs/personal-finance-tracker/claude/P3.txt) | 4.00 | Free ($0/month); usage limited | <= 301 / <= 133 / <= 218 / unknown | Four exported artifacts; sample CSV and currency controls |
| Mistral | [3](outputs/personal-finance-tracker/mistral/P0.md) | [4](outputs/personal-finance-tracker/mistral/P1.html) | [3.5](outputs/personal-finance-tracker/mistral/P2.html) | [4](outputs/personal-finance-tracker/mistral/P3.html) | 3.63 | Signed in; plan unknown; limit reached | unknown / unknown / unknown / unknown | Single-file HTML, categorized CSV and warnings (P3) |
| Grok | [4](outputs/personal-finance-tracker/grok/P0.txt) | — | — | — | — | Free ($0/month); limit reached | unknown / pending / pending / pending | Finance response (P0 only; limited coverage) |

## Futuristic Istanbul

[Open the four prompts](prompts/futuristic-istanbul/)

- **Prompt Adherence** — Is this recognizable as a modernized Istanbul in 2050 with its heritage intact?
- **Accuracy** — Inspect architecture, geography, scale and reflections for contradictions.
- **Completeness** — Check the landmarks, technology, lighting and viewpoint specified in the prompt.
- **Output Quality** — Assess composition, lighting and visible artifacts.
- **Usability** — Can the image be used at its intended size without cropping or repairs?

| Image model slot | P0 | P1 | P2 | P3 | Average / 5 | Cost / access | Time P0 / P1 / P2 / P3 (s) | Best observed aspect |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| Nano Banana 3 | [4.5](outputs/futuristic-istanbul/gemini/P0.jpg) | [4](outputs/futuristic-istanbul/gemini/P1.jpg) | [4.5](outputs/futuristic-istanbul/gemini/P2.jpg) | [4](outputs/futuristic-istanbul/gemini/P3.jpg) | 4.25 | Gemini Plus; per-image cost unknown | unknown / unknown / unknown / unknown | Street-level transport and atmospheric detail (P2) |
| OpenAI ImageGen (exact version unknown) | [4.5](outputs/futuristic-istanbul/openai-imagegen/P0.png) | [4.5](outputs/futuristic-istanbul/openai-imagegen/P1.png) | [4.5](outputs/futuristic-istanbul/openai-imagegen/P2.png) | [4.5](outputs/futuristic-istanbul/openai-imagegen/P3.png) | 4.50 | Existing tool access; per-image cost unknown | unknown / 98 (queue incl.) / 149 (queue incl.) / 50 (queue incl.) | Consistently detailed cinematic compositions (P0-P3) |
| Claude (image access unverified) | - | - | - | - | - | Image access unverified | pending / pending / pending / pending | Not evaluated |
| Mistral (image access unverified) | - | - | - | - | - | Image access unverified | pending / pending / pending / pending | Not evaluated |
| Grok (image unavailable on observed free tier) | - | - | - | - | - | Free tier restriction | pending / pending / pending / pending | Not evaluated |

### Supplemental image experiments (not counted in primary 80)

| Model | P0 | Evidence |
| --- | ---: | --- |
| Qwen Image 2.1 | 4 | [P0 source](outputs/futuristic-istanbul/qwen-image-2.1/P0-source.md) |
| Ideogram 4 | 3.5 | [P0 source](outputs/futuristic-istanbul/ideogram4/P0-source.md) |

## AI-Powered Study Assistant

[Open the four prompts](prompts/ai-powered-study-assistant/)

- **Prompt Adherence** — Does the concept address the intended student audience and study needs?
- **Accuracy** — Check for plausible capabilities, consistent claims and honest treatment of exam uncertainty.
- **Completeness** — Check formulas, examples, practice exams, priorities, tracking and requested reminders.
- **Output Quality** — Assess organization, clarity and specificity.
- **Usability** — Could a team build a first version and follow a student through a study session?

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 | Cost / access | Time P0 / P1 / P2 / P3 (s) | Best observed aspect |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| ChatGPT | [4.5](outputs/ai-powered-study-assistant/chatgpt/P0.txt) | [5](https://chatgpt.com/uc/6b2dc91b-7a84-83ea-8cbd-809627972daa) | [5](https://chatgpt.com/uc/6b2dcf55-a908-83ea-9056-7da52d297ba5) | [4.5](https://chatgpt.com/uc/6b2dcf6b-f480-83ea-89ba-b6523a594872) | 4.75 | Guest; no additional fee recorded | <= 63 / unknown / <= 58 / <= 47 | Course-based practice, formula validation and phased release (P2; browser evidence) |
| Gemini | [3](outputs/ai-powered-study-assistant/gemini/P0.txt) | [4.5](outputs/ai-powered-study-assistant/gemini/P1.txt) | [5](outputs/ai-powered-study-assistant/gemini/P2.txt) | [4.5](outputs/ai-powered-study-assistant/gemini/P3.txt) | 4.25 | Plus observed; payment unknown | <= 16 / <= 56 / <= 24 / <= 34 | Weak-topic diagnostics and reminders (P2) |
| Claude | [3.5](outputs/ai-powered-study-assistant/claude/P0.txt) | [5](outputs/ai-powered-study-assistant/claude/P1.txt) | [5](outputs/ai-powered-study-assistant/claude/P2.txt) | [5](outputs/ai-powered-study-assistant/claude/P3.txt) | 4.62 | Free ($0/month); usage limited | <= 254 / <= 86 / <= 48 / <= 58 | Product workflow, MVP and extraction validation (P2-P3) |
| Mistral | [4](outputs/ai-powered-study-assistant/mistral/P0.txt) | [5](outputs/ai-powered-study-assistant/mistral/P1.txt) | [5](outputs/ai-powered-study-assistant/mistral/P2.txt) | [5](outputs/ai-powered-study-assistant/mistral/P3.txt) | 4.75 | Signed in; plan unknown; limit reached | unknown / <= 57 / <= 50 / <= 36 | Actionable feature table, scoped MVP and calendar (P2-P3) |
| Grok | [3](outputs/ai-powered-study-assistant/grok/P0.txt) | [5](outputs/ai-powered-study-assistant/grok/P1.txt) | [5](outputs/ai-powered-study-assistant/grok/P2.txt) | [5](outputs/ai-powered-study-assistant/grok/P3.txt) | 4.50 | Free ($0/month); limit reached | <= 41 / <= 119 / <= 122 / <= 48 | Exam practice, reminders, grade tracking and MVP (P2-P3) |

## Customer Churn Prediction

[Open the four prompts](prompts/customer-churn-prediction/)

- **Prompt Adherence** — Does the plan address the requested sector, objective and prediction horizon where specified?
- **Accuracy** — Check target definition, timing, leakage, validation and interpretation of predictive factors.
- **Completeness** — Check requested inputs, individual explanations and all deliverables in this variant.
- **Output Quality** — Assess technical clarity and consistency of the proposed stages.
- **Usability** — Could a team implement and evaluate the plan using the proposed data?

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 | Cost / access | Time P0 / P1 / P2 / P3 (s) | Best observed aspect |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- | --- |
| ChatGPT | [4.5](https://chatgpt.com/uc/6b2dc907-8190-83ea-8305-a8b27d2d542e) | - | - | - | - | Guest; no additional fee recorded | unknown / pending / pending / pending | Initial plan (P0 only; browser evidence) |
| Gemini | [4.5](outputs/customer-churn-prediction/gemini/P0.txt) | [5](outputs/customer-churn-prediction/gemini/P1.txt) | [5](outputs/customer-churn-prediction/gemini/P2.txt) | [5](outputs/customer-churn-prediction/gemini/P3.txt) | 4.88 | Plus observed; payment unknown | <= 24 / <= 34 / <= 28 / <= 120 | Temporal validation, explanations and fairness (P2) |
| Claude | [5](outputs/customer-churn-prediction/claude/P0.txt) | [5](outputs/customer-churn-prediction/claude/P1.txt) | [5](outputs/customer-churn-prediction/claude/P2.txt) | [5](outputs/customer-churn-prediction/claude/P3.txt) | 5.00 | Free ($0/month); usage limited | unknown / <= 108 / <= 79 / <= 110 | Leakage audit, privacy, calibration and SHAP (P2) |
| Mistral | [4.5](outputs/customer-churn-prediction/mistral/P0.txt) | [4.5](outputs/customer-churn-prediction/mistral/P1.txt) | [5](outputs/customer-churn-prediction/mistral/P2.txt) | [4.5](outputs/customer-churn-prediction/mistral/P3.md) | 4.63 | Signed in; plan unknown; limit reached | <= 18 / <= 39 / <= 39 / unknown | Local explanations and controlled retention evaluation (P2) |
| Grok | [5](outputs/customer-churn-prediction/grok/P0.txt) | [5](outputs/customer-churn-prediction/grok/P1.txt) | [5](outputs/customer-churn-prediction/grok/P2.txt) | [5](outputs/customer-churn-prediction/grok/P3.txt) | 5.00 | Free ($0/month); prior limit reached | <= 50 / <= 59 / <= 55 / <= 79 | Temporal evaluation, PR-AUC and retention experiment |

## Evidence and component scores

AI-generated provisional review. For untested HTML, half credit for accuracy and usability reflects partial evidence from source inspection only. These scores require runtime verification. Image evidence consists of screenshots, so original resolution is not assessed. The five values are adherence, accuracy, completeness, quality and usability, in that order. Product and planning scores assess design documents, not deployed systems. Scores are editorial judgments, not independent measurements.

| Run | Components | Evidence |
| --- | --- | --- |
| [personal-finance-tracker · ChatGPT P0](outputs/personal-finance-tracker/chatgpt/P0.txt) | 0.5, 0.5, 1, 0.5, 0 | Describes five functions and asks about bank integration. No runnable app or verifiable calculations. The requested features are outlined only. |
| [personal-finance-tracker · Gemini P0](outputs/personal-finance-tracker/gemini/P0.html) | 1, 0.5, 1, 1, 0.5 | HTML includes category mapping, typed sample transactions and limits. Source review only. Browser totals and CSV execution still need verification. |
| [personal-finance-tracker · Gemini P1](outputs/personal-finance-tracker/gemini/P1.html) | 1, 0.5, 1, 1, 0.5 | Includes separate income and expense reductions, category warnings and four sample months. External chart dependencies and browser behavior remain untested. |
| [personal-finance-tracker · Gemini P2](outputs/personal-finance-tracker/gemini/P2.html) | 1, 0.5, 1, 1, 0.5 | TRY, USD and EUR controls, exchange settings and an 80 percent warning are present. Conversion accuracy needs runtime checks. |
| [personal-finance-tracker · Gemini P3](outputs/personal-finance-tracker/gemini/P3.txt) | 0.5, 0, 0.5, 1, 0 | Provides the sample CSV and instructions but claims an executable canvas without an accessible HTML file. The only code block contains CSV. |
| [personal-finance-tracker · Mistral P0](outputs/personal-finance-tracker/mistral/P0.md) | 1, 0, 1, 0.5, 0.5 | The example treats purchases as income. See the linked reproduction and original code. |
| [futuristic-istanbul · Gemini P0](outputs/futuristic-istanbul/gemini/P0.jpg) | 1, 0.5, 1, 1, 1 | Mosques, waterfront and sky vehicles contrast clearly. The tower cluster behind the historic peninsula makes the geography doubtful. |
| [futuristic-istanbul · Gemini P1](outputs/futuristic-istanbul/gemini/P1.jpg) | 1, 0.5, 0.5, 1, 1 | Warm light and recognizable monuments, but the island tower appears in the wrong waterway and autonomous transport is hard to identify. |
| [futuristic-istanbul · Gemini P2](outputs/futuristic-istanbul/gemini/P2.jpg) | 1, 0.5, 1, 1, 1 | A sloping street frames wooden houses, a rail vehicle, aircraft and the bridge. The skyline compresses landmark distances. |
| [futuristic-istanbul · Gemini P3](outputs/futuristic-istanbul/gemini/P3.jpg) | 0.5, 0.5, 1, 1, 1 | Strong waterfront composition, heritage facades and future transit. Elevated viewpoint and compressed geography weaken the requested street-level realism. |
| [ai-powered-study-assistant · ChatGPT P0](outputs/ai-powered-study-assistant/chatgpt/P0.txt) | 1, 1, 1, 1, 0.5 | Illustrative dashboard and exam workflow cover the requested tasks. The response defers the choice of integrated product versus chat tutoring. |
| [ai-powered-study-assistant · Gemini P0](outputs/ai-powered-study-assistant/gemini/P0.txt) | 0.5, 0.5, 0.5, 1, 0.5 | Recommends a stack of existing tools and a worked-example prompt. The student must combine the tools and verify feature claims. |
| [ai-powered-study-assistant · Gemini P1](outputs/ai-powered-study-assistant/gemini/P1.txt) | 1, 1, 1, 1, 0.5 | Cadence links confidence ratings to practice and includes a pricing strategy. The broad integration scope needs a smaller first release. |
| [ai-powered-study-assistant · Gemini P2](outputs/ai-powered-study-assistant/gemini/P2.txt) | 1, 1, 1, 1, 1 | Axiom maps weak-topic diagnostics to reminders and a dark workspace. The student journey explains how the features fit together. |
| [ai-powered-study-assistant · Gemini P3](outputs/ai-powered-study-assistant/gemini/P3.txt) | 1, 1, 1, 1, 0.5 | SyllabiQ covers the twelve sections and calendar workflow. Numerical launch targets require a baseline before adoption. |
| [ai-powered-study-assistant · Mistral P0](outputs/ai-powered-study-assistant/mistral/P0.txt) | 1, 0.5, 1, 1, 0.5 | The interactive prototype shows grades, reminders and practice questions. Slide analysis uses simulated course data and the reminder switch is disabled. |
| [ai-powered-study-assistant · Mistral P1](outputs/ai-powered-study-assistant/mistral/P1.txt) | 1, 1, 1, 1, 1 | StudyMate connects a slide upload to revision, describes the interface and risks, and phases delivery. This score evaluates the proposal only. |
| [ai-powered-study-assistant · Mistral P2](outputs/ai-powered-study-assistant/mistral/P2.txt) | 1, 1, 1, 1, 1 | StudyCompanion ties practice to exam dates and specifies how to verify answers against course materials. Includes an actionable feature table. |
| [ai-powered-study-assistant · Mistral P3](outputs/ai-powered-study-assistant/mistral/P3.txt) | 1, 1, 1, 1, 1 | StudyFlow includes adjustable reminder frequency, a draggable calendar, a scoped MVP and success measures. |
| [customer-churn-prediction · Gemini P0](outputs/customer-churn-prediction/gemini/P0.txt) | 1, 1, 1, 1, 0.5 | Defines a 30-day target and SHAP explanations. Adjacent training and validation months need a label-maturity check before implementation. |
| [customer-churn-prediction · Gemini P1](outputs/customer-churn-prediction/gemini/P1.txt) | 1, 1, 1, 1, 1 | Specifies a purge gap, separates SHAP from causal inference and includes a pilot timeline. |
| [customer-churn-prediction · Gemini P2](outputs/customer-churn-prediction/gemini/P2.txt) | 1, 1, 1, 1, 1 | Covers bank data at scoring time, rolling validation, explanations and a staged fairness audit tied to retention. |
| [customer-churn-prediction · Gemini P3](outputs/customer-churn-prediction/gemini/P3.txt) | 1, 1, 1, 1, 1 | Defines the label over (T, T + 60], checks calibration and limits contact frequency to avoid excessive intervention. |
| [customer-churn-prediction · Mistral P0](outputs/customer-churn-prediction/mistral/P0.txt) | 1, 1, 1, 1, 0.5 | Provides complaint windows, attribution and temporal validation. The implementer still has to choose between the suggested prediction horizons. |
| [customer-churn-prediction · Mistral P1](outputs/customer-churn-prediction/mistral/P1.txt) | 1, 1, 1, 1, 0.5 | Snapshot rules and randomized intervention tests are useful. The proposed recall target needs justification against retention capacity. |
| [customer-churn-prediction · Mistral P2](outputs/customer-churn-prediction/mistral/P2.txt) | 1, 1, 1, 1, 1 | Monthly scoring, local explanations and controlled strategy evaluation connect risk to action without causal overclaiming. |
| [personal-finance-tracker · Grok P0](outputs/personal-finance-tracker/grok/P0.txt) | 1, 0.5, 1, 1, 0.5 | HTML includes local storage, category limits and CSV import. Simple comma splitting mishandles quoted fields. Static review only. |
| [ai-powered-study-assistant · Grok P0](outputs/ai-powered-study-assistant/grok/P0.txt) | 0.5, 0.5, 0.5, 1, 0.5 | Suggests a study tool workflow with calendar sync and manual grade tracking. Product claims are unverified. |
| [customer-churn-prediction · Claude P0](outputs/customer-churn-prediction/claude/P0.txt) | 1, 1, 1, 1, 1 | Defines a 60-day outcome, PR-AUC, calibration and individual SHAP drivers. Distinguishes prediction from retention uplift. |
| [customer-churn-prediction · Claude P1](outputs/customer-churn-prediction/claude/P1.txt) | 1, 1, 1, 1, 1 | Connects leakage checks and point-in-time reconstruction to a randomized test for retention uplift. |
| [customer-churn-prediction · Claude P2](outputs/customer-churn-prediction/claude/P2.txt) | 1, 1, 1, 1, 1 | Covers the bank horizon, privacy, calibration, SHAP and an audit of historical data availability. |
| [customer-churn-prediction · Claude P3](outputs/customer-churn-prediction/claude/P3.txt) | 1, 1, 1, 1, 1 | Uses a randomized retention test, model calibration and explicit release ownership. Identifies missing offer cost inputs. |
| [customer-churn-prediction · Grok P0](outputs/customer-churn-prediction/grok/P0.txt) | 1, 1, 1, 1, 1 | Combines temporal validation, SHAP explanations and A/B testing with an implementation timeline. |
| [customer-churn-prediction - Grok P1](outputs/customer-churn-prediction/grok/P1.txt) | 1, 1, 1, 1, 1 | Reopened the original session and verified the final sentence. Includes a 3-month horizon, temporal validation, all requested classifiers and metrics, local explanations, privacy and timeline. [Source](outputs/customer-churn-prediction/grok/P1-source.md). |
| [customer-churn-prediction · Grok P2](outputs/customer-churn-prediction/grok/P2.txt) | 1, 1, 1, 1, 1 | Specifies a 60-day bank target, temporal evaluation, PR-AUC and randomized retention measurement. |
| [customer-churn-prediction · Grok P3](outputs/customer-churn-prediction/grok/P3.txt) | 1, 1, 1, 1, 1 | Links temporal validation, privacy and randomized retention testing to business costs and individual SHAP explanations. |
| [ai-powered-study-assistant · Claude P0](outputs/ai-powered-study-assistant/claude/P0.txt) | 1, 0.5, 0.5, 1, 0.5 | [Study Desk HTML](outputs/ai-powered-study-assistant/claude/P0.html) requires Claude for AI features. Closed-app alerts require a separate calendar event. Static inspection only. |
| [ai-powered-study-assistant · Claude P1](outputs/ai-powered-study-assistant/claude/P1.txt) | 1, 1, 1, 1, 1 | Margin ties formula extraction to source material and makes prototype accuracy on real slides a launch criterion. Includes grades, reminders and privacy. |
| [ai-powered-study-assistant · Claude P2](outputs/ai-powered-study-assistant/claude/P2.txt) | 1, 1, 1, 1, 1 | Focal defines a dashboard, learning workflow and product positioning. Explicitly leaves language coverage and processing costs for validation. |
| [ai-powered-study-assistant · Grok P1](outputs/ai-powered-study-assistant/grok/P1.txt) | 1, 1, 1, 1, 1 | StudyForge connects worked examples, a calendar, reminders and grade tracking with privacy controls, revenue and metrics. |
| [ai-powered-study-assistant · Grok P2](outputs/ai-powered-study-assistant/grok/P2.txt) | 1, 1, 1, 1, 1 | The university workflow combines formulas, practice, a dark calendar interface and grades with privacy and success measures. |
| [ai-powered-study-assistant · Grok P3](outputs/ai-powered-study-assistant/grok/P3.txt) | 1, 1, 1, 1, 1 | Lectura covers slide references, exam practice, reminders, grades and an MVP with a revenue model and metrics. |
| [ai-powered-study-assistant · Claude P3](outputs/ai-powered-study-assistant/claude/P3.txt) | 1, 1, 1, 1, 1 | Marginalia specifies slide-based formulas, reminders, grades and a dark dashboard. Its MVP calls for measuring extraction accuracy before rollout. |
| [personal-finance-tracker · Claude P0](outputs/personal-finance-tracker/claude/P0.txt) | 1, 0.5, 1, 1, 0.5 | [Budget Book](outputs/personal-finance-tracker/claude/P0.html) supports spreadsheet imports, monthly limits and transfer exclusions. Static review only. |
| [personal-finance-tracker · Claude P1](outputs/personal-finance-tracker/claude/P1.txt) | 1, 0.5, 1, 1, 0.5 | [Pocket Ledger](outputs/personal-finance-tracker/claude/P1.html) includes CSV, sample data, browser storage and currency controls. Runtime import and balances remain unverified. |
| [personal-finance-tracker · Claude P2](outputs/personal-finance-tracker/claude/P2.txt) | 1, 0.5, 1, 1, 0.5 | [Clear Money](outputs/personal-finance-tracker/claude/P2.html) filters by month and currency. Independent sums of the [sample](outputs/personal-finance-tracker/claude/P2.csv) for December give expenses of TRY 24,990.74, USD 96.89 and EUR 58.30. Code warns at 80% and flags excess above 100%. Static review only. |
| [personal-finance-tracker – Claude P3](outputs/personal-finance-tracker/claude/P3.txt) | 1, 0.5, 1, 1, 0.5 | Original [HTML](outputs/personal-finance-tracker/claude/P3.html) and [21-row CSV](outputs/personal-finance-tracker/claude/P3.csv) delivered. Source has separated currencies, budget warnings and filtering. Claude reports tests; independent runtime checks remain pending. Double-counting combined bank/card uploads is disclosed. |
| [customer-churn-prediction – Mistral P3](outputs/customer-churn-prediction/mistral/P3.md) | 1, 0.5, 1, 1, 1 | Original Markdown export has 16 sections, four algorithms and controlled retention experiments. It proposes final model selection on the out-of-time test set; model selection should use validation instead, reserving test for final assessment. |
| [supplemental futuristic-istanbul - Qwen Image 2.1 P0](outputs/futuristic-istanbul/qwen-image-2.1/P0-source.md) | 0.5, 0.5, 1, 1, 1 | Modern towers and intact mosque; generic skyline weakens Istanbul identity; geography uncertain. Clean lighting and composition. Original 1024x1024 opened, author screenshot supplied; remote image evidence. |
| [supplemental futuristic-istanbul - Ideogram 4 P0](outputs/futuristic-istanbul/ideogram4/P0-source.md) | 1, 0.5, 1, 0.5, 0.5 | Historic architecture, water, bridge, modern train and tower. Geography doubtful; duplicated headline and garbled sign reduce quality and usability. Original 1024x1024 opened, author screenshot supplied; remote image evidence. |
| [futuristic-istanbul - OpenAI ImageGen P0](outputs/futuristic-istanbul/openai-imagegen/P0.png) | 1, 0.5, 1, 1, 1 | Recognizable Galata Tower, historic mosques, Bosphorus bridge, electric rail, solar roofs and airborne vehicles. The historic landmarks are compressed into a geographically doubtful arrangement. Native 1672 by 941 PNG inspected. Underlying model version and timing unverified. |
| [ai-powered-study-assistant - ChatGPT P1](https://chatgpt.com/uc/6b2dc91b-7a84-83ea-8cbd-809627972daa) | 1, 1, 1, 1, 1 | ScholarAI addresses all eight requested features, links material to source slides, warns against unsupported exam predictions, and includes a phased MVP, user journey and success metrics. Browser transcript reviewed; only source link retained, not a local full export. |
| [customer-churn-prediction - ChatGPT P0](https://chatgpt.com/uc/6b2dc907-8190-83ea-8305-a8b27d2d542e) | 1, 1, 1, 1, 0.5 | Defines features, cleaning, three algorithms, chronological validation, PR-AUC and SHAP, and distinguishes explanations from causal effects. The final recommendation suggests a 30-day target but leaves horizon selection open. Browser transcript reviewed; only source link retained, not a local full export. |
| [ai-powered-study-assistant - ChatGPT P2](https://chatgpt.com/uc/6b2dcf55-a908-83ea-9056-7da52d297ba5) | 1, 1, 1, 1, 1 | StudyFlow AI combines formulas, worked examples, course-grounded practice, schedule, grade tracking, dark responsive dashboard and push/email notifications. It proposes RAG, formula validation and deterministic calculation tools, with a phased release. Full browser response observed; no local full export. |
| [ai-powered-study-assistant - ChatGPT P3](https://chatgpt.com/uc/6b2dcf6b-f480-83ea-89ba-b6523a594872) | 1, 1, 1, 1, 0.5 | Studia supplies all 12 requested sections, low-confidence extraction checks, privacy, dark and responsive design, interactive calendar, a 16-week roadmap and monetization. Quantitative launch targets need baselines and feasibility testing. Full browser response observed; no local full export. |
| [personal-finance-tracker - Mistral P1](outputs/personal-finance-tracker/mistral/P1.html) | 1, 0.5, 1, 1, 0.5 | Original exported single-file FinTrack canvas: charts, sample records, budgets, filters and editing. JavaScript syntax passes. Positive debit-type values can be misclassified as income; runtime remains untested. [Source](outputs/personal-finance-tracker/mistral/P1-source.md). |
| [personal-finance-tracker - Mistral P2](outputs/personal-finance-tracker/mistral/P2.html) | 1, 0.5, 0.5, 1, 0.5 | Imported currency is retained and category totals are filtered, but the dashboard auto-selects the currency with highest unconverted nominal total rather than providing clear separate totals. The label misleadingly says currencies are mixed. JS syntax passes; runtime unverified. [Source](outputs/personal-finance-tracker/mistral/P2-source.md). |
| [personal-finance-tracker - Mistral P3](outputs/personal-finance-tracker/mistral/P3.html) | 1, 0.5, 1, 1, 0.5 | Original single HTML, [25 fictional rows](outputs/personal-finance-tracker/mistral/P3.csv), category logic and instructions in [original sample export](outputs/personal-finance-tracker/mistral/P3-sample.md). Independent totals: TRY income 96750.00, expense 17472.63; USD expense 58.99; EUR expense 129.98. Source separates currencies and defines 80%/100% warning. JS syntax passes; runtime pending. [Source](outputs/personal-finance-tracker/mistral/P3-source.md). |
| [futuristic-istanbul - OpenAI ImageGen P1](outputs/futuristic-istanbul/openai-imagegen/P1.png) | 1, 0.5, 1, 1, 1 | Golden-hour waterfront, Hagia Sophia, Blue Mosque, Galata Tower, ferries, autonomous shuttle, green roofs and preserved buildings. Spatial landmark arrangement improbable. Original 1672x941 image. |
| [futuristic-istanbul - OpenAI ImageGen P2](outputs/futuristic-istanbul/openai-imagegen/P2.png) | 1, 0.5, 1, 1, 1 | Street-level cobbles, traditional buildings, autonomous shuttles, flying cars, smart kiosk, Bosphorus ferries, bridge, greenery and sunrise. Historic skyline geography remains approximate. Original 1672x941 image. |
| [futuristic-istanbul - OpenAI ImageGen P3](outputs/futuristic-istanbul/openai-imagegen/P3.png) | 1, 0.5, 1, 1, 1 | Balanced street-level composition, Galata Tower, bridge, electric ferries, flying vehicles, solar transport shelter and golden sunrise. No conspicuous watermark or text; landmark positions still compressed. 16:9 approximately, actual 1672x941 rather than optional 4K. |
