import { test as base, chromium, firefox, webkit, Browser, BrowserContext, Page } from "@playwright/test";

type AssignmentFixtures = {
  assignmentPage: Page;
};

export const test = base.extend<AssignmentFixtures>({
  assignmentPage: async ({}, use, testInfo) => {
    let browser: Browser;
    let context: BrowserContext;

    if (process.env.CLOUD_TEST === "true") {
      const browserName = process.env.MATRIX_BROWSER ?? "Chrome";
      const platform = process.env.MATRIX_OS === "linux" ? "Linux" : "Windows 10";
      const capabilities = {
        browserName,
        browserVersion: "latest",
        "LT:Options": {
          platform,
          build: process.env.BUILD_NAME ?? "Playwright 102 Assignment",
          name: `${testInfo.title} - ${platform} - ${browserName}`,
          user: process.env.LT_USERNAME,
          accessKey: process.env.LT_ACCESS_KEY,
          network: true,
          video: true,
          console: true,
          screenshots: true,
        },
      };

      const wsEndpoint = `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`;
      const engine = browserName === "Firefox" ? firefox : browserName === "WebKit" ? webkit : chromium;
      browser = await engine.connect({ wsEndpoint });
      context = await browser.newContext({
        recordVideo: { dir: "artifacts/videos" },
      });
    } else {
      browser = await chromium.launch({ headless: true });
      context = await browser.newContext({
        recordVideo: { dir: "artifacts/videos" },
      });
    }

    const page = await context.newPage();
    await use(page);
    if (process.env.CLOUD_TEST === "true") {
      const status = testInfo.status === "passed" ? "passed" : "failed";
      const remark = testInfo.status === "passed"
        ? "Test completed successfully"
        : testInfo.error?.message ?? "Test failed";
      const payload = `lambdatest_action: ${JSON.stringify({ action: "setTestStatus", arguments: { status, remark } })}`;
      await page.evaluate(
        (hookPayload: string) => {
          void hookPayload;
        },
        payload,
      ).catch(() => undefined);
    }
    await context.close();
    await browser.close();
  },
});

export { expect } from "@playwright/test";
