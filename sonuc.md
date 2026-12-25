# Task 3 - Interim comparison report

**Status: 25 December 2026.** All 16 prompts have been prepared. 59 of 80 planned primary trials have provisional scores (73.75%). 55 scored trials have local output evidence; four ChatGPT responses have linked evidence but no local original export. Two additional image runs were scored separately using inspected original links and author screenshots in chat; they are not included in the primary count. The original Grok churn P1 response was reopened, its ending verified and restored, and the trial scored. This is an interim report, not a claim that all 80 trials were completed.

## Coverage

| Task | Scored / planned | Remaining |
| --- | ---: | --- |
| Personal Finance Tracker | 14 / 20 | 6 |
| Futuristic Istanbul | 8 / 20 | 12 |
| AI-Powered Study Assistant | 20 / 20 | 0 |
| Customer Churn Prediction | 17 / 20 | 3 |
| **Total** | **59 / 80** | **21** |

## Findings based on matched runs

Only models with all four scored prompt variants are included in each row below. The averages are descriptive, not general model rankings. All scores are out of five.

| Task | Complete model sets | P0 | P1 | P2 | P3 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Finance | 3 | 3.67 | 4.00 | 3.83 | 3.33 |
| Istanbul | 2 | 4.50 | 4.25 | 4.50 | 4.25 |
| Study assistant | 5 | 3.60 | 4.90 | 5.00 | 4.80 |
| Churn | 4 | 4.75 | 4.88 | 5.00 | 4.88 |

- **Finance:** a more detailed prompt did not guarantee a usable artifact. Gemini P3 supplied sample CSV and instructions but no accessible HTML. Claude delivered all four artifacts; scores remain provisional because browser execution has not been independently checked. Mistral P0 also exposed a sample transaction classification error.
- **Image:** both image systems visually preserve historic buildings and introduce modern transport, but landmark arrangement is geographically doubtful. Nano Banana 3 and OpenAI ImageGen have all four variants. In supplemental trials excluded from the primary count, Qwen Image 2.1 P0 scored 4/5 and Ideogram 4 P0 scored 3.5/5 after original images were inspected. Qwen has a clean but generic skyline; Ideogram has stronger heritage cues but duplicated text and garbled signage. Five-model image ranking is not possible yet.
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
| Istanbul | Claude, Mistral, Grok | P0, P1, P2, P3 for each (image generation access not established) |
| Churn | ChatGPT | P1, P2, P3 |

Also export the four linked ChatGPT responses locally, verify finance runtime behavior with the supplied fictional CSV data, and record the model IDs and costs where the service makes them available. Resume only where models are accessible; do not invent missing outputs, times or costs.

## Conclusion

The evidence supports the narrower conclusion that clearer task requirements help models produce relevant and actionable study concepts and churn plans. It does not establish that longer prompts are always better, that a particular platform is universally best, or that the extra prompt complexity is worth a measured monetary or time premium. For the observed tasks, clarity, verifiability and a specific deliverable are more useful signals than length alone.

### Overall conclusion and next-week hypothesis

Through my comparisons, I observed that each AI model has strengths and weaknesses in different areas. Claude performed well in the coding task, ChatGPT in image generation through ImageGen, ChatGPT and Mistral in product design, and Claude and Grok in machine learning project planning. Therefore, I believe it is better to choose a model according to the nature of the task rather than use the same model for every task.

When comparing the prompts, I noticed that longer and more detailed prompts did not always produce better results. In my opinion, how well a prompt serves its purpose is more important than its length. I also observed that benchmark results alone are not sufficient to explain how well models perform on every task. Since I could not complete some experiments due to free-tier usage limits, it was not possible to establish a definitive overall ranking.

Next week, I would like to test the hypothesis that purpose-driven prompts can produce better results than long and detailed prompts.

[Prompts](prompts/) | [Original evidence](outputs/) | [Scorecards](puanlama.md) | [Cost and timing](maliyet.md) | [Benchmark rationale](benchmark.md)

### Resume note
ChatGPT churn P1 and P2 were submitted in separate guest conversations on 25 December. The browser became unresponsive before completion could be verified. Do not resubmit until checking these sessions: [P1](https://chatgpt.com/uc/6b2dcfc9-aac4-83ea-85e7-bf9128b58a2a), [P2](https://chatgpt.com/uc/6b2dcfd9-1db4-83ea-9d94-c0f824c6dd78). These are not counted as completed.

### Final archival notes
Mistral P1-P3 original HTML files and P3 sample CSV retained, with JavaScript syntax checks. OpenAI ImageGen P1-P3 native PNGs retained. Guest ChatGPT churn P1 reopened without transcript; the previous four scored guest responses were observed live but the links may no longer be accessible, so their evidence is provisional and not independent of reviewer notes. Qwen and Ideogram P0 were visually inspected and scored using browser evidence and author screenshots; original binaries still need local archival.

### Resume log - 25 December 2026

- Grok churn P1 original response recovered and scored, no new generation. [Source](outputs/customer-churn-prediction/grok/P1-source.md).
- Grok finance P1 resubmitted unchanged in a fresh Fast session, but the free-message limit blocked the response. No score or time claimed. [Session](https://grok.com/c/5a6a9cba-85fd-4b1c-8d62-587d83f729e3?rid=bcf12828-ff9e-492d-9d4e-0f57e15bfd9a75).
- Guest ChatGPT churn P1 old transcript unavailable. A fresh run was observed generating at [this session](https://chatgpt.com/uc/6b2e0cb0-9020-83ea-8bac-f6c0311bc7d9), but the browser stopped responding before completion or full export could be verified. Unscored.
- Qwen Image 2.1 P0 rerun with prompt enhancement off and Speed 1024px. The UI exposed an [original PNG download](https://qwen-qwen-image-2-1.hf.space/gradio_api/file=/tmp/gradio/823ae8b813bd8af863b3e1e2ee9e52560794d6c6cd86cb5ad84ce8137593b9ea/image.png) but browser download timed out; later opened and inspected; scored 4/5. Local original file still pending; temporary link may expire. [Demo](https://huggingface.co/spaces/Qwen/Qwen-Image-2.1).
- Stable Diffusion 3.5 Large official [Space](https://huggingface.co/spaces/stabilityai/stable-diffusion-3.5-large) reports build error; not scored or selected as a completed model.
- Ideogram 4 [public demo](https://huggingface.co/spaces/ideogram-ai/ideogram4) P0 submitted unchanged and an [original WebP output](https://ideogram-ai-ideogram4.hf.space/gradio_api/file=/tmp/gradio/878adcdf42456bc2c0c07b856eccd8e21bedacad4ecd3d533d283786606d7b20/image.webp) was generated (20 steps, 1024x1024, seed 1578243419). Remote caption upsampler was unavailable and the interface fell back to local Qwen rewriting. The observed caption is archived [here](outputs/futuristic-istanbul/ideogram4/P0-source.md). The temporary output link may expire; later opened and inspected; scored 3.5/5. Local original file still pending.
