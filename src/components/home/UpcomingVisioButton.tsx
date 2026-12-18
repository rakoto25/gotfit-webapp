"use client";

import Link from "next/link";
import { CalendarClock, ListChecks, Video } from "lucide-react";
import { useEffect, useState } from "react";

import { getCurrentUser, getToken } from "@/lib/auth";
import { fetchPacks, type Pack, type PackSession } from "@/lib/marketplace";

type UpcomingSession = {
  session: PackSession;
  pack: Pack;
  isCoach: boolean;
};

type HomeSessionSummary = {
  upcoming: UpcomingSession | null;
  pendingCoachSessions: number;
};

function summarizeSessions(packs: Pack[], currentUserId: number): HomeSessionSummary {
  const oldestAccessibleTime = Date.now() - 2 * 60 * 60 * 1000;
  const activePacks = packs.filter(
    (pack) => !["refunded", "partially_refunded"].includes(pack.status)
  );
  const pendingCoachSessions = activePacks
    .filter((pack) => Number(pack.coach_id) === currentUserId)
    .flatMap((pack) => pack.sessions || [])
    .filter((session) =>
      ["pending", "awaiting_client_confirmation"].includes(session.status)
    ).length;

  const upcoming = activePacks
    .flatMap((pack) =>
      (pack.sessions || []).map((session) => ({
        pack,
        session,
        isCoach: Number(pack.coach_id) === currentUserId,
      }))
    )
    .filter(({ session }) => {
      const scheduledTime = session.scheduled_at
        ? new Date(session.scheduled_at).getTime()
        : Number.NaN;

      return (
        session.status === "pending" &&
        Boolean(session.visio_session?.id) &&
        Number.isFinite(scheduledTime) &&
        scheduledTime >= oldestAccessibleTime
      );
    })
    .sort(
      (first, second) =>
        new Date(first.session.scheduled_at || 0).getTime() -
        new Date(second.session.scheduled_at || 0).getTime()
    )[0] || null;

  return { upcoming, pendingCoachSessions };
}

function formatSchedule(value?: string | null) {
  if (!value) return "Créneau planifié";

  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function UpcomingVisioButton() {
  const [summary, setSummary] = useState<HomeSessionSummary>({
    upcoming: null,
    pendingCoachSessions: 0,
  });

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      const token = getToken();
      const user = getCurrentUser();
      if (!token || !user?.id) {
        if (!cancelled) setSummary({ upcoming: null, pendingCoachSessions: 0 });
        return;
      }

      try {
        const packs = await fetchPacks();
        if (!cancelled) setSummary(summarizeSessions(packs, Number(user.id)));
      } catch {
        if (!cancelled) setSummary({ upcoming: null, pendingCoachSessions: 0 });
      }
    }

    const timer = window.setTimeout(() => void refresh(), 0);
    const interval = window.setInterval(() => void refresh(), 60_000);
    window.addEventListener("focus", refresh);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const visioSessionId = summary.upcoming?.session.visio_session?.id;
  if (!visioSessionId && summary.pendingCoachSessions === 0) return null;

  const upcoming = summary.upcoming;

  return (
    <div className="fixed bottom-40 right-4 z-50 grid max-w-[calc(100vw-2rem)] gap-2 sm:bottom-24 sm:right-7">
      {summary.pendingCoachSessions > 0 && (
        <Link
          href="/packs"
          aria-label={`Voir ${summary.pendingCoachSessions} ${summary.pendingCoachSessions === 1 ? "séance en attente" : "séances en attente"}`}
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-950 px-4 py-3 text-white shadow-2xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
            <ListChecks aria-hidden="true" size={21} />
          </span>
          <span>
            <strong className="block text-sm font-black">Mes séances en attente</strong>
            <span className="mt-0.5 block text-[11px] font-bold text-slate-300">
              {summary.pendingCoachSessions} à planifier ou valider
            </span>
          </span>
        </Link>
      )}

      {visioSessionId && upcoming && (
        <Link
          href={`/visio/${visioSessionId}?auto=1`}
          aria-label={
            upcoming.isCoach ? "Lancer la prochaine visio" : "Rejoindre la prochaine visio"
          }
          className="flex items-center gap-3 rounded-2xl border border-orange-200 bg-white px-4 py-3 text-slate-950 shadow-2xl shadow-orange-950/20 transition hover:-translate-y-0.5 hover:border-orange-300"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-600 text-white">
            <Video aria-hidden="true" size={21} />
          </span>
          <span className="min-w-0">
            <strong className="block truncate text-sm font-black">
              {upcoming.isCoach ? "Lancer la visio" : "Rejoindre la visio"}
            </strong>
            <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
              <CalendarClock aria-hidden="true" size={13} />
              {formatSchedule(upcoming.session.scheduled_at)} ·{" "}
              {upcoming.pack.offer?.title || `Séance ${upcoming.session.sequence}`}
            </span>
          </span>
        </Link>
      )}
    </div>
  );
}
