"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { actions, useHydrated, useStore, type Profile } from "@/lib/store";
import { addressSchema, customerSchema, DELIVERY_METHODS, newOrderRef, normalizePhone, PAYMENT_METHODS, resolveCart, type Order } from "@/lib/checkout";
import { formatPriceXAF } from "@/lib/format";
import { useShop } from "@/components/shop/shop-provider";
import { Totals } from "@/components/shop/cart-view";
import { EmptyState } from "@/components/shop/page-header";
import { cn } from "@/lib/utils";

const STEPS = ["Identification", "Réception", "Paiement", "Confirmation"];

export function Checkout() {
  const hydrated = useHydrated();
  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-gris" aria-label="Chargement" />;
  return <CheckoutForm />;
}

function CheckoutForm() {
  const router = useRouter();
  const { products } = useShop();
  const store = useStore();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Profile>(store.profile);
  const [delivery, setDelivery] = useState<Order["delivery"]>("retrait");
  const [payment, setPayment] = useState("especes");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [done, setDone] = useState(false);
  const { items, subtotal, savings } = resolveCart(store.cart, products);

  if (done) return <p role="status">Enregistrement…</p>;
  if (!items.length) return <EmptyState title="Votre panier est vide" text="Ajoutez des produits avant de commander." />;

  const paymentLabel = PAYMENT_METHODS.find((m) => m.id === payment)!.label;

  function validate(index: number) {
    const schema = index === 0 ? customerSchema : index === 1 && delivery === "livraison" ? addressSchema : null;
    const result = schema?.safeParse(form);
    if (result && !result.success) {
      const found: Record<string, string[] | undefined> = result.error.flatten().fieldErrors;
      setErrors(found);
      document.getElementById(Object.keys(found)[0])?.focus();
      return false;
    }
    setErrors({});
    return true;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate(step)) return;
    if (step < STEPS.length - 1) return setStep(step + 1);

    const order: Order = {
      ref: newOrderRef(),
      date: new Date().toISOString(),
      lines: items.map((i) => ({ id: i.product.id, name: i.product.name, qty: i.qty, total: i.total })),
      subtotal,
      delivery,
      payment: paymentLabel,
      name: form.name.trim(),
      phone: normalizePhone(form.phone)!,
      ...(delivery === "livraison" && { district: form.district.trim(), landmark: form.landmark.trim() }),
      sent: false,
    };
    setDone(true);
    actions.saveProfile(form);
    actions.placeOrder(order);
    router.push(`/commande/confirmation?ref=${order.ref}`);
  }

  const field = (id: keyof Profile, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      <input id={id} className="field" value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })} aria-invalid={Boolean(errors[id])} aria-describedby={errors[id] ? `${id}-error` : undefined} {...props} />
      {errors[id] && <p id={`${id}-error`} className="mt-1 text-xs text-red-700">{errors[id]![0]}</p>}
    </div>
  );

  const choice = (name: string, value: string, checked: boolean, label: string, hint: string, onChange: () => void, disabled = false) => (
    <label key={value} className={cn("flex cursor-pointer gap-3 rounded-xl border border-zinc-300 p-4", checked && "border-vert-profond bg-vert-clair", disabled && "cursor-not-allowed opacity-60")}>
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={onChange} className="mt-1 accent-vert-profond" />
      <span><span className="block text-sm font-semibold">{label}</span><span className="text-xs text-zinc-600">{hint}</span></span>
    </label>
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div>
        <ol className="mb-5 grid grid-cols-4 gap-2" aria-label="Étapes de la commande">
          {STEPS.map((label, i) => (
            <li key={label} aria-current={i === step ? "step" : undefined}>
              <button type="button" disabled={i >= step} onClick={() => { setErrors({}); setStep(i); }} className={cn("w-full border-t-4 pt-2 text-left text-[11px] font-semibold sm:text-sm", i <= step ? "border-vert-profond text-vert-profond" : "border-zinc-200 text-zinc-500")}>
                {i + 1}. {label}
              </button>
            </li>
          ))}
        </ol>

        <form onSubmit={submit} noValidate className="card space-y-4">
          <h2 className="text-lg font-bold">{STEPS[step]}</h2>
          {step === 0 && (
            <>
              {field("name", "Nom complet", { autoComplete: "name" })}
              {field("phone", "Téléphone (+237)", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "6 70 00 00 00" })}
            </>
          )}
          {step === 1 && (
            <>
              <fieldset className="space-y-2">
                <legend className="sr-only">Mode de réception</legend>
                {DELIVERY_METHODS.map((m) => choice("delivery", m.id, delivery === m.id, m.label, m.hint, () => setDelivery(m.id)))}
              </fieldset>
              {delivery === "livraison" && (
                <>
                  {field("district", "Quartier", { autoComplete: "address-level3" })}
                  {field("landmark", "Repère proche", { placeholder: "Ex. : en face d’une école, près d’un carrefour" })}
                </>
              )}
            </>
          )}
          {step === 2 && (
            <fieldset className="space-y-2">
              <legend className="sr-only">Mode de paiement</legend>
              {PAYMENT_METHODS.map((m) => choice("payment", m.id, payment === m.id, m.label, m.hint, () => setPayment(m.id), !m.enabled))}
              <p className="text-xs text-zinc-600">Aucun paiement n’est prélevé sur ce site.</p>
            </fieldset>
          )}
          {step === 3 && (
            <div className="space-y-4 text-sm">
              <ul className="space-y-1">
                {items.map((i) => <li key={i.product.id} className="flex justify-between gap-3"><span>{i.qty} × {i.product.name}</span><span>{formatPriceXAF(i.total)}</span></li>)}
              </ul>
              <dl className="space-y-2 border-t border-zinc-200 pt-3">
                <div><dt className="font-semibold">Client</dt><dd>{form.name} — {normalizePhone(form.phone)}</dd></div>
                <div><dt className="font-semibold">Réception</dt><dd>{delivery === "livraison" ? `Livraison : ${form.district}, ${form.landmark}` : "Retrait en magasin"}</dd></div>
                <div><dt className="font-semibold">Paiement</dt><dd>{paymentLabel}</dd></div>
              </dl>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            {step > 0 && <button type="button" className="btn-secondary" onClick={() => { setErrors({}); setStep(step - 1); }}>Retour</button>}
            <button type="submit" className="btn-primary flex-1">{step === STEPS.length - 1 ? "Valider ma demande" : "Continuer"}</button>
          </div>
        </form>
      </div>
      <aside className="card">
        <h2 className="mb-4 font-bold">Montant</h2>
        <Totals subtotal={subtotal} savings={savings} delivery={delivery} />
      </aside>
    </div>
  );
}
