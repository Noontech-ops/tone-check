# tone-check

**See the gap between how you meant it and how it reads.**

![tone-check screenshot](docs/hero.png)

A browser tool that flags when your draft messages might land differently than you intend. It doesn't rewrite — it names the gap: "probably meant *efficient* → reads as *dismissive*."

## How it works

- Paste a draft email, Slack message, or any text
- Real-time analysis flags phrases with tone gaps
- Each finding shows the likely intent vs. how it actually reads
- An overall meter shows the tone temperature: clear → mild → warm → hot

Detects passive-aggressive markers ("per my last email"), condescending language ("obviously," "it's pretty simple"), hedge-then-attack patterns ("no offense, but"), minimizers ("just a thought"), and structural signals like missing greetings or terse replies.

## Analysis pipeline

Six detection categories run in parallel, each producing scored findings. When patterns overlap (a phrase matching both condescending and passive-aggressive), deduplication keeps the highest-severity match using character-level exclusion zones. The overall tone temperature is a weighted blend of max severity and average density — a single "per my last email" heats the meter more than ten mild hedges.

## Run locally

```bash
python3 -m http.server 8082
# Open http://localhost:8082
```

No dependencies. No build step. No API calls. Everything runs in your browser.

## Live

🔗 [Try it here](https://noontech-ops.github.io/tone-check/)

## Status

✅ v1 — working.

## License

MIT
