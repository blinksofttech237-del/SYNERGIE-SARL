"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Page de connexion en mode démonstration.
 * Aucun vrai compte n’est créé. En production, cette page déléguée à
 * Supabase Auth. Aucune donnée sensible n’est stockée.
 */
export default function ConnexionPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Mode démo : définit la session démo via API route.
      // À remplacer par supabase.auth.signInWithPassword en production.
      const res = await fetch("/api/auth/demo-login", { method: "POST" });
      if (!res.ok) return setError("La connexion de démonstration est désactivée.");
      router.push("/admin");
    } catch {
      setError("Impossible de se connecter.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 px-4">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-vert-profond">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <span className="font-titres font-bold text-lg text-anthracite">
            SYNERGIE
          </span>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Connexion — Administration</CardTitle>
            <CardDescription>
              Accès réservé au personnel de SYNERGIE SARL.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 rounded-md bg-red-50 p-3 text-xs text-red-700">
                <AlertCircle className="h-3 w-3 mr-1 inline" /> {error}
              </div>
            )}
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@synergie.cm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full">
                <Lock className="h-4 w-4 mr-2" /> Se connecter
              </Button>
            </form>
            <p className="text-xs text-zinc-500 text-center mt-6">
              Mode démonstration — aucune donnée réelle n’est transmise.
              À connecter à Supabase Auth en production.
            </p>
            <p className="text-xs text-center text-zinc-400">
              Retour au{" "}
              <Link href="/" className="text-vert-profond hover:underline font-medium">
                site public
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Composants inline pour éviter d’encombrer le dossier ui (à refactoriser)
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">{children}</div>
  );
}
function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center space-between p-6">{children}</div>;
}
function CardTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-bold">{children}</h3>;
}
function CardDescription({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-zinc-500">{children}</p>;
}
function CardContent({ children }: { children: React.ReactNode }) {
  return <div className="p-6">{children}</div>;
}
