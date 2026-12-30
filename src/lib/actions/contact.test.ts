import { describe, it, expect } from "vitest";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  email: z.string().email("Adresse email invalide.").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  message: z.string().min(5, "Le message doit contenir au moins 5 caractères."),
  _hp: z.string().optional().or(z.literal("")),
});

describe("validation du formulaire contact", () => {
  it("accepte un formulaire valide", () => {
    const result = contactSchema.safeParse({
      name: "Jean Kamdem",
      email: "jean@example.cm",
      phone: "+237 6xx xxx xxx",
      message: "Bonjour, je souhaite des informations.",
      _hp: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejette un nom trop court", () => {
    const result = contactSchema.safeParse({
      name: "J",
      message: "Bonjour.",
    });
    expect(result.success).toBe(false);
  });

  it("rejette un message trop court", () => {
    const result = contactSchema.safeParse({
      name: "Jean",
      message: "Hi",
    });
    expect(result.success).toBe(false);
  });

  it("rejette un email invalide", () => {
    const result = contactSchema.safeParse({
      name: "Jean",
      email: "pas-un-email",
      message: "Bonjour, je souhaite des informations.",
    });
    expect(result.success).toBe(false);
  });

  it("traite le honeypot vide comme valide", () => {
    const result = contactSchema.safeParse({
      name: "Jean",
      message: "Bonjour, je souhaite des informations.",
      _hp: "",
    });
    expect(result.success).toBe(true);
  });
});
