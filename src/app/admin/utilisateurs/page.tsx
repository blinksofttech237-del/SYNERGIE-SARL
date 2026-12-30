import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, AlertCircle, Users, Shield, Mail } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

const USERS = [
  { name: "Administrateur (démo)", email: "admin@synergie.cm", role: "ADMIN" },
];

export default function AdminUtilisateursPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Utilisateurs et rôles
          </h1>
          <p className="text-zinc-600 text-sm">
            ADMIN : contrôle complet · MANAGER : gestion commerciale ·
            EDITOR : contenus autorisés.
          </p>
        </div>
        <Button variant="outline" asChild disabled={DEMO_MODE}>
          <Link href="/admin/utilisateurs/nouveau">
            <Plus className="h-3 w-3 mr-2" /> Nouvel utilisateur
          </Link>
        </Button>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : les modifications ne sont pas persistées.
          Rôles à connecter à Supabase Auth + RLS en production.
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-medium text-zinc-600">Nom</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Email</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Rôle</th>
                <th className="px-4 py-3 font-medium text-zinc-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {USERS.map((u) => (
                <tr key={u.email} className="hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-zinc-400" />
                      <span className="font-medium text-anthracite">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cnInline(
                        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-anthracite text-white",
                      )}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/utilisateurs/${u.email}`}
                      className="text-vert-profond text-xs hover:underline"
                    >
                      <Shield className="h-3 w-3 mr-1" /> Modifier le rôle
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <h3 className="font-bold text-anthracite mb-3">Modèle de rôles</h3>
        <div className="space-y-2 text-sm text-zinc-600">
          <div className="flex items-start gap-3">
            <Shield className="h-4 w-4 mt-0.5 text-zinc-500" />
            <div>
              <div className="font-medium text-anthracite">ADMIN</div>
              <div>Contrôle complet du back-office.</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 mt-0.5 text-zinc-500" />
            <div>
              <div className="font-medium text-anthracite">MANAGER</div>
              <div>Gestion commerciale (produits, promotions, stocks).</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="h-4 w-4 mt-0.5 text-zinc-500">
              <span className="block h-2 w-2 rounded-full bg-zinc-400" />
            </div>
            <div>
              <div className="font-medium text-anthracite">EDITOR</div>
              <div>Gestion des contenus autorisés (bannières, galerie, FAQ, coordonnées).</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function cnInline(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
