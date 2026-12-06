const fs = require("node:fs");
const paths = ["artifacts", "test-results", "playwright-report"];

for (const path of paths) {
  if (fs.existsSync(path)) {
    console.log(`Artifact directory: ${path}`);
  }
}
