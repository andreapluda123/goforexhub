"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BadgeCheck, LogOut, User } from "lucide-react";
import { signOut } from "@/lib/actions";

type MeUser = { username: string; verified: boolean } | null;

export default function UserMenu({
  loginHref,
  progressHref,
  progressLabel,
  loginLabel,
  logoutLabel,
  variant = "header",
}: {
  loginHref: string;
  progressHref?: string;
  progressLabel?: string;
  loginLabel: string;
  logoutLabel: string;
  variant?: "header" | "mobile";
}) {
  const [user, setUser] = useState<MeUser | undefined>(undefined);

  useEffect(() => {
    let active = true;
    fetch("/api/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => active && setUser(d.user ?? null))
      .catch(() => active && setUser(null));
    return () => {
      active = false;
    };
  }, []);

  const wrapper = variant === "header" ? "hidden items-center gap-2 sm:flex" : "flex items-center gap-2";

  if (user === undefined) return <div className={variant === "header" ? "hidden w-20 sm:block" : ""} />;

  if (!user) {
    return (
      <Link
        href={loginHref}
        className={
          variant === "header"
            ? "hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted transition hover:text-foreground sm:flex"
            : "flex items-center gap-1.5 py-1 text-sm font-medium text-muted transition hover:text-foreground"
        }
      >
        <User size={15} /> {loginLabel}
      </Link>
    );
  }

  return (
    <div className={wrapper}>
      <span className="flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm font-medium">
        @{user.username}
        {user.verified && <BadgeCheck size={14} className="fill-accent-2 text-background" aria-label="Verified" />}
      </span>
      {progressHref && (
        <Link href={progressHref} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted transition hover:text-foreground">
          {progressLabel}
        </Link>
      )}
      <form action={signOut}>
        <button
          type="submit"
          title={logoutLabel}
          aria-label={logoutLabel}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted transition hover:text-foreground"
        >
          <LogOut size={15} />
          {variant === "mobile" && logoutLabel}
        </button>
      </form>
    </div>
  );
}
