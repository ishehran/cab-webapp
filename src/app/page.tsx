import Link from "next/link";
import Image from "next/image";

import { PageContainer } from "@/components/layout/page-container";
import { TopNav } from "@/components/layout/top-nav";

const features = [
  {
    title: "Interactive Quizzes",
    description:
      "Solve timed sets in a fast interface that tracks speed per question.",
    accent: "bg-rose-500",
  },
  {
    title: "Community Wars",
    description:
      "Compete in daily mock wars against serious aspirants with percentile tracking.",
    accent: "bg-cat-blue",
  },
  {
    title: "AI Dungeon Master",
    description:
      "Mock analysis spots weak patterns and generates custom drills instantly.",
    accent: "bg-cat-black",
  },
];

const testimonials = [
  {
    quote:
      "The gamification hooked me. I went from hating DILR to solving sets for fun. CATapult&apos;s streak system is the only reason I stayed consistent for 6 months.",
    author: "Rahul Sharma",
    meta: "99.8 percentile  -  IIM Ahmedabad",
    accent: "bg-rose-500",
  },
  {
    quote:
      "Other platforms feel like school. CATapult feels like an RPG. The mock analysis is insanely detailed. It told me exactly why I was losing time in VARC.",
    author: "Priya Desai",
    meta: "99.5 percentile  -  IIM Bangalore",
    accent: "bg-cat-blue",
  },
];

