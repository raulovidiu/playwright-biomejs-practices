import { expect } from "@playwright/test";
import { test } from "../fixtures/page-object-fixture.js";

test.describe("Buy Microsoft Shares", { tag: ["@critical-path"] }, () => {
	let marketPrice: number;

	test("Buy One Share - Cash Balance Gets Updated Correctly", async ({
		stockPage,
	}) => {
		await test.step("Navigate to Trade Page", async () => {
			await stockPage.goto();
		});

		await test.step("Select MSFT Ticker", async () => {
			await stockPage.selectTicker("MSFT");
		});

		await test.step("Capture Market Price for Order", async () => {
			marketPrice = await stockPage.retrieveCurrentMarketPrice();
		});

		await test.step("Set Limit Price to Current Market Price", async () => {
			await stockPage.limitPriceInput().fill(marketPrice.toString());
		});

		await test.step("Submit Buy Order for Two Shares", async () => {
			await stockPage.quantityInput().fill("2");
			await stockPage.buyButton().click();
		});

		await test.step("Verify Cash Balance Updated Correctly After Purchase", async () => {
			const cashBalance = Number(await stockPage.cashBalance().textContent());
			expect(cashBalance).toBeCloseTo(10_000 - 2 * marketPrice, 2);
		});
	});
});
