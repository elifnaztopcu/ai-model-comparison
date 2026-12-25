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

25 Dec: no additional purchase for the two captured runs. Mistral resumed its previous prompt after the limit; source chat: https://chat.mistral.ai/work/33020e8f-239e-4acf-b023-88c9f52768ca
