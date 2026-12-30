"use client";

import { useState } from "react";
import { submitContactMessage } from "@/lib/actions/contact";
import type { ContactFormState } from "@/lib/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, MapPin, Clock, Mail, Send } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon as SynergieWhatsApp } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Contact — SYNERGIE SARL",
};

export default function ContactClient() {
  const [state, setState] = useState<ContactFormState>({
    status: "idle",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    const result = await submitContactMessage(state as ContactFormState, formData);
    setState(result);
    setIsSubmitting(false);
    if (result.status === "success") {
      (document.getElementById("contact-form") as HTMLFormElement)?.reset();
    }
  }

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-zinc-50 py-8 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Contactez-nous
          </h1>
          <p className="text-zinc-600 text-sm mt-1">
            Une question ? Une disponibilité à confirmer ? Contactez SYNERGIE
            à Dschang.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 space-y-6">
              <ContactInfoCard
                icon={MapPin}
                title="Adresse"
                value="Dschang, Ouest, Cameroun"
              />
              <ContactInfoCard
                icon={Phone}
                title="Téléphone"
                value={<span>À configurer dans l’administration</span>}
              />
              <ContactInfoCard
                icon={SynergieWhatsApp}
                title="WhatsApp"
                value={
                  <a href="#" className="text-orange hover:underline">
                    À configurer dans l’administration
                  </a>
                }
              />
              <ContactInfoCard
                icon={Clock}
                title="Horaires"
                value="Lun–Sam : 8h – 20h · Dim : sur rendez-vous"
              />
              <div className="pt-4">
                <p className="text-xs text-zinc-500 mb-3">
                  Les coordonnées sont configurables depuis l’administration.
                </p>
                <Button variant="outline" asChild>
                  <Link href="/a-propos">En savoir plus sur SYNERGIE</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-xl border border-zinc-200 overflow-hidden aspect-[16/9] bg-zinc-100">
                <iframe
                  title="Carte de localisation — Dschang"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=10.03%2C5.43%2C10.10%2C5.48&layer=mapnik"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <form
                id="contact-form"
                action={handleSubmit}
                className="rounded-xl border border-zinc-200 bg-white p-6 lg:p-8 shadow-sm space-y-5"
              >
                <h2 className="font-titres text-xl font-bold text-anthracite">
                  Envoyez-nous un message
                </h2>
                {state.status === "error" && (
                  <div className="rounded-md bg-red-50 p-3 text-xs text-red-700">
                    {state.message}
                  </div>
                )}
                {state.status === "success" && (
                  <div className="rounded-md bg-green-50 p-3 text-xs text-green-700">
                    {state.message}
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-4">
                  <FormField
                    label="Nom complet *"
                    id="name"
                    type="text"
                    placeholder="Ex: Jean Kamdem"
                    errors={state.errors?.name}
                    required
                  />
                  <FormField
                    label="Email"
                    id="email"
                    type="email"
                    placeholder="exemple@email.cm"
                    errors={state.errors?.email}
                  />
                </div>
                <FormField
                  label="Téléphone"
                  id="phone"
                  type="tel"
                  placeholder="+237 6xx xxx xxx"
                  errors={state.errors?.phone}
                />
                <FormField
                  label="Message *"
                  id="message"
                  as="textarea"
                  rows={4}
                  placeholder="Décrivez votre demande…"
                  errors={state.errors?.message}
                  required
                />
                <div className="absolute -top-10 left-10 w-px h-px overflow-hidden opacity-0" aria-hidden="true">
                  <label htmlFor="hp">Ne remplissez pas ce champ</label>
                  <input
                    id="hp"
                    name="_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      Envoi en cours...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" /> Envoyer le message
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoCard({
  icon: Icon,
  title,
  value,
}: {
  icon: React.ElementType;
  title: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl border border-zinc-200 bg-white">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <h3 className="font-bold text-sm text-anthracite">{title}</h3>
        <p className="text-sm text-zinc-600">{value}</p>
      </div>
    </div>
  );
}

function FormField({
  label,
  id,
  type = "text",
  placeholder,
  errors,
  required,
  as,
  rows,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
  errors?: string[];
  required?: boolean;
  as?: "textarea";
  rows?: number;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500" aria-hidden="true"> *</span>}
      </Label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={rows ?? 4}
          placeholder={placeholder}
          className={cn(
            "h-24 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-orange focus:outline-none disabled:opacity-50",
            errors && "border-red-500",
          )}
        />
      ) : (
        <Input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className={cn(errors && "border-red-500")}
        />
      )}
      {errors && (
        <p className="text-xs text-red-600">{errors[0]}</p>
      )}
    </div>
  );
}
