"use strict";

/* SortBD — Bangladesh disposal guidance data.
   verdict: "yes" (recyclable), "conditional" (recyclable if clean/prepped), "no" (not recyclable curbside). */
const ITEMS = [
  {
    id: "pet-bottle", name: "PET plastic bottle", category: "Plastic · PET (#1)",
    verdict: "yes", verdictLabel: "Recyclable",
    bin: "Dry recyclables — keep separate from food waste",
    value: "Bought by weight by vangari / bottle collectors",
    prep: "Empty, rinse lightly, crush flat, cap back on",
    steps: [
      "Empty and rinse the bottle; crush it flat to save space.",
      "Keep it in a dry bag with other plastic, metal, and paper — never mixed with kitchen waste.",
      "Sell to a vangari or bottle collector, or hand it to your building's waste collector separately.",
      "Clean, separated PET is bought eagerly; bottles soaked in food waste are usually rejected."
    ],
    warn: "",
    impact: "One clean PET bottle kept out of mixed waste stays in the recycling chain instead of a landfill or drain.",
    keywords: ["water bottle", "pop bottle", "soda bottle", "plastic bottle", "bottle"]
  },
  {
    id: "plastic-bag", name: "Polythene / plastic bag", category: "Plastic film · LDPE (#4)",
    verdict: "conditional", verdictLabel: "Only if clean & dry",
    bin: "Dry recyclables only when clean; otherwise general waste",
    value: "Low — clean film is bought in bulk; dirty film is refused",
    prep: "Shake out crumbs, must be dry and free of food/oil",
    steps: [
      "Reuse it first — a bag used twice beats any recycling outcome.",
      "If clean and dry, bundle several bags together and give them with dry recyclables.",
      "If oily or food-soiled, it cannot be recycled; put it in general waste, never burn it.",
      "Prefer a cloth/jute bag next time — thin polythene is restricted in Bangladesh."
    ],
    warn: "Never burn polythene — the fumes are toxic, and thin bags clog Dhaka's drainage.",
    impact: "Polythene in drains is a direct cause of monsoon waterlogging; keeping film out of the street matters.",
    keywords: ["plastic bag", "shopping bag", "polythene", "bag"]
  },
  {
    id: "glass-bottle", name: "Glass bottle / jar", category: "Glass",
    verdict: "yes", verdictLabel: "Recyclable",
    bin: "Dry recyclables — wrap if broken",
    value: "Bought by vangari by weight; intact bottles fetch more",
    prep: "Rinse; keep intact if possible",
    steps: [
      "Rinse the bottle or jar; intact bottles are reused by local bottlers.",
      "Keep with dry recyclables, or sell to a vangari.",
      "If broken, wrap shards in newspaper or cardboard and label them so collectors are not cut."
    ],
    warn: "Broken glass mixed loose in waste injures waste pickers — always wrap it.",
    impact: "Glass can be remelted endlessly; one returned bottle displaces new raw material.",
    keywords: ["wine bottle", "beer bottle", "glass", "jar", "bottle"]
  },
  {
    id: "tin-can", name: "Tin / aluminium can", category: "Metal",
    verdict: "yes", verdictLabel: "Recyclable",
    bin: "Dry recyclables",
    value: "Good — metal is among the best-paid scrap by weight",
    prep: "Rinse, crush if safe",
    steps: [
      "Rinse out food residue so the can stays sellable.",
      "Add to dry recyclables or sell directly to a vangari — metal has strong scrap value.",
      "Sharp lids: push the lid inside the can before handing it over."
    ],
    warn: "",
    impact: "Recycling aluminium uses a small fraction of the energy of making it from ore.",
    keywords: ["can", "tin", "soda can", "aluminium", "aluminum"]
  },
  {
    id: "cardboard", name: "Cardboard / carton", category: "Paper & card",
    verdict: "conditional", verdictLabel: "Only if dry & clean",
    bin: "Dry recyclables — keep away from water",
    value: "Bought by weight; dry, flattened cartons sell best",
    prep: "Flatten; remove plastic tape if easy",
    steps: [
      "Flatten the carton and keep it dry — wet cardboard loses most of its value.",
      "Bundle with newspaper and other paper for the vangari or paper buyer.",
      "Greasy pizza-box bottoms and waxed cartons cannot be recycled; compost or general waste."
    ],
    warn: "",
    impact: "Dry paper is one of the highest-volume recoverables in the informal chain — moisture is its enemy.",
    keywords: ["carton", "cardboard", "box", "paper"]
  },
  {
    id: "battery", name: "Battery (AA / AAA / phone)", category: "Hazardous · e-waste",
    verdict: "no", verdictLabel: "Hazardous — special handling",
    bin: "Never household waste — e-waste collection point",
    value: "Some scrap buyers take them; never sell to informal burners",
    prep: "Tape the terminals; keep dry, away from children",
    steps: [
      "Do not throw batteries in household waste, drains, or open ground — they leak heavy metals.",
      "Tape over the terminals and store in a dry container.",
      "Hand them to an e-waste collector, a mobile-service shop that accepts old batteries, or a city corporation hazardous-waste drive.",
      "Swollen phone batteries: keep away from heat and hand over promptly — they can catch fire."
    ],
    warn: "Batteries in mixed waste contaminate soil and water and can ignite in collection trucks.",
    impact: "One AA battery can contaminate a large volume of soil and groundwater with heavy metals.",
    keywords: ["battery", "batteries", "cell"]
  },
  {
    id: "ewaste", name: "Old phone / electronics", category: "E-waste",
    verdict: "conditional", verdictLabel: "Recyclable via e-waste route",
    bin: "E-waste buyer / repair shop — never general waste",
    value: "Working parts and boards have resale value",
    prep: "Back up data, factory-reset, remove SIM/memory card",
    steps: [
      "Back up your data, remove the SIM and memory card, and factory-reset the device.",
      "Sell or hand it to a mobile repair shop or e-waste buyer — boards, screens, and batteries are recovered.",
      "Never break screens or burn boards at home to extract metal; the fumes are hazardous."
    ],
    warn: "Informal acid-burning of circuit boards poisons workers and nearby water — use a proper buyer.",
    impact: "Phones contain recoverable metals and rare materials; proper routing keeps toxins out of soil and water.",
    keywords: ["cellular telephone", "mobile phone", "phone", "computer", "laptop", "television", "monitor", "keyboard"]
  },
  {
    id: "food-waste", name: "Food / kitchen waste", category: "Organic",
    verdict: "conditional", verdictLabel: "Compostable, not recyclable",
    bin: "Wet/organic waste — separate bin",
    value: "No scrap value; compost value for gardens",
    prep: "Drain excess liquid; keep plastic out",
    steps: [
      "Keep food waste in a separate wet-waste bin — mixing it ruins recyclables around it.",
      "Home composting (even a balcony bucket) turns it into soil for plants.",
      "Otherwise hand it over as wet waste; many areas route organics to composting.",
      "Never dump food waste in drains — it blocks flow and breeds mosquitoes."
    ],
    warn: "",
    impact: "Organics are the largest share of household waste; separating them is what makes everything else recyclable.",
    keywords: ["banana", "apple", "orange", "food", "vegetable", "fruit", "pizza", "bread"]
  },
  {
    id: "styrofoam", name: "Styrofoam / thermocol", category: "Plastic foam · PS (#6)",
    verdict: "no", verdictLabel: "Not recyclable locally",
    bin: "General waste — minimize use",
    value: "Effectively none in the local chain",
    prep: "Break into smaller pieces so it does not blow away",
    steps: [
      "Styrofoam has no practical recycling route in Bangladesh — avoid it where possible.",
      "Reuse clean pieces as packing material.",
      "Otherwise bag it with general waste so light pieces do not scatter into drains and rivers."
    ],
    warn: "Foam breaks into micro-particles that persist in rivers for decades.",
    impact: "Foam is light, bulky, and persistent — the worst combination for drains and rivers.",
    keywords: ["styrofoam", "foam", "thermocol"]
  },
  {
    id: "clothes", name: "Old clothes / fabric", category: "Textile",
    verdict: "conditional", verdictLabel: "Reuse first, then recycle",
    bin: "Donation / second-hand market / jhut buyers",
    value: "Wearable clothes resell; worn-out fabric sells as jhut (rag)",
    prep: "Wash and dry before donating",
    steps: [
      "Wearable clothes: donate or sell into the second-hand market — reuse beats recycling.",
      "Worn-out cotton fabric is bought as jhut for wiping cloths and recycled yarn.",
      "Keep textiles dry and separate; wet fabric rots and becomes worthless."
    ],
    warn: "",
    impact: "Bangladesh's garment sector already recycles jhut at scale — your old clothes can re-enter that chain.",
    keywords: ["shirt", "jersey", "clothes", "fabric", "t-shirt", "sweatshirt"]
  }
];

