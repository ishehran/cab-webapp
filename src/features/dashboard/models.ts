export type SideNavItem = {
  label: string;
  iconSrc: string;
  active: boolean;
};

export type MissionItem = {
  id: string;
  title: string;
  subtitle: string;
  reward: string;
  completed: boolean;
};

export type MissionFilter = "all" | "pending" | "done";

export const SIDEBAR_COLLAPSE_KEY = "cat-town.dashboard.sidebar-collapsed";

export const sideNav: SideNavItem[] = [
  { label: "My Quests", iconSrc: "/icons/quest.svg", active: false },
  { label: "Battlefield", iconSrc: "/icons/battle.svg", active: false },
  { label: "Roadmap", iconSrc: "/icons/roadmap.svg", active: false },
  { label: "Vocabulary workout", iconSrc: "/icons/workout.svg", active: false },
  { label: "Calculus gym", iconSrc: "/icons/calculator.svg", active: false },
  { label: "Leaderboard", iconSrc: "/icons/trophy.svg", active: false },
  { label: "Store", iconSrc: "/icons/store.svg", active: false },
  { label: "Math crunch", iconSrc: "/icons/sigma-math-sign.svg", active: true },
];

export const initialMissions: MissionItem[] = [
  {
    id: "m1",
    title: "Complete 2 Quant Mock Tests",
    subtitle: "Geometry and Algebra Focus",
    reward: "+50 Coins",
    completed: true,
  },
  {
    id: "m2",
    title: "Solve Data Interpretation Set",
    subtitle: "Hard difficulty recommended",
    reward: "+30 Coins",
    completed: false,
  },
  {
    id: "m3",
    title: "Read 1 Editorial Article",
    subtitle: "Improve VARC comprehension",
    reward: "+20 Coins",
    completed: false,
  },
];

export const missionFilters: { id: MissionFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "done", label: "Done" },
];
