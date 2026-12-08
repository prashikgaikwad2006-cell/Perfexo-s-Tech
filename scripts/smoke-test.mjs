// Basic production smoke test. Run `npm run build && npm start`, then `npm run test:smoke`.
const base = process.env.BASE_URL || "http://localhost:3000";
const failures = [];

async function check(label, path, validator = () => true) {
  try {
    const response = await fetch(`${base}${path}`, { redirect: "manual" });
    const body = await response.text();
    const challengeUnavailable =
      label === "daily challenge API" && response.status === 503;
    if (
      (!challengeUnavailable && response.status !== 200) ||
      !validator(body, response)
    ) {
      failures.push(`${label}: HTTP ${response.status}`);
    } else {
      console.log(`PASS ${label}`);
    }
  } catch (error) {
    failures.push(`${label}: ${error.message}`);
  }
}

const routes = [
  "/", "/technologies", "/sports", "/taxonomy", "/discover", "/compare", "/learn",
  "/about", "/welcome", "/profile", "/ask", "/challenge", "/arcade", "/lab",
  "/privacy", "/terms", "/contact", "/editorial-policy",
  "/technologies/medical-technology/magnetic-resonance-imaging",
  "/quiz/magnetic-resonance-imaging",
  "/robots.txt", "/sitemap.xml",
];

for (const route of routes) await check(`GET ${route}`, route);

await check("homepage metadata", "/", (body) =>
  body.includes("<title>") && body.includes('rel="canonical"') && body.includes('application/ld+json')
);

await check("article metadata", "/technologies/medical-technology/magnetic-resonance-imaging", (body) =>
  body.includes("Magnetic Resonance Imaging") && body.includes("TechArticle")
);

await check("quiz hides answers", "/api/quiz/magnetic-resonance-imaging", (body) =>
  body.includes('"questions"') && !body.includes("correct_choice_id") && !body.includes("correctChoiceId")
);

await check("session API", "/api/auth/session", (body) => body.includes("configured"));

await check("daily challenge API", "/api/challenge/daily", (body) =>
  body.includes("challenge") || body.includes("error")
);

await check("lab API", "/api/lab", (body) => body.includes("projects"));

if (failures.length > 0) {
  console.error(`\n${failures.length} failure(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log("\nAll smoke checks passed.");
