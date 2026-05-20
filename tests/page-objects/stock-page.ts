import type { Locator, Page } from "@playwright/test";

export class StockPage {
	readonly page: Page;

	constructor(page: Page) {
		this.page = page;
	}

	async goto() {
		await this.page.goto("index.html");
	}

	/* ========= Left column ========= */
	async selectTicker(ticker: string): Promise<void> {
		await this.page
			.getByTestId("stock-list")
			.getByRole("listitem")
			.getByText(ticker)
			.click();
	}

	/* ========= Right column ========= */

	// Form for placing buy/sell orders
	async retrieveCurrentMarketPrice(): Promise<number> {
		const text = await this.page.getByTestId("stock-price").textContent();
		return Number(text);
	}

	limitPriceInput(): Locator {
		return this.page.getByLabel("Limit Price");
	}

	quantityInput(): Locator {
		return this.page.getByLabel("Quantity");
	}

	valueInput(): Locator {
		return this.page.getByLabel("Value");
	}

	buyButton(): Locator {
		return this.page.getByRole("button", { name: "Buy", exact: true });
	}

	sellButton(): Locator {
		return this.page.getByRole("button", { name: "Sell", exact: true });
	}

	// form error messages
	priceError(): Locator {
		return this.page.getByTestId("price-error");
	}

	qtyError(): Locator {
		return this.page.getByTestId("qty-error");
	}

	actionError(): Locator {
		return this.page.getByTestId("action-error");
	}

	/* ========= Portfolio ========= */

	cashBalance(): Locator {
		return this.page.getByTestId("cash");
	}

	portfolio(): Locator {
		return this.page.getByTestId("portfolio-table");
	}
}
