import { Wheat } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Logo({ orgSlug, role, wordmark }: { orgSlug?: string, role: 'admin' | 'user', wordmark?: boolean }) {
  return (
    <Link
      className="inline-flex items-center gap-2 rounded-md font-medium "
      to={role === 'admin' ? '/admin' : orgSlug ? '/$slug' : '/'}
      params={orgSlug ? { slug: orgSlug } : undefined}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-md">
        <Wheat className="size-6 text-primary" />
      </div>
      {wordmark && <span className="text-base font-semibold tracking-tight text-primary">Sheaf</span>}
    </Link>
  );
}
