export function MissionSkeletonRows() {
  return (
    <div className="mt-4 space-y-3" aria-hidden>
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="brutal-panel surface-static flex items-center justify-between gap-2 px-3 py-2.5"
        >
          <div className="flex items-center gap-3">
            <div className="skeleton-block h-6 w-6 border-[3px] border-cat-black" />
            <div className="space-y-2">
              <div className="skeleton-block h-4 w-52 border-[2px] border-zinc-400" />
              <div className="skeleton-block h-3 w-36 border-[2px] border-zinc-300" />
            </div>
          </div>
          <div className="skeleton-block h-8 w-20 border-[2px] border-zinc-400" />
        </div>
      ))}
    </div>
  );
}
