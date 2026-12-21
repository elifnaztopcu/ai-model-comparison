# AI Model Comparison

How much does the way we write a prompt affect the result? This experiment will compare output quality, response time, and cost across four tasks. All prompts and evaluations will be in English.

## Tasks

| Category | Task | What to check |
| --- | --- | --- |
| Coding | Student Expense Tracker | Does the app calculate totals correctly when a student adds or removes an expense? |
| Image generation | Sci-Fi Movie Poster | Does the poster follow the visual brief and keep the title readable? |
| Product design | AI-Powered Student Assistant | Does the proposal solve a specific problem students face? |
| Project planning | AI-Based Movie Recommendation System | Does the plan explain how to build and evaluate a first version? |

## Experiment design

Each task will use four prompt variants. Five different models will receive the same set of prompts for each task, for a target of **80 outputs**.

| Variant | How the prompt is written |
| --- | --- |
| P0 | Write the prompt independently. |
| P1 | Ask an AI model to write a prompt directly from the task description. |
| P2 | Ask an AI model to pose five clarifying questions before drafting the prompt from the answers. |
| P3 | Ask an AI model to include a role, context, constraints, an output format, and a final checklist. |

## Evaluation

Before testing, define the scoring criteria for each task. Record the exact model name, output, response time, and price or free usage limit for each run. Compare the scores with published benchmarks and discuss where the results differ.

**Status** — The four tasks are selected. Model selection and testing are still pending.
