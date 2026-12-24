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
| ChatGPT | — | — | — | — | — |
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
| ChatGPT | — | — | — | — | — |
| Gemini | — | — | — | — | — |
| Claude | — | — | — | — | — |
| Mistral | — | — | — | — | — |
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
| Gemini | — | — | — | — | — |
| Claude | — | — | — | — | — |
| Mistral | — | — | — | — | — |
| Grok | — | — | — | — | — |
