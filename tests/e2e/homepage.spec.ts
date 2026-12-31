import { test, expect } from "@playwright/test";

test("page d'accueil affiche le message de départ et les CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/SYNERGIE SARL/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tout ce dont vous avez besoin");
  await expect(page.getByRole("link", { name: /Découvrir nos produits/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Voir les promotions" }).first()).toBeVisible();
});

test("la recherche mène aux résultats", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("combobox").filter({ visible: true });
  await search.fill("huile");
  await search.press("Enter");
  await expect(page).toHaveURL(/q=huile/);
  await expect(page.getByRole("heading", { name: "Huile végétale 2 L" })).toBeVisible();
});

test("parcours d'achat : panier puis demande de commande", async ({ page }) => {
  await page.goto("/supermarche/prod-1");
  await page.getByRole("button", { name: "Ajouter au panier : Riz parfumé 5 kg" }).click();
  await page.goto("/commande");
  await page.getByRole("button", { name: "Continuer" }).click();
  await expect(page.getByText("Indiquez votre nom.")).toBeVisible();
  await page.getByLabel("Nom complet").fill("Client Test");
  await page.getByLabel("Téléphone (+237)").fill("670000000");
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("button", { name: "Continuer" }).click();
  await page.getByRole("button", { name: "Valider ma demande" }).click();
  await expect(page).toHaveURL(/confirmation\?ref=SY-/);
});

test("aucun lien WhatsApp vide", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("a[href='https://wa.me/']")).toHaveCount(0);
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
