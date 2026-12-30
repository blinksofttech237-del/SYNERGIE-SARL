"use client";

import { useState } from "react";
import type { FAQ } from "@/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQClient({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-8 bg-zinc-50 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="h-5 w-5 text-vert-profond" />
            <h1 className="font-titres text-2xl font-bold text-anthracite">
              FAQ
            </h1>
          </div>
          <p className="text-zinc-600 text-sm mt-1">
            Questions et réponses sur votre supermarché et boulangerie à
            Dschang.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {faqs.length > 0 ? (
            <div className="space-y-3">
              {faqs.map((faq) => (
                <FAQItem key={faq.id} faq={faq} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-zinc-500 text-sm">
              Aucune question publiée pour le moment.
            </div>
          )}
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function FAQItem({ faq }: { faq: FAQ }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-anthracite font-medium hover:bg-zinc-50 transition-colors"
        aria-expanded={open}
        aria-controls={`faq-${faq.id}`}
      >
        {faq.question}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
        />
      </button>
      <div
        id={`faq-${faq.id}`}
        className={cn(
          "border-t border-zinc-100 px-4 pb-3",
          open ? "block" : "hidden",
        )}
      >
        <p className="text-sm text-zinc-600">{faq.answer}</p>
      </div>
    </div>
  );
}
