# Cost and timing log

24 December 2026 · Web interfaces. No additional purchases. A subscription price is not a per-response charge. Displayed modes do not establish an underlying model version.

| Platform | Access and limit evidence | Official source |
| --- | --- | --- |
| ChatGPT | Guest access, no fee for observed runs. The user's paid plan was not active in this browser. | [Plans](https://chatgpt.com/pricing/) |
| Gemini | Plus badge, Helium mode. Existing account, actual subscription payment unknown. Limits vary with availability. | [Usage limits](https://support.google.com/gemini/answer/16275805?hl=en) |
| Mistral Vibe | Signed in. Fast mode on study and churn runs. Message limit reached on churn P3. The UI indicated Friday 03:13 for renewal. | [Plans](https://mistral.ai/pricing/) |
| Claude | Free tier $0/month. Signed in, Sonnet 5.6 Medium. | [Plans](https://claude.com/pricing) |
| Grok | Free tier $0/month. Signed in, Fast mode. Underlying version unknown. Image generation unavailable on this plan at Istanbul P0. Free message limit reached at finance P1. No reset time shown. | [Plans](https://x.ai/pricing) |

An upper bound measures submission to a later observation of completion, including any delay before inspection. Do not use it to rank speed. Missing times are unknown. No valid per-token cost can be derived from these web sessions.

| Task | Platform | Variant | Seconds |
| --- | --- | --- | --- |
| ai-powered-study-assistant | chatgpt | [P0](outputs/ai-powered-study-assistant/chatgpt/P0.txt) | ≤63 (observed complete) |
| ai-powered-study-assistant | gemini | [P0](outputs/ai-powered-study-assistant/gemini/P0.txt) | ≤16 (first observed complete) |
| ai-powered-study-assistant | gemini | [P1](outputs/ai-powered-study-assistant/gemini/P1.txt) | ≤56 (first observed complete) |
| ai-powered-study-assistant | gemini | [P2](outputs/ai-powered-study-assistant/gemini/P2.txt) | ≤24 (first observed complete) |
| ai-powered-study-assistant | gemini | [P3](outputs/ai-powered-study-assistant/gemini/P3.txt) | ≤34 (first observed complete) |
| ai-powered-study-assistant | mistral | [P0](outputs/ai-powered-study-assistant/mistral/P0.txt) | Not measured |
| ai-powered-study-assistant | mistral | [P1](outputs/ai-powered-study-assistant/mistral/P1.txt) | ≤57 (first observed complete) |
| ai-powered-study-assistant | mistral | [P2](outputs/ai-powered-study-assistant/mistral/P2.txt) | ≤50 (first observed complete) |
| ai-powered-study-assistant | mistral | [P3](outputs/ai-powered-study-assistant/mistral/P3.txt) | ≤36 (first observed complete) |
| customer-churn-prediction | gemini | [P0](outputs/customer-churn-prediction/gemini/P0.txt) | ≤24 (first observed complete) |
| customer-churn-prediction | gemini | [P1](outputs/customer-churn-prediction/gemini/P1.txt) | ≤34 (first observed complete) |
| customer-churn-prediction | gemini | [P2](outputs/customer-churn-prediction/gemini/P2.txt) | ≤28 (first observed complete) |
| customer-churn-prediction | gemini | [P3](outputs/customer-churn-prediction/gemini/P3.txt) | ≤120 (first observed complete) |
| customer-churn-prediction | mistral | [P0](outputs/customer-churn-prediction/mistral/P0.txt) | ≤18 (first observed complete) |
| customer-churn-prediction | mistral | [P1](outputs/customer-churn-prediction/mistral/P1.txt) | ≤39 (first observed complete) |
| customer-churn-prediction | mistral | [P2](outputs/customer-churn-prediction/mistral/P2.txt) | ≤39 (first observed complete) |
| futuristic-istanbul | gemini | [P0](outputs/futuristic-istanbul/gemini/P0.jpg) | Not measured |
| futuristic-istanbul | gemini | [P1](outputs/futuristic-istanbul/gemini/P1.jpg) | Not measured |
| futuristic-istanbul | gemini | [P2](outputs/futuristic-istanbul/gemini/P2.jpg) | Not measured |
| futuristic-istanbul | gemini | [P3](outputs/futuristic-istanbul/gemini/P3.jpg) | Not measured |
| personal-finance-tracker | chatgpt | [P0](outputs/personal-finance-tracker/chatgpt/P0.txt) | Not measured |
| personal-finance-tracker | gemini | [P0](outputs/personal-finance-tracker/gemini/P0.html) | Not measured |
| personal-finance-tracker | gemini | [P1](outputs/personal-finance-tracker/gemini/P1.html) | ≤187 (export check) |
| personal-finance-tracker | gemini | [P2](outputs/personal-finance-tracker/gemini/P2.html) | ≤108 (export check) |
| personal-finance-tracker | gemini | [P3](outputs/personal-finance-tracker/gemini/P3.txt) | ≤239 (first observed complete) |
| personal-finance-tracker | mistral | [P0](outputs/personal-finance-tracker/mistral/P0.tsx) | Not measured |
| personal-finance-tracker | grok | [P0](outputs/personal-finance-tracker/grok/P0.txt) | Not measured |
| ai-powered-study-assistant | grok | [P0](outputs/ai-powered-study-assistant/grok/P0.txt) | < 41 |
| customer-churn-prediction | claude | [P0](outputs/customer-churn-prediction/claude/P0.txt) | Not measured |
| customer-churn-prediction | claude | [P1](outputs/customer-churn-prediction/claude/P1.txt) | < 108 |
| customer-churn-prediction | claude | [P2](outputs/customer-churn-prediction/claude/P2.txt) | < 79 |
| customer-churn-prediction | claude | [P3](outputs/customer-churn-prediction/claude/P3.txt) | < 110 |
| customer-churn-prediction | grok | [P0](outputs/customer-churn-prediction/grok/P0.txt) | < 50 |
| customer-churn-prediction | grok | [P1](outputs/customer-churn-prediction/grok/P1.txt) | < 59 |
| customer-churn-prediction | grok | [P2](outputs/customer-churn-prediction/grok/P2.txt) | < 55 |
| customer-churn-prediction | grok | [P3](outputs/customer-churn-prediction/grok/P3.txt) | < 79 |
| ai-powered-study-assistant | claude | [P0](outputs/ai-powered-study-assistant/claude/P0.txt) | < 254 |
| ai-powered-study-assistant | claude | [P1](outputs/ai-powered-study-assistant/claude/P1.txt) | < 86 |
| ai-powered-study-assistant | claude | [P2](outputs/ai-powered-study-assistant/claude/P2.txt) | < 48 |
| ai-powered-study-assistant | grok | [P1](outputs/ai-powered-study-assistant/grok/P1.txt) | < 119 |
| ai-powered-study-assistant | grok | [P2](outputs/ai-powered-study-assistant/grok/P2.txt) | < 122 |
| ai-powered-study-assistant | grok | [P3](outputs/ai-powered-study-assistant/grok/P3.txt) | < 48 |
| ai-powered-study-assistant | claude | [P3](outputs/ai-powered-study-assistant/claude/P3.txt) | < 58 |
| personal-finance-tracker | claude | [P0](outputs/personal-finance-tracker/claude/P0.txt) | < 301 |
| personal-finance-tracker | claude | [P1](outputs/personal-finance-tracker/claude/P1.txt) | < 133 |
| personal-finance-tracker | claude | [P2](outputs/personal-finance-tracker/claude/P2.txt) | < 218 |
| personal-finance-tracker | claude (Sonnet 5.6 Medium, Free) | [P3](outputs/personal-finance-tracker/claude/P3.txt) | Not measured reliably |
| customer-churn-prediction | mistral (Fast) | [P3](outputs/customer-churn-prediction/mistral/P3.md) | Not measured; resumed after prior rate limit |
| futuristic-istanbul | OpenAI ImageGen (version unknown) | [P0](outputs/futuristic-istanbul/openai-imagegen/P0.png) | Not measured |
| ai-powered-study-assistant | ChatGPT guest | [P1](https://chatgpt.com/uc/6b2dc91b-7a84-83ea-8cbd-809627972daa) | Not measured |
| customer-churn-prediction | ChatGPT guest | [P0](https://chatgpt.com/uc/6b2dc907-8190-83ea-8305-a8b27d2d542e) | Not measured |
| ai-powered-study-assistant | ChatGPT guest | [P2](https://chatgpt.com/uc/6b2dcf55-a908-83ea-9056-7da52d297ba5) | <= 58 (observed complete) |
| ai-powered-study-assistant | ChatGPT guest | [P3](https://chatgpt.com/uc/6b2dcf6b-f480-83ea-89ba-b6523a594872) | <= 47 (observed complete) |
| personal-finance-tracker | Mistral Fast | [P1](outputs/personal-finance-tracker/mistral/P1.html) | Not measured reliably |
| personal-finance-tracker | Mistral Fast | [P2](outputs/personal-finance-tracker/mistral/P2.html) | Not measured reliably |
| personal-finance-tracker | Mistral Fast | [P3](outputs/personal-finance-tracker/mistral/P3.html) | Not measured reliably |
| futuristic-istanbul | OpenAI ImageGen | [P1](outputs/futuristic-istanbul/openai-imagegen/P1.png) | 98 (tool completion incl. queue) |
| futuristic-istanbul | OpenAI ImageGen | [P2](outputs/futuristic-istanbul/openai-imagegen/P2.png) | 149 (tool completion incl. queue) |
| futuristic-istanbul | OpenAI ImageGen | [P3](outputs/futuristic-istanbul/openai-imagegen/P3.png) | 50 (tool completion incl. queue) |
| futuristic-istanbul | Qwen Image 2.1 | P0 (original visually verified, author screenshot; no local binary) | Not measured reliably |


25 Dec: no additional purchase for the two captured runs. Mistral resumed its previous prompt after the limit; source chat: https://chat.mistral.ai/work/33020e8f-239e-4acf-b023-88c9f52768ca

25 Dec: Both guest ChatGPT text responses were observed complete. Their exact underlying model and elapsed time are unknown. OpenAI image generation has an existing local PNG; no separate per-image charge or timing is verified.

25 Dec: Mistral three HTML canvases were exported and source checked. ImageGen three separate calls used unchanged prompts; no separate per-image fee was confirmed. [Qwen Image 2.1 public demo](https://huggingface.co/spaces/Qwen/Qwen-Image-2.1) displayed an image on Speed 1024px with prompt enhancement disabled, but two download attempts timed out. Original subsequently opened and inspected; scored 4/5.

## Interim submission: official access/limit reference (checked 25 December 2026)

These published plan descriptions contextualize access; none establish actual marginal cost in the experiment. No additional purchase was recorded. Currency, taxes and account-specific prices can vary.

| Platform | Published access/limit | Experiment applicability | Official source |
| --- | --- | --- | --- |
| ChatGPT | Free plan $0/month; image and tool access limited | Guest runs, not verified signed-in Free plan; underlying model and exact limit unknown | [Pricing](https://chatgpt.com/tr-TR/pricing/) |
| Gemini / Nano Banana 3 | AI Plus supports manually selected Helium and has usage limits; Google One Turkey advertises AI Plus but the retrieved page does not expose a numeric plan price | Plus badge observed; account payment, thinking level, exact usage and per-image charge not verified | [Model access](https://support.google.com/gemini/answer/18648722), [Limits](https://support.google.com/gemini/answer/16275805), [Turkey plans](https://one.google.com/intl/tr_tr/about/google-ai-plans/) |
| Claude | Free $0/month; limited over 5-hour and weekly windows, dependent on usage | Free tier observed; no exact remaining quota measured | [Pricing](https://claude.com/pricing) |
| Mistral Vibe | Free allowance for Vibe; free mode does not include API usage | Signed-in plan unknown; actual message restriction observed in test | [Pricing](https://mistral.ai/pricing/), [Usage limits](https://docs.mistral.ai/admin/billing-usage/usage-limits) |
| Grok | Free $0/month with limited access; paid tiers provide higher limits | Free tier observed; actual message and image restrictions encountered | [Pricing](https://x.ai/pricing) |
| OpenAI ImageGen | Exact tool backend and marginal charge unknown | Existing tool access; original PNGs retained but no verified per-image billing | [Run log above](#cost-and-timing-log) |
| Qwen-Image-2.1 | Public demo accessed; no purchase recorded | Original visually inspected; P0 scored, no reliable time or verified marginal cost | [Public demo](https://huggingface.co/spaces/Qwen/Qwen-Image-2.1) |

**Cost comparison:** Claude and Grok were explicitly observed on free tiers, and ChatGPT guest access incurred no additional recorded fee; however, output coverage and rate limits differ. No defensible cheapest-per-output ranking is possible because quota consumption, existing subscription allocation, exact model pricing and complete comparable timing are missing. In particular, the upper-bound timing observations and ImageGen queue-inclusive timing should not be averaged together to rank model speed.

25 Dec: Grok churn P1 original chat was recovered. Previously logged capture elapsed <=59 seconds remains an upper bound; no new generation or fee. [Original source](outputs/customer-churn-prediction/grok/P1-source.md).

25 Dec: Ideogram 4 P0 (20 steps, 1024x1024, seed 1578243419, local Qwen rewrite), original visually inspected and author screenshot supplied; 3.5/5. Public demo, no purchase recorded. Reliable generation time and marginal cost unknown. Both new image binaries still need local archival. [Demo](https://huggingface.co/spaces/ideogram-ai/ideogram4).

Qwen Image 2.1 and Ideogram 4 are supplemental image experiments excluded from the primary 80, with no measured time or verified marginal cost.
