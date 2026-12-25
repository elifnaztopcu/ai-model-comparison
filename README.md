# AI Model Comparison

Does a more detailed prompt improve the result enough to justify the extra time and cost? This experiment compares four ways of asking for the same deliverable across five models per task.

## Tasks and selection rationale

| Task | Deliverable | Why this task? |
| --- | --- | --- |
| Personal Finance Tracker | A single-page app for recording income and expenses by category | A known set of transactions makes it easy to verify the balance independently of the visual design. |
| Futuristic Istanbul | A cinematic view of Istanbul in 2050 with Galata Tower, the Bosphorus and futuristic transport | A striking image can still omit a landmark. This task separates visual appeal from adherence to the brief. |
| AI-Powered Study Assistant | A product concept for university students | A specific audience makes it easier to judge whether the proposed features address a real study problem. |
| Customer Churn Prediction | A machine learning project plan covering data, preparation, algorithms and metrics | A useful plan must connect technical decisions to a business goal and avoid using data collected after a customer leaves. |

## Model selection

The five planned platforms are ChatGPT, Gemini, Claude, Mistral and Grok. These are platform names. The run log will identify the actual model and access tier where available. Image generation requires five distinct image models. Their availability still needs to be confirmed.

## Experiment design

For each task, prepare four English prompts and give each unchanged prompt to five different models in separate sessions.

| Variant | Preparation |
| --- | --- |
| P0 | Write the prompt independently. |
| P1 | Ask an AI assistant to draft a prompt directly from the task description. |
| P2 | Have the assistant ask five questions, answer them, then request the prompt. |
| P3 | Request a role, context, constraints, output format and a final checklist. |

The target is **16 prompts and 80 outputs**. Save the drafting requests for P1–P3. Define the scoring criteria before testing and record output links, elapsed time, pricing or usage limits, and sources.

[Benchmark selection and limitations](benchmark.md)

**Progress (25 December 2026):** All 16 prompts are ready. 61 of 80 runs have provisional scores (55 local output records and six browser-source links); Grok churn P1 capture recovered. 19 trials still need scoring. See the [interim comparison report and missing-run checklist](sonuc.md), the [scorecards](puanlama.md), [original outputs](outputs/) and [cost log](maliyet.md).

## Interim submission status (25 December 2026)

This is an intentionally incomplete snapshot. There are 61 scored trials of 80 planned (76.25%): finance 14/20, Istanbul 10/20, study assistant 20/20, and churn 17/20. Of the 61, 55 have local output records, four rely on previous guest browser responses and two rely on inspected image links with author-supplied screenshots in chat; the six original exports are not locally archived. The previously incomplete Grok churn P1 was recovered from its original session. No missing score is treated as zero or invented.

- Text platforms: ChatGPT (guest, model unknown), Gemini Helium (effort unknown), Claude Sonnet 5.6 Medium, Mistral Vibe Fast (model unknown), Grok Fast (model unknown).
- Image models: Nano Banana 3 and OpenAI ImageGen (backend version unknown) have four scored outputs each; Qwen-Image-2.1 and Ideogram 4 each have one scored P0; one image model remains unselected.
- [Scores](puanlama.md) include per-variant timing, access/cost status and observed strengths; [cost evidence](maliyet.md) and [external benchmark references](benchmark.md) document unknowns and differences in evaluation conditions.
- [Interim findings](sonuc.md) are evidence notes, not the required author-written 300-500-word final conclusion. The author must supply their own interpretation and hypotheses for next week before claiming the conclusion requirement is fulfilled.
- Pending experiments: finance ChatGPT and Grok P1-P3 (6); Qwen and Ideogram P1-P3 plus one additional distinct image model P0-P3 (10); churn ChatGPT P1-P3 (3). Recover full browser outputs where possible, then verify finance runtime behavior, model versions, elapsed times and costs. Recalculate the benchmark comparison and score summaries after remaining evidence is available.
