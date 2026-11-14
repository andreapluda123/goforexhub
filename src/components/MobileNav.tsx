"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav({
  items,
  footer,
}: {
  items: { href: string; label: string }[];
  footer?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full border-b border-border bg-background px-4 py-3 shadow-lg">
          <nav className="flex flex-col gap-3 text-sm font-medium text-muted">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1 transition hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {footer && <div className="mt-3 border-t border-border pt-3">{footer}</div>}
        </div>
      )}
    </div>
  );
}
