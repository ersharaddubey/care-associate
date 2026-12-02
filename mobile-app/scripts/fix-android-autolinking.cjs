const fs = require("node:fs");
const path = require("node:path");

const settingsPath = path.resolve(__dirname, "..", "android", "settings.gradle");
if (!fs.existsSync(settingsPath)) {
  console.error("Android project not found. Run: npx expo prebuild --platform android --no-install");
  process.exit(1);
}

const marker = "expoAutolinking.useExpoModules()";
const assignment = "expoAutolinking.projectRoot = new File(rootDir, '..').canonicalFile";
let settings = fs.readFileSync(settingsPath, "utf8");

if (settings.includes(assignment)) {
  console.log("Expo Android autolinking projectRoot is already configured.");
  process.exit(0);
}

if (!settings.includes(marker)) {
  console.error("Could not find expoAutolinking.useExpoModules() in android/settings.gradle; no file changes made.");
  process.exit(1);
}

if (settings.includes("expoAutolinking.projectRoot")) {
  console.error("A different expoAutolinking.projectRoot setting already exists; refusing to overwrite it.");
  process.exit(1);
}

settings = settings.replace(marker, `${assignment}\n${marker}`);
fs.writeFileSync(settingsPath, settings);
console.log("Configured Expo autolinking to use the mobile-app project root.");
