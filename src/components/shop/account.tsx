"use client";

import { useState } from "react";
import { actions, useHydrated, useStore, type Profile } from "@/lib/store";
import { normalizePhone } from "@/lib/checkout";

export function ProfileForm() {
  const hydrated = useHydrated();
  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-gris" />;
  return <Form />;
}

function Form() {
  const { profile } = useStore();
  const [form, setForm] = useState(profile);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const field = (id: keyof Profile, label: string, type = "text") => (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      <input id={id} type={type} className="field" value={form[id]} onChange={(e) => { setForm({ ...form, [id]: e.target.value }); setMessage(null); }} />
    </div>
  );

  return (
    <form
      noValidate
      className="card space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (form.phone && !normalizePhone(form.phone)) return setMessage({ ok: false, text: "Numéro camerounais invalide." });
        actions.saveProfile(form);
        setMessage({ ok: true, text: "Informations enregistrées sur cet appareil." });
      }}
    >
      <h2 className="text-lg font-bold">Mes informations de livraison</h2>
      {field("name", "Nom complet")}
      {field("phone", "Téléphone (+237)", "tel")}
      {field("district", "Quartier")}
      {field("landmark", "Repère proche")}
      {message && <p role="status" className={message.ok ? "text-sm text-vert-profond" : "text-sm text-red-700"}>{message.text}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">Enregistrer</button>
        <button type="button" className="btn-secondary" onClick={() => { const empty = { name: "", phone: "", district: "", landmark: "" }; setForm(empty); actions.saveProfile(empty); setMessage({ ok: true, text: "Informations effacées." }); }}>Effacer</button>
      </div>
    </form>
  );
}
