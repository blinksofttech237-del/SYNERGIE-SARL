"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phone?: string;
  prefilledMessage?: string;
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function WhatsAppButton({
  phone,
  prefilledMessage,
  label = "WhatsApp",
  className,
  size = "md",
}: WhatsAppButtonProps) {
  const hasPhone = Boolean(phone);
  const url = hasPhone
    ? `https://wa.me/${phone}${prefilledMessage ? `?text=${encodeURIComponent(prefilledMessage)}` : ""}`
    : "#";

  const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  if (!hasPhone) {
    return null; // ne pas afficher un bouton décoratif sans numéro configuré
  }

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/50",
        sizes[size],
        className,
      )}
      aria-label={label}
    >
      <WhatsAppIcon className="h-5 w-5" />
    </Link>
  );
}

/* Bouton d'appel rapide */
interface CallButtonProps {
  phone?: string;
  className?: string;
}

export function CallButton({ phone, className }: CallButtonProps) {
  if (!phone) return null;
  return (
    <a
      href={`tel:${phone}`}
      className={cn(
        "fixed bottom-5 left-5 z-50 flex items-center justify-center rounded-full bg-anthracite text-white shadow-lg transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/50",
        "h-10 w-10",
        className,
      )}
      aria-label="Appeler"
    >
      <Phone className="h-5 w-5" />
    </a>
  );
}
