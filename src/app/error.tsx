"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (!logged) {
      // eslint-disable-next-line no-console
      console.error("Erreur non gérée:", error);
      setLogged(true);
    }
  }, [error, logged]);

  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-[60vh] text-center px-4">
      <AlertCircle className="mx-auto h-12 w-12 text-red-500" />
      <h1 className="font-titres text-3xl font-bold text-anthracite mt-4 mb-2">
        Une erreur est survenue
      </h1>
      <p className="text-zinc-600 mb-6">
        Nous n’avons pas pu charger cette page. Veuillez réessayer.
      </p>
      <Button onClick={() => reset()}>
        Rafraîchir la page
      </Button>
      <Button variant="outline" className="mt-3" asChild>
        <Link href="/">Retour à l’accueil</Link>
      </Button>
    </div>
  );
}
