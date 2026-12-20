import { test, expect, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    return doc.scrollWidth - doc.clientWidth;
  });
  expect(overflow, "No debe haber scroll horizontal inesperado").toBeLessThanOrEqual(1);
}

test.describe("Flujos críticos de Rial Electrónica", () => {
  test("Home carga sin errores de runtime ni scroll horizontal", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/");
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();

    await expectNoHorizontalOverflow(page);
    expect(pageErrors).toEqual([]);
  });

  test("Catálogo: búsqueda fuzzy con Fuse.js tolera errores y maneja estado vacío", async ({
    page,
  }) => {
    await page.goto("/catalogo");

    const searchInput = page.getByLabel("Buscar por marca o modelo");
    await expect(searchInput).toBeVisible();

    // Error de tipeo ("ifon 17") debe encontrar iPhone 17
    await searchInput.fill("ifon 17");
    await expect(page.getByRole("link", { name: /Apple iPhone 17/i }).first()).toBeVisible();

    // Sinónimo en español ("plei 5") debe encontrar PlayStation 5
    await searchInput.fill("plei 5");
    await expect(page.getByRole("link", { name: /PlayStation 5/i }).first()).toBeVisible();

    // Búsqueda sin resultados muestra estado vacío y botón para restaurar
    await searchInput.fill("zxyqwv999");
    await expect(
      page.getByRole("heading", { name: /No encontramos esa combinación/i })
    ).toBeVisible();

    await page.getByRole("button", { name: /Ver todos los productos/i }).click();
    await expect(searchInput).toHaveValue("");
    await expect(page.locator("article").first()).toBeVisible();

    await expectNoHorizontalOverflow(page);
  });

  test("Catálogo: filtro por categoría actualiza URL y resultados", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/catalogo");

    if (isMobile) {
      await page.getByRole("button", { name: "Abrir filtros de productos" }).click();
    }

    await page.getByRole("button", { name: /Consolas/i }).first().click();

    await expect(page).toHaveURL(/categoria=consolas/);
    await expect(page.getByRole("heading", { level: 1, name: /Consolas/i })).toBeVisible();
    await expect(page.locator("article").first()).toBeVisible();
  });

  test("Conversión: sumar producto a lista y generar link de WhatsApp codificado", async ({
    page,
  }) => {
    await page.goto("/catalogo?q=iphone%2017%20pro");

    const addButton = page
      .getByRole("button", { name: /Añadir Apple iPhone 17 Pro.* a la lista de cotización/i })
      .first();
    await expect(addButton).toBeVisible();
    await addButton.click();

    // Abrir el drawer del carrito desde el header
    const cartButton = page.getByRole("button", {
      name: /Ver carrito de cotizaciones/i,
    });
    await cartButton.click();

    const waLink = page.getByRole("link", {
      name: /Abrir WhatsApp para enviar la consulta/i,
    });
    await expect(waLink).toBeVisible();

    const href = await waLink.getAttribute("href");
    expect(href).toBeTruthy();
    expect(href).toMatch(/^https:\/\/wa\.me\/5491131568131\?text=/);

    const decodedMessage = decodeURIComponent(href!.split("?text=")[1] || "");
    expect(decodedMessage).toContain("Apple iPhone 17 Pro");
    expect(decodedMessage).toContain("US$");
  });

  test("Ficha de producto carga completa con precio, WhatsApp y sin overflow", async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await page.goto("/producto/apple-iphone-17-pro-max-3");

    await expect(
      page.getByRole("heading", { level: 1, name: /Apple iPhone 17 Pro Max/i })
    ).toBeVisible();
    await expect(page.getByText(/US\$\s*1\.690/).first()).toBeVisible();

    const waLink = page.getByRole("link", { name: /WhatsApp/i }).first();
    const href = await waLink.getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/5491131568131\?text=/);

    await expectNoHorizontalOverflow(page);
    expect(pageErrors).toEqual([]);
  });
});
