import Link from "next/link";

export function PageHeader({ title, description, crumbs }: {
  title: string;
  description?: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <div className="border-b border-zinc-200 bg-gris">
      <div className="container-page py-6 md:py-8">
        {crumbs && (
          <nav aria-label="Fil d'Ariane" className="mb-2 flex flex-wrap gap-1.5 text-xs text-zinc-600">
            <Link href="/" className="hover:underline">Accueil</Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex gap-1.5">
                <span aria-hidden="true">/</span>
                <Link href={c.href} className="hover:underline">{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-2xl font-extrabold text-anthracite md:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">{description}</p>}
      </div>
    </div>
  );
}

export function EmptyState({ title, text, href = "/supermarche", cta = "Parcourir les produits" }: {
  title: string;
  text: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mx-auto max-w-md py-12 text-center">
      <h2 className="text-xl font-bold text-anthracite">{title}</h2>
      <p className="mt-2 text-sm text-zinc-600">{text}</p>
      <Link href={href} className="btn-primary mt-6">{cta}</Link>
    </div>
  );
}
