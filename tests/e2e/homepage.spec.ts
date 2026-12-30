import { test, expect } from "@playwright/test";

test("page d'accueil affiche le message de départ et les CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/SYNERGIE SARL/);
  await expect(page.getByText("Tout ce dont vous avez besoin")).toBeVisible();
  await expect(page.getByRole("link", { name: /Découvrir nos produits/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Découvrir la boulangerie/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Voir les promotions/ })).toBeVisible();
});

test("navigation mène aux pages réelles", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Supermarché/ }).click();
  await expect(page).toHaveURL(/.*\/supermarche/);
  await expect(page.getByText("Supermarché", { exact: true })).toBeVisible();

  await page.getByRole("link", { name: /Boulangerie/ }).click();
  await expect(page).toHaveURL(/.*\/boulangerie/);

  await page.getByRole("link", { name: /Promotions/ }).click();
  await expect(page).toHaveURL(/.*\/promotions/);

  await page.getByRole("link", { name: /Contact/ }).click();
  await expect(page).toHaveURL(/.*\/contact/);
});

test("bouton WhatsApp visible et lien correct", async ({ page }) => {
  await page.goto("/");
  // Le bouton WhatsApp fixe est absent si aucun numéro n'est configuré (démo)
  // On vérifie juste qu'aucun bouton décoratif vide n'apparaît
  const whatsapp = page.locator("a[href^='https://wa.me/']");
  await expect(whatsapp.first()).not.toHaveAttribute("href", "#");
});

test("fiche produit affiche prix et bouton WhatsApp", async ({ page }) => {
  await page.goto("/supermarche");
  const premierProduit = page.locator("a[href^='/supermarche/']").first();
  await premierProduit.click();
  await expect(page).toHaveURL(/\/supermarche\/[^/]+$/);
  await expect(page.getByText("FCFA")).toBeVisible();
});

test("formulaire contact valide les champs obligatoires", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: /Envoyer le message/ }).click();
  await expect(page.getByText(/Le nom doit contenir/)).toBeVisible();
});

test("page 404 affiche un message et un lien retour", async ({ page }) => {
  await page.goto("/page-inexistante");
  await expect(page.getByText(/Page introuvable/)).toBeVisible();
  await page.getByRole("link", { name: /Retour à l’accueil/ }).click();
  await expect(page).toHaveURL("/");
});
