# SortBD — Can I Recycle This?

A web app that tells you whether an item is recyclable and exactly how to dispose of it in Bangladesh — including what the informal *vangari* (scrap-buyer) chain will pay for, what must stay dry and separated, and what must never enter household waste (batteries, e-waste).

Built for **Arbiter Hacks V1 — Theme track: Rethinking Waste**.

## The problem

Dhaka generates roughly 6,500 tonnes of waste a day. Bangladesh already has a large informal recycling economy — *vangari* scrap buyers, *tokai* collectors, *jhut* (rag) traders — that recovers much of the city's plastic, metal, paper, and fabric. The weak point is the first five seconds at home: when recyclables are mixed with food waste, they become worthless and go to landfill; clean and separated, the same items are bought eagerly.

SortBD targets that decision. Snap a photo (or pick the item type) and get a verdict, the right bin/route, the scrap value, the prep needed, and step-by-step Bangladesh-specific disposal guidance.

## How it works

- **Photo flow:** upload or take a photo; an on-device MobileNet model (TensorFlow.js, runs entirely in the browser — the photo never leaves the device) identifies the item and maps it to a guidance entry.
- **Pick flow:** tap an item type (PET bottle, battery, cardboard, old phone, …) — works fully offline.
- **Sample flow:** built-in sample items demonstrate the full result experience with no network at all.
- **Guidance data:** 10 item categories covering plastic types (PET, film, foam), glass, metal, paper/card, batteries, e-waste, organics, and textiles — each with verdict, disposal route, vangari value, prep, steps, hazards, and impact.

## Run it

No build step, no keys, no backend:

```bash
cd arbiter-hacks
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser. The photo classifier loads TensorFlow.js from a CDN on first use; without network, the pick/sample flows still work.

## Demo script (2–3 minutes)

1. **Hook (20s):** "Dhaka throws away thousands of tonnes a day, but much of it is only 'waste' because it got mixed. The vangari at your gate would buy half of it — if it's clean. SortBD answers the only question that matters: can I recycle this, and where does it go?"
2. **Photo flow (40s):** Upload a photo of a plastic bottle → verdict "Recyclable", rinse/crush steps, vangari value. Point out the analysis happens on-device; no photo is uploaded anywhere.
3. **Hazard flow (40s):** Tap the battery sample → "Hazardous — special handling", tape-the-terminals and e-waste routing, with the warning about heavy metals. This is the impact beat: one battery in mixed waste contaminates soil and water.
4. **Conditional flow (30s):** Pick cardboard → "Only if dry & clean". Show how moisture decides value in the informal chain.
5. **Close (20s):** "Sorting at the source is the cheapest waste intervention there is. SortBD makes it a five-second habit, in the language of the system Bangladesh already runs on."

## What's real vs. stubbed

- **Real:** full UI, photo upload/preview, on-device MobileNet classification with keyword mapping to guidance, offline pick/sample flows, complete guidance content for 10 categories.
- **Stubbed/limited:** MobileNet is a general ImageNet model, not waste-trained — it recognizes common items (bottles, cans, phones) but will miss ambiguous ones; the pick flow is the reliable fallback. Vangari values are qualitative ("bought by weight"), not live prices. Guidance is Dhaka-centric and indicative.
- **Next steps:** fine-tune a small waste-specific classifier (e.g., on a public waste-image dataset), Bangla UI toggle, ward-level collection-point map, live scrap-price board.

## Tech

Static HTML/CSS/JS. TensorFlow.js + MobileNet v2 (CDN, client-side only). No server, no API keys, no tracking.

## License

MIT — free to reuse.
