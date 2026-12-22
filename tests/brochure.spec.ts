import { expect, test } from "@playwright/test";

test.describe("Jonah's Bakes brochure site", () => {
  test("home and menu render sample cakes", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("status")).toContainText("Sample preview");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Soft layers for the days worth celebrating",
    );
    await expect(page.getByRole("heading", { name: "Ultimate Ube" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Yema Cake" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Pistachio Sansrival" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mocha Cake" })).toBeVisible();

    await page.goto("/cakes");
    await expect(page.getByRole("heading", { name: "Cakes" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Red Velvet Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Creme Brulee Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Chocolate Bavarian" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mango Torte" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Triple Chocolate Mousse" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Chocolate Tub Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ultimate Ube" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pistachio Sansrival" })).toBeVisible();
    await expect(page.getByText(/1\s*000\s*kr/)).toBeVisible();
    await expect(page.getByText("830 kr")).toBeVisible();

  });

  test("Pistachio Sansrival detail page shows its product information", async ({
    page,
  }) => {
    await page.goto("/cakes/pistachio-sansrival");

    await expect(
      page.getByRole("heading", { level: 1, name: "Pistachio Sansrival" }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", {
        name: "Pistachio sans rival cake finished with piped buttercream and pistachio crumbs",
      }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Inspired by the Filipino sans rival, this cake layers crisp pistachio meringue with smooth buttercream and finishes with pistachio crumbs and piped cream. Nutty, creamy, and delicately crisp.",
      ),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Contains pistachios (tree nuts), eggs, and dairy. Sample allergen note only.",
      ),
    ).toBeVisible();
    await expect(page.getByTestId("order-email")).toBeVisible();
    await expect(page.getByTestId("order-sms")).toBeVisible();
  });

  test("cake page builds email and SMS links from the order details", async ({ page }) => {
    await page.goto("/cakes/mocha-cake");
    await expect(
      page.getByRole("heading", { level: 1, name: "Mocha Cake" }),
    ).toBeVisible();

    await expect(page.getByLabel("Size")).toBeDisabled();
    await page.getByLabel("Requested date").fill("2027-06-12");
    await expect(page.getByLabel("Pickup note (optional)")).toHaveCount(0);

    const email = page.getByTestId("order-email");
    const sms = page.getByTestId("order-sms");

    await expect
      .poll(async () => {
        const mailto = await email.getAttribute("href");
        return new URLSearchParams(mailto?.split("?")[1] ?? "").get("body");
      })
      .toContain("Requested date: 2027-06-12");

    await expect(email).toBeVisible();
    await expect(sms).toBeVisible();

    const mailto = await email.getAttribute("href");
    const smsHref = await sms.getAttribute("href");

    expect(mailto).toContain("mailto:orders@jonahsbakes.example");
    const mailtoParams = new URLSearchParams(mailto?.split("?")[1] ?? "");
    expect(mailtoParams.get("subject")).toBe("Order request: Mocha Cake");
    expect(mailtoParams.get("body")).toContain('Size: 8" round');
    expect(mailtoParams.get("body")).toContain("Requested date: 2027-06-12");
    expect(smsHref).toContain("sms:+15555550100");
    expect(decodeURIComponent(smsHref ?? "")).toContain("Product: Mocha Cake");
    expect(decodeURIComponent(smsHref ?? "")).toContain("Requested date: 2027-06-12");
  });

  test("order page shows placeholder contacts and checkout is absent", async ({ page }) => {
    await page.goto("/order");
    await expect(page.getByTestId("contact-email")).toHaveText("orders@jonahsbakes.example");
    await expect(page.getByTestId("contact-sms")).toContainText("555");

    const checkout = await page.goto("/checkout");
    expect(checkout?.status()).toBe(404);
  });
});
