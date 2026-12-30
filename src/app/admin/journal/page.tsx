import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle, FileText, Clock, Search } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default function AdminJournalPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Journal des actions
          </h1>
          <p className="text-zinc-600 text-sm">
            Journalisation des actions administratives sensibles.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="search"
            placeholder="Rechercher dans le journal…"
            className="w-full pl-8 pr-3 py-2 rounded-lg border border-zinc-200 bg-white text-sm focus:ring-2 focus:ring-orange focus:outline-none"
          />
        </div>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : le journal est vide (aucune base de données réelle).
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-medium text-zinc-600">Date</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Utilisateur</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Action</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Entité</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-zinc-500 text-sm">
                  <div className="flex flex-col items-center gap-2">
                    <FileText className="h-6 w-6 text-zinc-300" />
                    <span>Aucune action journalisée pour le moment.</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-5">
        <h3 className="font-bold text-anthracite mb-3">Actions à journaliser (v1)</h3>
        <ul className="list-disc list-inside text-sm text-zinc-600 space-y-1">
          <li>Connexion / déconnexion administrateur</li>
          <li>Création, modification, suppression d’un produit</li>
          <li>Création, modification, archivage d’une promotion</li>
          <li>Modification des coordonnées et horaires</li>
          <li>Modification des rôles utilisateurs</li>
        </ul>
        <p className="text-xs text-zinc-500 mt-3">
          En production, ce journal s’appuiera sur une table
          <code className="font-mono text-xs">audit_logs</code> avec RLS.
        </p>
      </div>
    </div>
  );
}
