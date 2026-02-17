import Link from "next/link";
import Image from "next/image";

const sideNav = [
  { label: "My Quests", icon: "Q", active: false, iconBg: "bg-rose-500 text-white" },
  { label: "Roadmap", icon: "R", active: false, iconBg: "bg-blue-500 text-white" },
  { label: "Vocabulary workout", icon: "V", active: false, iconBg: "bg-violet-400 text-white" },
  { label: "Calculus gym", icon: "C", active: false, iconBg: "bg-orange-500 text-white" },
  { label: "Leaderboard", icon: "L", active: false, iconBg: "bg-amber-400 text-black" },
  { label: "Store", icon: "S", active: false, iconBg: "bg-green-500 text-white" },
  { label: "Math crunch", icon: "M", active: true, iconBg: "bg-blue-500 text-white" },
];

const skillColors: Record<string, string> = {
  quant: "bg-cat-blue",
  lrdi: "bg-violet-400",
  varc: "bg-orange-400",
};

const skills = [
  { section: "quant", label: "Quantitative", level: 5, value: 58 },
  { section: "lrdi", label: "LRDI", level: 3, value: 35 },
  { section: "varc", label: "VARC", level: 7, value: 72 },
];

const missions = [
  {
    title: "Complete 2 Quant Mock Tests",
    subtitle: "Geometry and Algebra Focus",
    reward: "+50 Coins",
    completed: true,
  },
  {
    title: "Solve Data Interpretation Set",
    subtitle: "Hard difficulty recommended",
    reward: "+30 Coins",
    completed: false,
  },
  {
    title: "Read 1 Editorial Article",
    subtitle: "Improve VARC comprehension",
    reward: "+20 Coins",
    completed: false,
  },
];

