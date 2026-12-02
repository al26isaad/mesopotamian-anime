const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const source = process.argv[2];

if (!source) {
  console.error("الاستخدام: npm run select:episode -- production/episode.json");
  process.exit(1);
}

const sourcePath = path.resolve(source);
const targetPath = path.resolve("production/current-episode.json");
const validatorPath = path.resolve("scripts/validate-episode.js");

if (!fs.existsSync(sourcePath)) {
  console.error("ملف الحلقة غير موجود:", source);
  process.exit(1);
}

if (sourcePath === targetPath) {
  console.log("هذه الحلقة معتمدة مسبقاً.");
  process.exit(0);
}

console.log("جاري فحص الحلقة قبل اعتمادها...");

const validation = spawnSync(
  process.execPath,
  [validatorPath, sourcePath],
  { stdio: "inherit" }
);

if (validation.status !== 0) {
  console.error("لم يتم اعتماد الحلقة بسبب فشل التحقق.");
  process.exit(1);
}

fs.copyFileSync(sourcePath, targetPath);

console.log("تم اعتماد الحلقة الحالية بنجاح.");
console.log("الملف:", targetPath);
