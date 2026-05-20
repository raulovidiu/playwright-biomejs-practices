import { expect } from "@playwright/test";
import { test } from "../../fixtures/page-object-fixture.js";

test.describe("AAPL Stock Trading", { tag: ["@regression-suite"] }, () => {
	let marketPrice: number;

	test("Place a Market Buy Order for One Share", async ({ stockPage }) => {
		await test.step("Navigate to Trade Page", async () => {
			await stockPage.goto();
		});

		await test.step("Select AAPL Ticker", async () => {
			await stockPage.selectTicker("AAPL");
		});

		await test.step("Capture Market Price for Order", async () => {
			marketPrice = await stockPage.retrieveCurrentMarketPrice();
		});

		await test.step("Set Limit Price to Current Market Price", async () => {
			await stockPage.limitPriceInput().fill(marketPrice.toString());
		});

		await test.step("Submit Buy Order for One Share", async () => {
			await stockPage.quantityInput().fill("1");
			await stockPage.buyButton().click();
		});

		await test.step("Verify Portfolio Updates After Purchase", async () => {
			await expect(stockPage.portfolio()).toBeVisible();
		});
	});
});
