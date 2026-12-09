"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { getCurrentUser, isCoach } from "@/lib/auth";
import type { User } from "@/types/auth";

type ServicesAudienceActionsProps = {
  variant?: "hero" | "final";
};

export function getServicesActions(user: User | null) {
  if (isCoach(user)) {
    return [
      { href: "/annonces", label: "Voir les missions", primary: true },
      { href: "/profile", label: "Mon espace", primary: false },
    ];
  }

  if (user) {
    return [
      { href: "/intervenants", label: "Trouver un intervenant", primary: true },
      { href: "/profile", label: "Mon espace", primary: false },
    ];
  }

  return [
    { href: "/intervenants", label: "Trouver un intervenant", primary: true },
    { href: "/auth/register", label: "Créer un compte", primary: false },
  ];
}

export default function ServicesAudienceActions({
  variant = "hero",
}: ServicesAudienceActionsProps) {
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
        className={
          variant === "hero"
            ? "mt-9 h-14 w-full max-w-md animate-pulse rounded-full bg-orange-100"
            : "h-12 w-40 animate-pulse rounded-full bg-white/25"
        }
      />
    );
  }

  return (
    <div
      className={
        variant === "hero"
          ? "mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          : "flex flex-col gap-3 sm:flex-row"
      }
    >
      {getServicesActions(user).map((action) => (
        <Link
          key={action.href}
          href={action.href}
          className={
            variant === "hero"
              ? action.primary
                ? "inline-flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-4 text-sm font-black text-white shadow-xl shadow-orange-600/20 transition hover:-translate-y-0.5 hover:bg-orange-700 sm:w-auto"
                : "inline-flex w-full items-center justify-center gap-2 rounded-full border border-orange-200 bg-white px-7 py-4 text-sm font-black text-orange-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-50 sm:w-auto"
              : action.primary
                ? "inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-orange-700 transition hover:bg-orange-50"
                : "inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-black text-white transition hover:bg-white/10"
          }
        >
          {action.label}
          {action.primary && <ArrowRight size={17} />}
        </Link>
      ))}
    </div>
  );
}
