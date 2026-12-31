"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { actions, useHydrated, useStore } from "@/lib/store";
import { orderMessage, type Order } from "@/lib/checkout";
import { formatPriceXAF } from "@/lib/format";
import { useShop } from "@/components/shop/shop-provider";
import { EmptyState } from "@/components/shop/page-header";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

/** Le site n'envoie rien tout seul : le client transmet la demande lui-même. */
function Transmit({ order }: { order: Order }) {
  const { info } = useShop();
  if (info.whatsapp) {
    return (
      <a href={`https://wa.me/${info.whatsapp}?text=${encodeURIComponent(orderMessage(order))}`} target="_blank" rel="noopener noreferrer" onClick={() => actions.markSent(order.ref)} className="btn-primary w-full">
        <WhatsAppIcon className="h-4 w-4" /> {order.sent ? "Renvoyer sur WhatsApp" : "Envoyer sur WhatsApp"}
      </a>
    );
  }
  return (
    <p className="rounded-xl bg-creme p-4 text-sm">
      <strong>Cette demande n’a pas été transmise au magasin.</strong> La commande en ligne n’est pas encore activée.{" "}
      {info.phone ? <>Appelez le <a className="underline" href={`tel:${info.phone}`}>{info.phone}</a>.</> : <>Présentez ce récapitulatif en magasin.</>}
    </p>
  );
}

export function Confirmation() {
  const ref = useSearchParams().get("ref");
  const { orders } = useStore();
  if (!useHydrated()) return <div className="h-48 animate-pulse rounded-2xl bg-gris" />;
  const order = orders.find((o) => o.ref === ref);
  if (!order) return <EmptyState title="Commande introuvable" text="Cette demande n’est pas enregistrée sur cet appareil." href="/compte/commandes" cta="Mes commandes" />;
  const Icon = order.sent ? CheckCircle2 : AlertTriangle;
  return (
    <div className="mx-auto max-w-lg space-y-5 text-center">
      <Icon className="mx-auto h-12 w-12 text-orange" aria-hidden="true" />
      <h1 className="text-2xl font-extrabold">{order.sent ? "Message préparé dans WhatsApp" : "Dernière étape : transmettre votre demande"}</h1>
      <p className="text-sm text-zinc-600">
        Référence <strong>{order.ref}</strong>. La commande n’est confirmée que lorsque le magasin vous répond.
      </p>
      <OrderCard order={order} />
      <Link href="/compte/commandes" className="btn-secondary w-full">Voir mes commandes</Link>
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  return (
    <div className="card space-y-3 text-left text-sm">
      <p className="flex justify-between gap-3 font-bold"><span>{order.ref}</span><span>{new Date(order.date).toLocaleDateString("fr-FR")}</span></p>
      <ul className="space-y-1">
        {order.lines.map((l) => <li key={l.id} className="flex justify-between gap-3"><span>{l.qty} × {l.name}</span><span>{formatPriceXAF(l.total)}</span></li>)}
      </ul>
      <p className="flex justify-between border-t border-zinc-200 pt-2 font-bold"><span>Sous-total</span><span>{formatPriceXAF(order.subtotal)}</span></p>
      <p className="text-zinc-600">
        {order.delivery === "livraison" ? `Livraison : ${order.district}, ${order.landmark} (frais à confirmer)` : "Retrait en magasin"} · {order.payment}
      </p>
      <Transmit order={order} />
    </div>
  );
}

export function OrderHistory() {
  const { orders } = useStore();
  const { products, notify } = useShop();
  if (!useHydrated()) return <div className="h-48 animate-pulse rounded-2xl bg-gris" />;
  if (!orders.length) return <EmptyState title="Aucune commande" text="Vos demandes de commande passées sur cet appareil apparaîtront ici." />;

  function reorder(order: Order) {
    const available = order.lines.filter((l) => products.some((p) => p.id === l.id && p.is_available && p.price_cents !== null));
    available.forEach((l) => actions.add(l.id, l.qty));
    notify(available.length === order.lines.length ? "Articles ajoutés au panier" : `${available.length} article(s) sur ${order.lines.length} encore disponible(s)`);
  }

  return (
    <ul className="mx-auto max-w-2xl space-y-5">
      {orders.map((order) => (
        <li key={order.ref} className="space-y-2">
          <OrderCard order={order} />
          <button type="button" className="btn-secondary w-full" onClick={() => reorder(order)}>Commander à nouveau</button>
        </li>
      ))}
    </ul>
  );
}
