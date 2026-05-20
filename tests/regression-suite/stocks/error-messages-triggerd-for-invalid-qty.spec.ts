import { expect } from "@playwright/test";
import { test } from "../../fixtures/page-object-fixture.js";

test.describe("Form FE Validation", { tag: ["@regression-suite"] }, () => {
	test("Error Messages Enforced when Invalid Quantity is Provided", async ({
		stockPage,
	}) => {
		await test.step("Navigate to Trade Page", async () => {
			await stockPage.goto();
		});

		await test.step("Select MSFT Ticker", async () => {
			await stockPage.selectTicker("MSFT");
		});

		await test.step("Provide Invalid Quantity to Ensure Error Message is Triggered", async () => {
			await stockPage.quantityInput().fill("5.1");
			await stockPage.buyButton().click();
			await expect(stockPage.qtyError()).toBeVisible();
		});
	});
});