export default async function DashboardPage() {
  return (
    <div className="grid-canvas min-h-screen text-cat-black">
      <div className="mx-auto min-h-screen max-w-[1400px] border-x-[3px] border-cat-black bg-cat-canvas md:grid md:grid-cols-[208px_1fr]">
        <aside className="border-b-[3px] border-cat-black bg-cat-white md:border-b-0 md:border-r-[3px]">
          <div className="border-b-[3px] border-cat-black bg-cat-yellow px-4 py-5">
            <div className="flex items-center gap-2">
              <span className="text-lg font-black">{">"}</span>
              <p className="text-[1.85rem] font-black leading-none">CAT MASTER</p>
            </div>
          </div>

          <nav className="space-y-3 px-3 py-4">
            {sideNav.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`brutal-panel flex w-full items-center gap-2 px-3 py-2 text-left text-[1rem] font-bold ${
                  item.active ? "border-cat-blue shadow-[3px_3px_0_#3b82f6]" : ""
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-black ${item.iconBg}`}
                >
                  {item.icon}
                </span>
                <span className="leading-tight">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="px-3 pb-4 md:mt-16">
            <button type="button" className="brutal-panel w-full px-3 py-2 text-left text-sm font-bold">
              Settings
            </button>
          </div>
        </aside>

        <section>
          <header className="flex flex-wrap items-center justify-between gap-4 border-b-[3px] border-cat-black bg-cat-white px-5 py-4 md:px-6">
            <h1 className="text-[2.2rem] font-black italic">DASHBOARD</h1>
            <div className="flex items-center gap-3">
              <div className="brutal-panel bg-cat-black px-4 py-1.5 shadow-[3px_3px_0_#4b5563]">
                <p className="mono text-base font-bold text-cat-yellow">
                  $ 2,450 XP
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-cat-black bg-cat-blue text-sm font-black text-white">
                JS
              </div>
            </div>
          </header>

          <main className="space-y-5 p-4 md:p-5">
            <div className="grid gap-5 xl:grid-cols-[1.85fr_0.68fr]">
              <article className="brutal-shell relative p-5">
                <div className="note absolute -right-1 -top-3 rotate-[4deg] px-3 py-1">
                  LEVEL 14
                </div>
                <div className="grid gap-4 md:grid-cols-[104px_1fr]">
                  <div className="brutal-panel flex h-[104px] items-center justify-center bg-cat-yellow text-3xl">
                    :)
                  </div>
                  <div>
                    <p className="text-[2rem] font-black">MBA aspirant 24</p>
                    <p className="mono mt-1 text-sm text-zinc-600">
                      Next Level: Quant Master
                    </p>
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm font-bold">
                        <span>XP Progress</span>
                        <span>75%</span>
                      </div>
                      <div className="mt-2 h-5 border-[3px] border-cat-black bg-zinc-200 p-0.5">
                        <div className="h-full w-[75%] bg-[repeating-linear-gradient(-45deg,#21d46a_0,#21d46a_7px,#16c65b_7px,#16c65b_14px)]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="my-6 border-t-[3px] border-zinc-300" />

                <h2 className="text-[1.8rem] font-black">Skill Tree</h2>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.section}
                      className={`brutal-panel p-3 ${
                        skill.section === "quant"
                          ? "bg-blue-100"
                          : skill.section === "lrdi"
                            ? "bg-violet-100"
                            : "bg-orange-100"
                      }`}
                    >
                      <p className="mono text-xs font-bold uppercase text-zinc-600">
                        {skill.label}
                      </p>
                      <p className="mt-2 text-2xl font-black">Lvl. {skill.level}</p>
                      <div className="mt-3 h-3 rounded border-2 border-cat-black bg-zinc-100 p-0.5">
                        <div
                          className={`h-full rounded ${skillColors[skill.section]}`}
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <div className="space-y-3">
                <article className="relative overflow-visible border-[3px] border-cat-black bg-[#4f88ec] px-4 py-2.5 text-white shadow-[6px_6px_0_#4b5563]">
                  <Image
                    src="/icons/globe.svg"
                    alt=""
                    aria-hidden
                    width={102}
                    height={102}
                    className="pointer-events-none absolute right-2 top-2 z-10 h-[66px] w-[66px] opacity-[0.22]"
                  />
                  <span className="note absolute -right-1 -top-3 z-30 rotate-[4deg] px-3 py-1 text-cat-black">
                    Top 12%
                  </span>
                  <p className="relative z-20 mono text-[0.85rem] font-bold uppercase tracking-[0.05em] text-white/95">India Rank</p>
                  <p className="relative z-20 mt-1.5 text-[3.2rem] font-black leading-[0.9] text-white">#4,201</p>
                </article>

                <article className="brutal-shell border-cat-red bg-white p-4">
                  <h3 className="text-[1.8rem] font-black text-cat-red">LIVE DUEL</h3>
                  <p className="mt-2 text-xs text-zinc-700">
                    Challenge a random opponent to a 2-minute arithmetic sprint.
                  </p>
                  <div className="mono mt-4 border-2 border-dashed border-zinc-500 p-2.5 text-xs">
                    LAST MATCH <span className="font-bold text-cat-green">WON (+15 XP)</span>
                  </div>
                  <button type="button" className="brutal-button mt-3 w-full bg-cat-red py-2.5 text-sm text-white">
                    Find Opponent
                  </button>
                </article>
              </div>
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.85fr_0.66fr]">
              <article className="brutal-shell p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="tag bg-cat-yellow text-base">Daily Missions</p>
                  <p className="mono text-base text-zinc-500">Resets in 04:32:10</p>
                </div>

                <div className="mt-4 space-y-3">
                  {missions.map((mission) => (
                    <div key={mission.title} className="brutal-panel flex items-center justify-between gap-2 px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center border-[3px] border-cat-black">
                          {mission.completed ? "X" : ""}
                        </div>
                        <div>
                          <p
                            className={`text-base font-bold ${
                              mission.completed ? "line-through text-zinc-500" : ""
                            }`}
                          >
                            {mission.title}
                          </p>
                          <p className="mono text-xs text-zinc-500">
                            {mission.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="mono border-2 border-cat-green bg-green-100 px-3 py-1.5 text-sm font-bold text-green-700">
                        {mission.reward}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="brutal-shell bg-cat-yellow p-4">
                <div className="brutal-panel h-full bg-cat-white p-4">
                  <p className="text-center text-2xl">[]</p>
                  <ul className="mt-3 space-y-2 text-[1.45rem] font-bold">
                    <li>30 Mocks</li>
                    <li>10 VARC Sectionals</li>
                    <li>10 QA Sectionals</li>
                    <li>10 LRDI Sectionals</li>
                  </ul>
                  <div className="mt-6 border-t-2 border-zinc-300 pt-3 text-center">
                    <p className="mono text-base text-zinc-500">Cost: 100 Rs</p>
                  </div>
                  <button type="button" className="brutal-button btn-black mt-3 w-full py-2.5 text-sm">
                    BUY
                  </button>
                </div>
              </article>
            </div>

            <div className="pt-3 text-center">
              <p className="mono text-sm text-zinc-500">
                2024 CATQuest Prep. Level up your future.
              </p>
              <Link href="/" className="mono mt-1 inline-block text-sm underline">
                Return to landing
              </Link>
            </div>
          </main>
        </section>
      </div>
    </div>
  );
}
