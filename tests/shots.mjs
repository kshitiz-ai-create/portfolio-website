// Ad-hoc review screenshots (dev server must be running):
//   node tests/shots.mjs <outDir> [hero|full]
import { chromium } from "@playwright/test";

const out = process.argv[2] ?? "tests/screenshots";
const mode = process.argv[3] ?? "full";

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--ignore-gpu-blocklist"],
});

async function open(width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle", timeout: 180000 });
  await page.waitForTimeout(2500);
  return { page, errors };
}

if (mode === "hero") {
  // Desktop: one shot per pipeline stage
  const { page, errors } = await open(1440, 900);
  const track = await page.evaluate(() => {
    const el = document.getElementById("top");
    return { h: el.offsetHeight, vh: window.innerHeight };
  });
  for (let i = 0; i < 5; i++) {
    const y = ((track.h - track.vh) * i) / 4;
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `${out}/stage-${i}.png` });
  }
  console.log("webgl canvas:", await page.locator("#top canvas").count(), "errors:", errors);
} else {
  const sizes = [
    { name: "desktop", width: 1440, height: 900 },
    { name: "tablet", width: 820, height: 1180 },
    { name: "mobile", width: 390, height: 844 },
  ];
  for (const s of sizes) {
    const { page, errors } = await open(s.width, s.height);
    await page.screenshot({ path: `${out}/${s.name}-hero.png` });
    await page.addStyleTag({ content: ".reveal{animation:none!important}" });
    // Walk down the page so scroll-triggered reveals play before the capture
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += s.height * 0.8) {
      await page.evaluate((y) => window.scrollTo(0, y), y);
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/${s.name}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(s.name, "overflow:", overflow, "errors:", errors);
    await page.close();
  }
}
await browser.close();
