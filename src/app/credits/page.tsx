import { PageHeader } from "@/components/shop/page-header";
import credits from "@/lib/image-credits.json";

export const metadata = { title: "Crédits photos" };

export default function CreditsPage() {
  return (
    <>
      <PageHeader title="Crédits photos" description="Photos d’illustration sous licence libre. Elles ne représentent pas le stock ni le magasin SYNERGIE. Les marques appartiennent à leurs propriétaires." />
      <ul className="container-page max-w-3xl divide-y divide-zinc-100 py-6 text-sm">
        {credits.map((c) => (
          <li key={c.source} className="py-3">
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-vert-profond underline">{c.title}</a>
            <span className="block text-zinc-600">{c.author} · {c.license}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
