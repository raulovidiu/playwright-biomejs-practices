import { expect, test } from "@playwright/test";

test.describe("Buy Microsoft Shares", { tag: ["@critical-path"] }, () => {
	test("Buy 1 stock - cash balance gets updated correctly", async ({
		page,
	}) => {
		await page.goto("index.html");

		// select ticker
		await page
			.getByTestId("stock-list")
			.getByRole("listitem")
			.filter({ hasText: "MSFT" })
			.click();

		// get latest price
		const marketPrice = Number(
			await page.getByTestId("stock-price").textContent(),
		);

		// fill price and qty
		await page.getByLabel("Limit Price").fill(marketPrice.toString());
		await page.getByLabel("Quantity").fill("2");

		// click buy
		await page.getByRole("button", { name: "Buy", exact: true }).click();

		// get cash balance, check it
		const cashBalance = Number(await page.getByTestId("cash").textContent());
		expect(cashBalance).toBeCloseTo(10_000 - 2 * marketPrice, 2);
	});
});
