import { expect, test } from "@playwright/test";

test("usuário logado vê as notícias favoritadas na página de favoritos", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /simular login/i }).click();
  await page
    .getByRole("button", { name: /favoritar/i })
    .first()
    .click();

  await page.getByRole("link", { name: /^favoritos/i }).click();

  await expect(page).toHaveURL("/admin");
  await expect(
    page.getByRole("heading", { name: /suas notícias favoritas/i })
  ).toBeVisible();
  await expect(page.getByTestId("news-card")).toHaveCount(1);
});

test("favoritos persistem após recarregar a página", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /simular login/i }).click();
  await page
    .getByRole("button", { name: /favoritar/i })
    .first()
    .click();

  await page.goto("/admin");

  await expect(page.getByTestId("news-card")).toHaveCount(1);
});

test("usuário deslogado é redirecionado para a home ao acessar /admin", async ({
  page,
}) => {
  await page.goto("/admin");
  await expect(page).toHaveURL("/");
});