const SAMPLES = [
  { label: "Sample: PET bottle", itemId: "pet-bottle" },
  { label: "Sample: AA battery", itemId: "battery" },
  { label: "Sample: Cardboard box", itemId: "cardboard" },
  { label: "Sample: Old phone", itemId: "ewaste" }
];

function $(id) { return document.getElementById(id); }

function showResult(item, note) {
  $("result-card").hidden = false;
  $("result-name").textContent = item.name;
  $("result-category").textContent = item.category + (note ? " · " + note : "");
  const v = $("result-verdict");
  v.textContent = item.verdictLabel;
  v.className = "verdict" + (item.verdict === "conditional" ? " conditional" : item.verdict === "no" ? " no" : "");
  $("result-bin").textContent = item.bin;
  $("result-value").textContent = item.value;
  $("result-prep").textContent = item.prep;
  const ol = $("result-steps");
  ol.innerHTML = "";
  item.steps.forEach(function (s) {
    const li = document.createElement("li");
    li.textContent = s;
    ol.appendChild(li);
  });
  const warn = $("result-warn");
  warn.hidden = !item.warn;
  warn.textContent = item.warn || "";
  $("result-impact").textContent = item.impact;
  $("result-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

function itemById(id) { return ITEMS.find(function (i) { return i.id === id; }); }

/* Map a MobileNet (ImageNet) label to a guidance item by keyword. */
function matchLabel(label) {
  const text = label.toLowerCase();
  let best = null, bestLen = 0;
  ITEMS.forEach(function (item) {
    item.keywords.forEach(function (kw) {
      if (text.indexOf(kw) !== -1 && kw.length > bestLen) { best = item; bestLen = kw.length; }
    });
  });
  return best;
}

let modelPromise = null;
function loadModel() {
  if (!modelPromise) {
    if (typeof mobilenet === "undefined") return Promise.reject(new Error("model unavailable offline"));
    modelPromise = mobilenet.load({ version: 2, alpha: 0.5 });
  }
  return modelPromise;
}

async function analyzePhoto() {
  const img = $("preview");
  const status = $("analyze-status");
  if (!img.src) return;
  status.textContent = "Loading on-device model…";
  try {
    const model = await loadModel();
    status.textContent = "Analyzing…";
    const preds = await model.classify(img, 3);
    const top = preds[0];
    const item = matchLabel(top.className);
    if (item) {
      status.textContent = "Detected: " + top.className.split(",")[0] + " (" + Math.round(top.probability * 100) + "% confidence)";
      showResult(item, "matched from photo");
    } else {
      status.textContent = "Detected “" + top.className.split(",")[0] + "” — not in our guidance list yet. Pick the closest type below.";
    }
  } catch (e) {
    status.textContent = "On-device model unavailable (offline?). Pick the item type below — guidance works the same.";
  }
}

function setPreview(file) {
  const url = URL.createObjectURL(file);
  const img = $("preview");
  img.src = url;
  img.hidden = false;
  $("analyze-btn").disabled = false;
  $("analyze-status").textContent = "";
}

function init() {
  const dz = $("dropzone"), input = $("file-input");
  dz.addEventListener("click", function () { input.click(); });
  dz.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") input.click(); });
  input.addEventListener("change", function () { if (input.files[0]) setPreview(input.files[0]); });
  ["dragover", "dragenter"].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add("drag"); });
  });
  ["dragleave", "drop"].forEach(function (ev) {
    dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove("drag"); });
  });
  dz.addEventListener("drop", function (e) {
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) setPreview(f);
  });
  $("analyze-btn").addEventListener("click", analyzePhoto);

  const samples = $("samples");
  SAMPLES.forEach(function (s) {
    const b = document.createElement("button");
    b.textContent = s.label;
    b.addEventListener("click", function () {
      $("analyze-status").textContent = "Sample item (offline demo).";
      showResult(itemById(s.itemId), "sample");
    });
    samples.appendChild(b);
  });

  const chips = $("chips");
  ITEMS.forEach(function (item) {
    const b = document.createElement("button");
    b.textContent = item.name;
    b.addEventListener("click", function () { showResult(item); });
    chips.appendChild(b);
  });
}

document.addEventListener("DOMContentLoaded", init);
