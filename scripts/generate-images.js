const fs = require("fs");
const path = require("path");

const config = JSON.parse(fs.readFileSync("ai.config.json", "utf8"));
const API_KEY = process.env.FREELLMAPI_API_KEY;
const BASE_URL = config.baseUrl.replace(/\/$/, "");

function safeName(value) {
  return String(value).replace(/[^a-zA-Z0-9_-]/g, "-");
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function generate(asset) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    console.log(`محاولة ${attempt} من 3: ${asset.id}`);

    const response = await fetch(BASE_URL + "/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: asset.model || "sana",
        prompt: asset.prompt,
        n: 1,
        size: asset.size || "1024x1024"
      })
    });

    const data = await response.json();

    if (response.ok) return data;

    const message = JSON.stringify(data);
    console.log("تعذر التوليد:", message);

    if (
      attempt === 3 ||
      !(
        response.status === 429 ||
        response.status === 503 ||
        response.status >= 500
      )
    ) {
      throw new Error("فشل التوليد بعد المحاولات المتاحة");
    }

    await wait(15000);
  }
}

async function main() {
  if (!API_KEY) throw new Error("مفتاح API غير موجود");

  const planPath = process.argv[2] || "production/episode-01.json";
  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));

  const outputDir = path.join(
    "assets", "generated", safeName(plan.episodeId || "episode-01")
  );

  fs.mkdirSync(outputDir, { recursive: true });

  for (const asset of (plan.assets || []).filter(a => a.type === "image" && a.prompt)) {
    const name = safeName(asset.id || asset.sceneId || "scene");
    const outputPath = path.join(outputDir, name + ".png");

    if (fs.existsSync(outputPath) && !asset.regenerate) {
      console.log("موجودة مسبقاً:", name);
      continue;
    }

    console.log("جاري توليد:", name);
    const data = await generate(asset);
    const item = data.data?.[0];

    if (item?.b64_json) {
      fs.writeFileSync(outputPath, Buffer.from(item.b64_json, "base64"));
    } else if (item?.url) {
      const image = await fetch(item.url);
      if (!image.ok) throw new Error("فشل تحميل الصورة");
      fs.writeFileSync(outputPath, Buffer.from(await image.arrayBuffer()));
    } else {
      throw new Error("استجابة الصورة غير معروفة");
    }

    console.log("تم الحفظ:", outputPath);
  }

  console.log("انتهت عملية الإنتاج.");
}

main().catch(error => {
  console.error("خطأ:", error.message);
  process.exitCode = 1;
});
