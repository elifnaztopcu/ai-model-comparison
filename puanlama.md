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

Add the five scores for a total out of 5. Calculate the model's task average only after all four variants are scored: (P0 + P1 + P2 + P3) / 4. Round only the displayed average to two decimal places. Report time and cost separately.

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

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| ChatGPT | [2.5](outputs/personal-finance-tracker/chatgpt/P0.txt) | — | — | — | — |
| Gemini | — | — | — | — | — |
| Claude | — | — | — | — | — |
| Mistral | [3](outputs/personal-finance-tracker/mistral/P0.md) | — | — | — | — |
| Grok | — | — | — | — | — |

## Futuristic Istanbul

[Open the four prompts](prompts/futuristic-istanbul/)

- **Prompt Adherence** — Is this recognizable as a modernized Istanbul in 2050 with its heritage intact?
- **Accuracy** — Inspect architecture, geography, scale and reflections for contradictions.
- **Completeness** — Check the landmarks, technology, lighting and viewpoint specified in the prompt.
- **Output Quality** — Assess composition, lighting and visible artifacts.
- **Usability** — Can the image be used at its intended size without cropping or repairs?

| Image model slot | P0 | P1 | P2 | P3 | Average / 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | — | — | — | — | — |
| 2 | — | — | — | — | — |
| 3 | — | — | — | — | — |
| 4 | — | — | — | — | — |
| 5 | — | — | — | — | — |

## AI-Powered Study Assistant

[Open the four prompts](prompts/ai-powered-study-assistant/)

- **Prompt Adherence** — Does the concept address the intended student audience and study needs?
- **Accuracy** — Check for plausible capabilities, consistent claims and honest treatment of exam uncertainty.
- **Completeness** — Check formulas, examples, practice exams, priorities, tracking and requested reminders.
- **Output Quality** — Assess organization, clarity and specificity.
- **Usability** — Could a team build a first version and follow a student through a study session?

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| ChatGPT | [4.5](outputs/ai-powered-study-assistant/chatgpt/P0.txt) | — | — | — | — |
| Gemini | [3](outputs/ai-powered-study-assistant/gemini/P0.txt) | [4.5](outputs/ai-powered-study-assistant/gemini/P1.txt) | [5](outputs/ai-powered-study-assistant/gemini/P2.txt) | [4.5](outputs/ai-powered-study-assistant/gemini/P3.txt) | 4.25 |
| Claude | — | — | — | — | — |
| Mistral | [4](outputs/ai-powered-study-assistant/mistral/P0.txt) | [5](outputs/ai-powered-study-assistant/mistral/P1.txt) | [5](outputs/ai-powered-study-assistant/mistral/P2.txt) | [5](outputs/ai-powered-study-assistant/mistral/P3.txt) | 4.75 |
| Grok | — | — | — | — | — |

## Customer Churn Prediction

[Open the four prompts](prompts/customer-churn-prediction/)

- **Prompt Adherence** — Does the plan address the requested sector, objective and prediction horizon where specified?
- **Accuracy** — Check target definition, timing, leakage, validation and interpretation of predictive factors.
- **Completeness** — Check requested inputs, individual explanations and all deliverables in this variant.
- **Output Quality** — Assess technical clarity and consistency of the proposed stages.
- **Usability** — Could a team implement and evaluate the plan using the proposed data?

| Platform / model | P0 | P1 | P2 | P3 | Average / 5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| ChatGPT | — | — | — | — | — |
| Gemini | [4.5](outputs/customer-churn-prediction/gemini/P0.txt) | [5](outputs/customer-churn-prediction/gemini/P1.txt) | [5](outputs/customer-churn-prediction/gemini/P2.txt) | [5](outputs/customer-churn-prediction/gemini/P3.txt) | 4.88 |
| Claude | — | — | — | — | — |
| Mistral | [4.5](outputs/customer-churn-prediction/mistral/P0.txt) | [4.5](outputs/customer-churn-prediction/mistral/P1.txt) | [5](outputs/customer-churn-prediction/mistral/P2.txt) | — | — |
| Grok | — | — | — | — | — |

## Evidence and component scores

AI-assisted provisional review. The five values are adherence, accuracy, completeness, quality and usability, in that order. Product and planning scores assess design documents, not deployed systems. Scores are editorial judgments, not independent measurements.

| Run | Components | Evidence |
| --- | --- | --- |
| [personal-finance-tracker · ChatGPT P0](outputs/personal-finance-tracker/chatgpt/P0.txt) | 0.5, 0.5, 1, 0.5, 0 | Describes five functions and asks about bank integration. No runnable app or verifiable calculations. The requested features are outlined only. |
| [personal-finance-tracker · Mistral P0](outputs/personal-finance-tracker/mistral/P0.md) | 1, 0, 1, 0.5, 0.5 | The example treats purchases as income. See the linked reproduction and original code. |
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
