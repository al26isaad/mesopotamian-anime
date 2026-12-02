const fs = require("fs");
const path = require("path");
const Ajv2020 = require("ajv/dist/2020").default;

const schemaPath = path.join(__dirname, "../schemas/episode.schema.json");
const episodePath = process.argv[2];

if (!episodePath) {
  console.error("الاستخدام: node scripts/validate-episode.js production/episode.json");
  process.exit(1);
}

if (!fs.existsSync(episodePath)) {
  console.error("ملف الحلقة غير موجود:", episodePath);
  process.exit(1);
}

const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
const episode = JSON.parse(fs.readFileSync(episodePath, "utf8"));

const ajv = new Ajv2020({ allErrors: true, strict: false });
const validate = ajv.compile(schema);

if (validate(episode)) {
  console.log("EPISODE VALID");
  console.log("الحلقة:", episode.title);
  console.log("عدد المشاهد:", episode.scenes.length);
} else {
  console.error("EPISODE INVALID");
  for (const error of validate.errors || []) {
    console.error(`${error.instancePath || "/"}: ${error.message}`);
  }
  process.exit(1);
}
