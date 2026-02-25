"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import { MissionSkeletonRows } from "@/features/dashboard/components/mission-skeleton-rows";
import {
  initialMissions,
  missionFilters,
  SIDEBAR_COLLAPSE_KEY,
  sideNav,
  type MissionFilter,
  type MissionItem,
} from "@/features/dashboard/models";

export default function DashboardPage() {
  const [missions, setMissions] = useState<MissionItem[]>(initialMissions);
  const [missionFilter, setMissionFilter] = useState<MissionFilter>("all");
  const [isDuelPending, setIsDuelPending] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [sidebarReady, setSidebarReady] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setIsLoading(false);
    }, 700);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const savedState = window.localStorage.getItem(SIDEBAR_COLLAPSE_KEY);
      if (savedState !== null) {
        setIsSidebarCollapsed(savedState === "true");
      }
    } catch {
      // Ignore storage errors and continue with default sidebar state.
    } finally {
      setSidebarReady(true);
    }
  }, []);

  useEffect(() => {
    if (!sidebarReady || typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.setItem(SIDEBAR_COLLAPSE_KEY, String(isSidebarCollapsed));
    } catch {
      // Ignore storage errors to keep UX functional in restricted environments.
    }
  }, [isSidebarCollapsed, sidebarReady]);

  const completedCount = useMemo(
    () => missions.filter((mission) => mission.completed).length,
    [missions],
  );

  const visibleMissions = useMemo(() => {
    if (missionFilter === "pending") {
      return missions.filter((mission) => !mission.completed);
    }

    if (missionFilter === "done") {
      return missions.filter((mission) => mission.completed);
    }

    return missions;
  }, [missionFilter, missions]);

  const toggleMission = (missionId: string) => {
    setMissions((previous) =>
      previous.map((mission) =>
        mission.id === missionId ? { ...mission, completed: !mission.completed } : mission,
      ),
    );
  };

  const handleFindDuel = () => {
    if (isDuelPending) {
      return;
    }

    setIsDuelPending(true);
    window.setTimeout(() => setIsDuelPending(false), 1500);
  };

  return (
    <div className="grid-canvas min-h-screen text-cat-black">
      <div
        className={`mx-auto min-h-screen max-w-[1400px] border-x-[3px] border-cat-black bg-cat-canvas md:grid ${
          isSidebarCollapsed ? "md:grid-cols-[84px_1fr]" : "md:grid-cols-[196px_1fr]"
        }`}
      >
        <aside className="border-b-[3px] border-cat-black bg-cat-white md:border-b-0 md:border-r-[3px]">
          <div className={`border-b-[3px] border-cat-black px-2.5 py-2.5 ${isSidebarCollapsed ? "flex justify-center" : "flex justify-end"}`}>
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed((previous) => !previous)}
              className="group relative brutal-panel surface-clickable h-8 w-8 p-0"
              aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <Image
                src="/icons/side_navigation.svg"
                alt=""
                aria-hidden
                width={16}
                height={16}
                className={`mx-auto h-4 w-4 object-contain transition-transform ${isSidebarCollapsed ? "rotate-180" : ""}`}
              />
              <span className="sidebar-tooltip">
                {isSidebarCollapsed ? "Expand" : "Collapse"}
              </span>
            </button>
          </div>

          <nav className="space-y-2 px-2.5 py-3">
            {sideNav.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`group relative brutal-panel surface-clickable flex w-full items-center gap-2 py-2 text-left text-[16px] font-bold ${
                  isSidebarCollapsed ? "justify-center px-2" : "justify-start px-3"
                } ${item.active ? "border-cat-blue bg-blue-50" : "bg-cat-white"}`}
                aria-label={item.label}
              >
                <Image
                  src={item.iconSrc}
                  alt=""
                  aria-hidden
                  width={16}
                  height={16}
                  className="h-4 w-4 object-contain"
                />
                {!isSidebarCollapsed && <span className="leading-tight">{item.label}</span>}
                {isSidebarCollapsed && <span className="sidebar-tooltip">{item.label}</span>}
              </button>
            ))}
          </nav>
        </aside>

        <section>
          <main className="space-y-4 p-4">
            <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
              <div className="space-y-4">
                <article className="brutal-shell relative p-4">
                  <div className="note absolute -right-1 -top-3 rotate-[4deg] px-3 py-1">
                    LEVEL 14
                  </div>
                  {isLoading ? (
                    <div className="grid gap-3 md:grid-cols-[88px_1fr]">
                      <div className="skeleton-block h-[88px] border-[3px] border-cat-black" />
                      <div className="space-y-3">
                        <div className="skeleton-block h-8 w-60 border-[2px] border-zinc-500" />
                        <div className="skeleton-block h-4 w-48 border-[2px] border-zinc-400" />
                        <div className="skeleton-block h-3 w-full border-[2px] border-zinc-400" />
                      </div>
                    </div>
                  ) : (
                    <div className="grid gap-3 md:grid-cols-[88px_1fr]">
                      <div className="brutal-panel surface-static flex h-[88px] items-center justify-center bg-cat-yellow text-[24px]">
                        :)
                      </div>
                      <div>
                        <p className="text-[24px] leading-[1] font-black">MBA aspirant 24</p>
                        <p className="mono mt-1 text-[16px] text-zinc-600">Next Level: Quant Master</p>
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-[14px] font-bold">
                            <span>XP Progress</span>
                            <span>75%</span>
                          </div>
                          <div className="mt-1.5 h-4 border-[3px] border-cat-black bg-zinc-200 p-0.5">
                            <div className="h-full w-[75%] bg-[repeating-linear-gradient(-45deg,#21d46a_0,#21d46a_7px,#16c65b_7px,#16c65b_14px)]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>

                <article className="brutal-shell p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="tag bg-cat-yellow text-[12px]">Daily Missions</p>
                    <p className="mono text-[14px] text-zinc-500">Resets in 04:32:10</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="mono text-[12px] text-zinc-600">
                      Today: {completedCount}/{missions.length} complete
                    </p>
                    <div className="flex items-center gap-2">
                      {missionFilters.map((filter) => (
                        <button
                          key={filter.id}
                          type="button"
                          onClick={() => setMissionFilter(filter.id)}
                          className={`brutal-panel px-2 py-1 mono text-[12px] font-bold transition ${
                            missionFilter === filter.id
                              ? "filter-chip-active shadow-[3px_3px_0_#0a0a0a]"
                              : "surface-clickable bg-cat-white text-cat-black"
                          }`}
                        >
                          {filter.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {isLoading ? (
                    <MissionSkeletonRows />
                  ) : visibleMissions.length === 0 ? (
                    <div className="mt-4 brutal-panel surface-static p-5 text-center">
                      <p className="text-[16px] font-bold">No missions in this filter.</p>
                      <p className="mono mt-1 text-[12px] text-zinc-600">
                        Switch the filter or add new daily goals.
                      </p>
                      <button
                        type="button"
                        onClick={() => setMissionFilter("all")}
                        className="brutal-button btn-white mt-3 px-4 py-1.5 text-[14px]"
                      >
                        Show All
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {visibleMissions.map((mission) => (
                        <button
                          key={mission.id}
                          type="button"
                          onClick={() => toggleMission(mission.id)}
                          aria-pressed={mission.completed}
                          className="mission-row brutal-panel surface-clickable flex w-full items-center justify-between gap-2 px-3 py-2.5"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-6 w-6 items-center justify-center border-[3px] border-cat-black text-[14px]">
                              {mission.completed ? "X" : ""}
                            </div>
                            <div>
                              <p
                                className={`text-[16px] font-bold ${
                                  mission.completed ? "line-through text-zinc-500" : ""
                                }`}
                              >
                                {mission.title}
                              </p>
                              <p className="mono text-[12px] text-zinc-500">{mission.subtitle}</p>
                            </div>
                          </div>
                          <div className="mono border-2 border-cat-green bg-green-100 px-3 py-1 text-[14px] font-bold text-green-700">
                            {mission.reward}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              </div>

              <div className="space-y-4">
                <article className="relative overflow-visible border-[3px] border-cat-black bg-[#4f88ec] px-3.5 py-2 text-white shadow-[5px_5px_0_#4b5563]">
                  <Image
                    src="/icons/globe.svg"
                    alt=""
                    aria-hidden
                    width={102}
                    height={102}
                    className="pointer-events-none absolute right-2 top-2 z-10 h-[52px] w-[52px] opacity-[0.22]"
                  />
                  <span className="note absolute -right-1 -top-3 z-30 rotate-[4deg] px-3 py-1 text-cat-black">
                    Top 12%
                  </span>
                  {isLoading ? (
                    <div className="relative z-20 space-y-2">
                      <div className="skeleton-block h-4 w-24 border-[2px] border-blue-300/70" />
                      <div className="skeleton-block h-10 w-40 border-[2px] border-blue-300/70" />
                    </div>
                  ) : (
                    <>
                      <p className="relative z-20 mono text-[14px] font-bold uppercase tracking-[0.05em] text-white/95">
                        India Rank
                      </p>
                      <p className="relative z-20 mt-1 text-[40px] leading-[0.9] font-black text-white">
                        #4,201
                      </p>
                    </>
                  )}
                </article>

                <article className="brutal-shell border-cat-red bg-white p-3.5">
                  <h3 className="text-[24px] font-black text-cat-red">LIVE DUEL</h3>
                  <p className="mt-2 text-[14px] text-zinc-700">
                    Challenge a random opponent to a 2-minute arithmetic sprint.
                  </p>
                  <div className="mono mt-3 border-2 border-dashed border-zinc-500 p-2.5 text-[12px]">
                    LAST MATCH <span className="font-bold text-cat-green">WON (+15 XP)</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleFindDuel}
                    disabled={isDuelPending}
                    className="brutal-button mt-3 w-full bg-cat-red py-2 text-[16px] text-white disabled:bg-zinc-400 disabled:text-zinc-100"
                  >
                    {isDuelPending ? "Matching..." : "Find Opponent"}
                  </button>
                  <Link href="/exam" className="brutal-button btn-blue mt-3 w-full py-2 text-[14px]">
                    Start CAT Attempt
                  </Link>
                </article>

                <article className="brutal-card p-3">
                  <p className="mono text-[12px] uppercase tracking-[0.08em] text-zinc-500">Practice Pack</p>
                  <ul className="mt-2 space-y-2 text-[16px] font-bold text-zinc-800">
                    <li>30 Mocks</li>
                    <li>10 VARC Sectionals</li>
                    <li>10 QA Sectionals</li>
                    <li>10 LRDI Sectionals</li>
                  </ul>
                  <div className="mt-4 border-t-2 border-zinc-300 pt-3 text-center">
                    <p className="mono text-[14px] text-zinc-500">Cost: 100 Rs</p>
                  </div>
                  <button type="button" className="brutal-button btn-black mt-3 w-full py-2 text-[14px]">
                    BUY
                  </button>
                </article>
              </div>
            </div>

            <div className="pt-3 text-center">
              <p className="mono text-sm text-zinc-500">
                {currentYear} CAT TOWN Prep. Level up your future.
              </p>
            </div>
          </main>
        </section>
      </div>
    </div>
  );
}
