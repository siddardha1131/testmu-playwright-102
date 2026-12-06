import { test, expect } from "./fixtures";

test.describe("Playwright 102 Assignment", () => {
  test("Scenario 1: Simple Form Demo", async ({ assignmentPage: page }, testInfo) => {
    await page.goto("/selenium-playground/", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Simple Form Demo" }).click();
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveURL(/simple-form-demo/);

    const message = "Welcome to TestMu AI";
    await page.locator('input#user-message').fill(message);
    await page.locator("#showInput").evaluate((button: HTMLButtonElement) => button.click());

    await expect(page.locator("#message")).toHaveText(message);
    await testInfo.attach("simple-form-result", {
      body: Buffer.from(await page.screenshot()),
      contentType: "image/png",
    });
  });

  test("Scenario 2: Drag and Drop Slider to 95", async ({ assignmentPage: page }, testInfo) => {
    await page.goto("/selenium-playground/");
    await page.getByRole("link", { name: "Drag & Drop Sliders" }).click();
    await expect(page).toHaveURL(/drag-drop-range-sliders-demo/);
    await page.waitForLoadState("networkidle");

    const slider = page.locator('input[type="range"].sp__range').nth(2);
    await slider.focus();
    await slider.press("End");
    for (let step = 0; step < 5; step += 1) {
      await slider.press("ArrowLeft");
    }

    await expect(slider).toHaveValue("95");
    await expect(page.locator("#rangeSuccess")).toHaveText("95");
    await testInfo.attach("slider-result", {
      body: Buffer.from(await page.screenshot()),
      contentType: "image/png",
    });
  });

  test("Scenario 3: Input Form Submit validation and success", async ({ assignmentPage: page }, testInfo) => {
    await page.goto("/selenium-playground/");
    await page.getByRole("link", { name: "Input Form Submit" }).click();
    await expect(page).toHaveURL(/input-form-demo/);

    await page.locator("#seleniumform button[type=\"submit\"]").click();
    await expect(page.locator("#name")).toBeFocused();
    const validationMessage = await page.locator("#name").evaluate(
      (element: HTMLInputElement) => element.validationMessage,
    );
    expect(validationMessage).toMatch(/Please fill (in|out) (this|the) field\./);

    await page.locator("#name").fill("John Doe");
    await page.locator("#inputEmail4").fill("john.doe@example.com");
    await page.locator("#inputPassword4").fill("SecurePassword123!");
    await page.locator("#company").fill("TestMu AI");
    await page.locator("#websitename").fill("https://www.testmuai.com");
    await page.locator('select[name="country"]').selectOption({ label: "United States" });
    await page.locator("#inputCity").fill("New York");
    await page.locator("#inputAddress1").fill("123 Main Street");
    await page.locator("#inputAddress2").fill("Suite 100");
    await page.locator("#inputState").fill("New York");
    await page.locator("#inputZip").fill("10001");
    await page.locator("#seleniumform button[type=\"submit\"]").click();

    await expect(
      page.getByText("Thanks for contacting us, we will get back to you shortly."),
    ).toBeVisible();
    await testInfo.attach("input-form-success", {
      body: Buffer.from(await page.screenshot()),
      contentType: "image/png",
    });
  });
});
