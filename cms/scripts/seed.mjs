// Adds clearly-labelled SAMPLE data so the website pages can be reviewed.
// Usage (from the cms folder, PowerShell):
//   $env:SEED_TOKEN="<full-access API token>"; node scripts/seed.mjs
// Delete the [Sample] entries in the Strapi admin before launch.
const BASE = process.env.STRAPI_URL ?? "http://localhost:1337";
const TOKEN = process.env.SEED_TOKEN;
if (!TOKEN) { console.error("Set SEED_TOKEN to a Full access API token."); process.exit(1); }

async function post(path, data) {
  const res = await fetch(`${BASE}/api/${path}?status=published`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ data }),
  });
  const json = await res.json();
  if (!res.ok) { console.error(path, JSON.stringify(json.error ?? json)); process.exit(1); }
  console.log("created", path, data.name ?? data.title);
  return json.data.documentId;
}

const wires = await post("categories", { name: "[Sample] Building Wires", slug: "sample-building-wires", description: "Sample category for layout review. Replace with approved content.", displayOrder: 1 });
const cables = await post("categories", { name: "[Sample] Power Cables", slug: "sample-power-cables", description: "Sample category for layout review. Replace with approved content.", displayOrder: 2 });
const homes = await post("applications", { name: "[Sample] Residential wiring", slug: "sample-residential", displayOrder: 1 });
const ind = await post("applications", { name: "[Sample] Industrial installations", slug: "sample-industrial", displayOrder: 2 });

const spec = (s, c) => ({ sizeMm2: s, cores: c, ratedVoltage: "[to confirm]", temperatureRange: "[to confirm]", overallDiameter: "[to confirm]", length: "[to confirm]" });

await post("products", {
  name: "[Sample] House Wire", slug: "sample-house-wire", shortDescription: "Sample product for layout review. Replace with approved description.",
  category: wires, applications: [homes],
  construction: { conductorMaterial: "[to confirm]", conductorClassStranding: "[to confirm]", coreCount: "1", insulation: "[to confirm]" },
  specTable: [spec("1.5", "1"), spec("2.5", "1"), spec("4", "1")],
  applicableStandards: "[Applicable standard to confirm]", displayOrder: 1,
});
await post("products", {
  name: "[Sample] LT Power Cable", slug: "sample-lt-power-cable", shortDescription: "Sample product for layout review. Replace with approved description.",
  category: cables, applications: [ind],
  construction: { conductorMaterial: "[to confirm]", insulation: "[to confirm]", sheath: "[to confirm]", armourShielding: "[to confirm]" },
  specTable: [spec("10", "3"), spec("16", "3")],
  applicableStandards: "[Applicable standard to confirm]", displayOrder: 2,
});
console.log("Done. Open http://localhost:5173/products");
