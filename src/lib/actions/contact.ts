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
 * Sans Supabase configuré, aucun envoi : l'utilisateur en est informé. À connecter à Supabase / email en production.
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

  // TODO : enregistrer dans Supabase (table contact_messages) et/ou envoyer un email.
  // Tant que ce n'est pas fait, ne pas annoncer un envoi qui n'a pas lieu.
  return {
    status: "error",
    message:
      "Votre message n’a pas été envoyé : la messagerie en ligne n’est pas encore activée. Contactez le magasin par téléphone, WhatsApp ou sur place.",
  };
}
