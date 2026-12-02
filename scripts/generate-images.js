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

    console.log("تعذر التوليد:", JSON.stringify(data));

    if (
      attempt === 3 ||
      !(response.status === 429 || response.status === 503 || response.status >= 500)
    ) {
      throw new Error("فشل التوليد بعد المحاولات المتاحة");
    }

    await wait(15000);
  }
}

function detectExtension(buffer) {
  if (
    buffer[0] === 0xFF &&
    buffer[1] === 0xD8 &&
    buffer[2] === 0xFF
  ) return ".jpg";

  if (
    buffer[0] === 0x89 &&
    buffer.toString("ascii", 1, 4) === "PNG"
  ) return ".png";

  if (
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) return ".webp";

  throw new Error("صيغة الصورة غير مدعومة أو غير معروفة");
}

async function getImageBuffer(item) {
  if (item?.b64_json) {
    return Buffer.from(item.b64_json, "base64");
  }

  if (item?.url) {
    const response = await fetch(item.url);

    if (!response.ok) {
      throw new Error("فشل تحميل الصورة");
    }

    return Buffer.from(await response.arrayBuffer());
  }

  throw new Error("استجابة الصورة لا تحتوي على بيانات أو رابط");
}

async function main() {
  if (!API_KEY) {
    throw new Error("مفتاح API غير موجود في FREELLMAPI_API_KEY");
  }

  const planPath = process.argv[2] || "production/episode-01.json";

  if (!fs.existsSync(planPath)) {
    throw new Error("ملف خطة الإنتاج غير موجود: " + planPath);
  }

  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));

  const outputDir = path.join(
    "assets",
    "generated",
    safeName(plan.episodeId || "episode-01")
  );

  fs.mkdirSync(outputDir, { recursive: true });

  const assets = (plan.assets || []).filter(
    asset => asset.type === "image" && asset.prompt
  );

  for (const asset of assets) {
    const name = safeName(asset.id || asset.sceneId || "scene");

    const existingExtensions = [".jpg", ".png", ".webp"];
    const existingFile = existingExtensions
      .map(ext => path.join(outputDir, name + ext))
      .find(file => fs.existsSync(file));

    if (existingFile && !asset.regenerate) {
      console.log("موجودة مسبقاً:", existingFile);
      continue;
    }

    console.log("جاري توليد:", name);

    const data = await generate(asset);
    const item = data.data?.[0];
    const imageBuffer = await getImageBuffer(item);
    const extension = detectExtension(imageBuffer);
    const outputPath = path.join(outputDir, name + extension);

    fs.writeFileSync(outputPath, imageBuffer);

    console.log("تم الحفظ:", outputPath);
  }

  console.log("انتهت عملية الإنتاج.");
}

main().catch(error => {
  console.error("خطأ:", error.message);
  process.exitCode = 1;
});
