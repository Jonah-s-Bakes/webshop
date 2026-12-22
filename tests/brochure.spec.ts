import { expect, test } from "@playwright/test";

test.describe("Jonah's Bakes site", () => {
  test("home and cake catalog introduce Jonah's baking", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Home-baked cakes and Filipino favourites" }),
    ).toBeVisible();
    await expect(page.getByText(/I’m Jonah\. I bake cakes, breads, and pastries from home/)).toBeVisible();
    await expect(page.getByRole("heading", { name: "Ultimate Ube" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Yema Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pistachio Sansrival" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mocha Cake" })).toBeVisible();
    const heroVideo = page.locator("video.hero-video");
    await expect(heroVideo).toHaveAttribute("muted", "");
    await expect(heroVideo).toHaveAttribute("loop", "");
    await expect(heroVideo).toHaveAttribute("preload", "none");
    await expect(heroVideo.locator("source")).toHaveAttribute(
      "src",
      "/videos/hero-banner.mp4",
    );

    await page.goto("/cakes");
    await expect(page.getByRole("heading", { name: "Cakes" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Red Velvet Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Creme Brulee Cake" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Chocolate Bavarian" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Mango Torte" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Triple Chocolate Mousse" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Chocolate Tub Cake" })).toBeVisible();
  });

  test("bread and pastry catalog includes Filipino favourites", async ({ page }) => {
    await page.goto("/bread-pastries");
    await expect(page.getByRole("heading", { name: "Bread & Pastries" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Pandesal" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Spanish Bread" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Puto" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sylvannas" })).toBeVisible();
  });

  test("About page tells Jonah's story in her voice", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("I’m Jonah");
    await expect(page.getByText(/I’ve always loved making cakes, breads, and pastries/)).toBeVisible();
    await expect(page.getByText(/Spanish bread, ube creations, puto, and sylvannas/)).toBeVisible();
  });

  test("product details explain the bake and offer enquiry links", async ({ page }) => {
    await page.goto("/cakes/pistachio-sansrival");

    await expect(
      page.getByRole("heading", { level: 1, name: "Pistachio Sansrival" }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "A pistachio take on the Filipino sans rival, with crisp meringue layers, smooth buttercream, pistachio crumbs, and piped cream. Nutty, creamy, and delicately crisp, it balances rich filling with a light crunch.",
      ),
    ).toBeVisible();
    await expect(
      page.getByText(
        "Contains pistachios. Please ask Jonah for full ingredient and allergen details before ordering.",
      ),
    ).toBeVisible();
    await expect(page.getByTestId("order-email")).toBeVisible();
    await expect(page.getByTestId("order-sms")).toBeVisible();
    await expect(page.getByText(/temporary placeholders/)).toBeVisible();

    const emailHref = await page.getByTestId("order-email").getAttribute("href");
    const emailParams = new URLSearchParams(emailHref?.split("?")[1] ?? "");
    expect(emailParams.get("subject")).toBe("Order enquiry: Pistachio Sansrival");
    expect(emailParams.get("body")).toContain("Item: Pistachio Sansrival");
  });

  test("order enquiry links use clearly marked temporary contacts", async ({ page }) => {
    await page.goto("/order");

    const email = page.getByTestId("contact-email");
    const sms = page.getByTestId("contact-sms");
    await expect(email).toHaveText("orders@jonahsbakes.example");
    await expect(sms).toHaveText("+1 (555) 555-0100");
    await expect(page.getByText(/placeholders for now/)).toBeVisible();

    const emailHref = await email.getAttribute("href");
    const smsHref = await sms.getAttribute("href");
    expect(emailHref).toContain("mailto:orders@jonahsbakes.example");
    const emailParams = new URLSearchParams(emailHref?.split("?")[1] ?? "");
    expect(emailParams.get("subject")).toBe("Order enquiry — Jonah’s Bakes");
    expect(smsHref).toContain("sms:+15555550100");

    const checkout = await page.goto("/checkout");
    expect(checkout?.status()).toBe(404);
  });
});
