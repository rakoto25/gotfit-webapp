"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { getCurrentUser, isCoach } from "@/lib/auth";
import type { User } from "@/types/auth";

type HomeHeroAction = {
  href: string;
  label: string;
  primary: boolean;
};

export function getHomeHeroActions(user: User | null): HomeHeroAction[] {
  if (isCoach(user)) {
    return [{ href: "/profile", label: "Mon compte", primary: false }];
  }

  return [
    { href: "/intervenants", label: "Trouver mon coach", primary: true },
    { href: "/auth/register", label: "Je suis professionnel", primary: false },
  ];
}

export default function HomeHeroActions() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const syncUser = () => {
      setUser(getCurrentUser());
      setReady(true);
    };
    const timer = window.setTimeout(syncUser, 0);

    window.addEventListener("storage", syncUser);
    window.addEventListener("gotfit:auth", syncUser);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("gotfit:auth", syncUser);
    };
  }, []);

  if (!ready) {
    return (
      <div
        aria-hidden="true"
        className="mt-9 h-14 w-full max-w-[24rem] animate-pulse rounded-full bg-slate-200/70"
      />
    );
  }

  return (
    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
      {getHomeHeroActions(user).map((action) => (
        <Link
          key={action.href}
          href={action.href}
          className={
            action.primary
              ? "gotfit-button gotfit-button-dark px-7 py-4"
              : "gotfit-button border border-[var(--ink)]/15 bg-white px-7 py-4 text-[var(--ink)] shadow-sm hover:border-[var(--brand)]"
          }
        >
          {action.label}
          {action.primary && <ArrowRight size={18} />}
        </Link>
      ))}
    </div>
  );
}