export default function Home() {
  return (
    <div className="grid-canvas min-h-screen text-cat-black">
      <TopNav />

      <main>
        <section className="pb-20 pt-12 md:pb-28 md:pt-16">
          <PageContainer className="grid items-start gap-10 lg:grid-cols-[1fr_1.06fr]">
            <div className="space-y-7 panel-reveal">
              <p className="ticker inline-block">NOW WITH MOCK WARS</p>
              <div className="space-y-3">
                <h1 className="max-w-xl text-6xl font-black leading-[0.98] md:text-7xl">
                  Ace CAT.
                  <span className="mark-yellow block w-fit">Level Up</span>
                  Your Career.
                </h1>
                <p className="max-w-lg text-xl leading-relaxed text-zinc-700">
                  The definitive gamified prep platform for serious aspirants. No
                  boring lectures, just pure XP grinding and percentiles.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard" className="brutal-button btn-blue">
                  Start Free Quest
                  <span className="mono text-xs">-&gt;</span>
                </Link>
                <Link href="/mock-test" className="brutal-button btn-white">
                  View Leaderboard
                </Link>
              </div>

              <div className="grid max-w-2xl grid-cols-1 gap-6 border-t-[3px] border-cat-black pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-4xl font-black">99.9%</p>
                  <p className="mono text-xs uppercase text-zinc-600">Success Rate</p>
                </div>
                <div>
                  <p className="text-4xl font-black">15k+</p>
                  <p className="mono text-xs uppercase text-zinc-600">Active Players</p>
                </div>
                <div>
                  <p className="text-4xl font-black">IIM A/B/C</p>
                  <p className="mono text-xs uppercase text-zinc-600">Alumni Mentors</p>
                </div>
              </div>
            </div>

            <div className="relative panel-reveal lg:mt-4">
              <div className="relative min-h-[420px] md:min-h-[480px] lg:min-h-[520px]">
                <Image
                  src="/landing-page-cat.png"
                  alt="Cat study mascot with MBA book and laptop"
                  width={1280}
                  height={1280}
                  className="absolute right-0 top-2 h-auto w-[350px] sm:w-[405px] md:w-[490px] lg:-right-6 lg:-top-6 lg:w-[560px]"
                  priority
                />

                <aside className="note absolute right-0 top-0 z-20 -translate-x-[80px] translate-y-[50px] rotate-[4deg] px-3 py-2 md:right-3 md:top-1 lg:-right-2 lg:top-1">
                  <p>CURRENT STATUS</p>
                  <p className="mono mt-1 text-base">STREAK: 42 DAYS</p>
                </aside>

                <div className="brutal-panel absolute bottom-0 left-0 z-20 translate-x-[70px] -translate-y-[50px] rotate-[8deg] bg-cat-white px-3 py-2 md:bottom-2 md:left-5 lg:-bottom-1 lg:left-2">
                  <p className="mono text-[10px] font-bold uppercase text-rose-500">
                    New Achievement Unlocked
                  </p>
                  <p className="text-sm font-semibold">Master of Data Interpretation</p>
                </div>
              </div>
            </div>
          </PageContainer>
        </section>

        <section className="grid-section bg-cat-yellow py-14 md:py-16">
          <PageContainer className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <h2 className="text-4xl font-black md:text-6xl">Grind Smarter, Not Harder.</h2>
              <p className="text-lg text-zinc-800 md:text-xl">
                Traditional coaching is obsolete. Our vector-based learning engine
                adapts to your weaknesses instantly.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <article key={feature.title} className="brutal-card p-7">
                  <div
                    className={`mb-6 flex h-10 w-10 items-center justify-center text-sm font-black text-white ${feature.accent}`}
                  >
                    []
                  </div>
                  <h3 className="text-[2rem] font-black">{feature.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-zinc-700">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="py-16 md:py-20">
          <PageContainer className="space-y-10">
            <header className="text-center">
              <h2 className="text-5xl font-black md:text-6xl">Adored by Toppers.</h2>
              <p className="mt-2 text-xl text-zinc-700">
                Do not take our word for it. Listen to the 99 percentilers.
              </p>
            </header>
            <div className="grid gap-6 lg:grid-cols-2">
              {testimonials.map((item) => (
                <article key={item.author} className="brutal-card p-8">
                  <p className="text-2xl leading-relaxed text-zinc-800 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className={`h-10 w-10 border-2 border-cat-black ${item.accent}`} />
                    <div>
                      <p className="font-bold">{item.author}</p>
                      <p className="mono text-xs uppercase text-zinc-600">{item.meta}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>

        <section className="border-t-[3px] border-cat-black py-16 md:py-20">
          <PageContainer>
            <div className="brutal-shell mx-auto max-w-5xl px-6 py-12 text-center md:px-10">
              <h2 className="text-5xl font-black md:text-6xl">Ready to Start Your Quest?</h2>
              <p className="mx-auto mt-3 max-w-3xl text-lg leading-relaxed text-zinc-700 md:text-xl">
                Join 15,000+ future leaders preparing for the toughest MBA entrance
                exam in the country.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button type="button" className="brutal-button btn-yellow">
                  Get Started for Free
                </button>
                <button type="button" className="brutal-button btn-white">
                  View Syllabus
                </button>
              </div>
            </div>
          </PageContainer>
        </section>
      </main>

      <footer className="border-t-[3px] border-cat-black bg-cat-black py-14 text-cat-white">
        <PageContainer className="space-y-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="brutal-panel flex h-8 w-8 items-center justify-center bg-cat-yellow text-xs font-black text-cat-black">
                  %
                </div>
                <p className="text-2xl font-black">CATapult.</p>
              </div>
              <p className="mt-4 max-w-sm text-base text-zinc-300">
                Building the next generation of business leaders through gamified
                education.
              </p>
            </div>
            <div>
              <p className="mb-3 text-base font-black uppercase tracking-wider text-cat-yellow">
                Platform
              </p>
              <ul className="space-y-2 text-base text-zinc-300">
                <li>Quests</li>
                <li>Mock Exams</li>
                <li>Live Classes</li>
                <li>Pricing</li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-base font-black uppercase tracking-wider text-cat-yellow">
                Company
              </p>
              <ul className="space-y-2 text-base text-zinc-300">
                <li>About Us</li>
                <li>Careers</li>
                <li>Blog</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-700 pt-5 text-xs text-zinc-400">
            <p>2023 CATapult Education Inc. All rights reserved.</p>
          </div>
        </PageContainer>
      </footer>
    </div>
  );
}
