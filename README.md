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

**Progress** — All 16 prompts are ready. Testing is in progress. See the [scorecards](puanlama.md) and [run records](outputs/).
