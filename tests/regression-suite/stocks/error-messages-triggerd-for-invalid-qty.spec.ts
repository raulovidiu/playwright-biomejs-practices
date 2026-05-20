import { expect, test } from "@playwright/test";

test.describe("Form FE Validation", { tag: ["@regression-suite"] }, () => {
	test("Error Messages Enforced when Invalid Quantity is Provided", async ({
		page,
	}) => {
		await test.step("Access Stocks", async () => {
			await page.goto("index.html");
		});

		await test.step("Select Microsoft Stock Tick", async () => {
			await page
				.getByTestId("stock-list")
				.getByRole("listitem")
				.filter({ hasText: "MSFT" })
				.click();
		});

		await test.step("Provide Invalid Quantity to Ensure Error Message is Triggered", async () => {
			await page.getByLabel("Quantity").fill("5.1");
			await page.getByRole("button", { name: "Buy", exact: true }).click();
			await expect(page.getByTestId("qty-error")).toBeVisible();
		});
	});
});
