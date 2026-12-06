const fs = require("node:fs");

for (const path of ["artifacts", "test-results", "playwright-report"]) {
  fs.mkdirSync(path, { recursive: true });
  console.log(`Prepared artifact directory: ${path}`);
}
