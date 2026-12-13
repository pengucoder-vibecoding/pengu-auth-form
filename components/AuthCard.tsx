import Link from "next/link";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: { text: string; href: string; label: string };
}) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-8">
        <div className="mb-6">
          <div className="text-brand-text font-bold text-lg mb-4">Pengu Auth</div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-muted mt-1">{subtitle}</p>
        </div>
        {children}
        <p className="text-sm text-muted mt-6 text-center">
          {footer.text}{" "}
          <Link href={footer.href} className="text-brand-text underline underline-offset-4">
            {footer.label}
          </Link>
        </p>
      </div>
    </main>
  );
}
