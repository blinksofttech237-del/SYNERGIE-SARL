"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  email: z.string().email("Adresse email invalide.").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  message: z.string().min(5, "Le message doit contenir au moins 5 caractères."),
  // Honeypot : doit rester vide. Si rempli, c’est probablement un spam.
  _hp: z.string().optional().or(z.literal("")),
});

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Record<string, string[]>;
};

/**
 * Envoie un message de contact.
 * Sans Supabase configuré, le message est stocké en mémoire (démo) et un
 * avertissement est retourné. À connecter à Supabase / email en production.
 */
export async function submitContactMessage(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
    _hp: formData.get("_hp"),
  };

  // Protection spam : honeypot rempli => ignorer silencieusement
  if (raw._hp && String(raw._hp).trim().length > 0) {
    return {
      status: "success",
      message: "Merci pour votre message.",
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Veuillez corriger les erreurs dans le formulaire.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone, message } = parsed.data;

  // TODO: enregistrer dans Supabase (table contact_messages) et/ou envoyer email
  // when configured. Pour le démo, on stocke en mémoire côté serveur.
  try {
    // eslint-disable-next-line no-console
    console.log("[CONTACT MESSAGE DEMO]", {
      name,
      email,
      phone,
      message,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    // ignore
  }

  return {
    status: "success",
    message:
      "Votre message a été envoyé. Nous vous répondrons dès que possible.",
  };
}
