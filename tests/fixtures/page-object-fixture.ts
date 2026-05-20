import { test as base } from "@playwright/test";
import { StockPage } from "../page-objects/stock-page.js";

export type PageFixtures = {
	stockPage: StockPage;
};

export const test = base.extend<PageFixtures>({
	stockPage: async ({ page }, use) => {
		const stockPage = new StockPage(page);
		await use(stockPage);
	},
});
