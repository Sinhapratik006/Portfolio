import { IconUsers, IconTrendingUp, IconRocket, IconPlane } from "@tabler/icons-react";

// ApiTradeX's public count of verified users (server/src/routes/public.tsx in that repo).
const APITRADEX_USERS_URL =
  process.env.APITRADEX_USERS_URL ?? "https://www.apitradex.com/api/stats/users";

// Edit this list as your goals change.
// progress: optional. `current` is the number shown, or the fallback when `live` is set.
// live:     optional. Loads the real number from the server, refreshed at most once an hour.
const goals = [
  {
    title: "Get ApiTradeX to 10,000 users",
    Icon: IconUsers,
    progress: { current: 0, target: 10000, unit: "users" },
    live: async () => {
      const res = await fetch(APITRADEX_USERS_URL, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const { users } = await res.json();
      return Number.isFinite(users) ? users : null;
    },
  },
  {
    title: "Get CrawlSite.si to $10k MRR",
    Icon: IconTrendingUp,
    progress: { current: 0, target: 10000, prefix: "$", unit: "MRR" },
  },
  { title: "Launch 5 new SaaS products", Icon: IconRocket },
  { title: "Take 1 international trip", Icon: IconPlane },
];

// Real numbers where a goal has a live source; the number in the list if it fails.
async function withLiveProgress(goal) {
  if (!goal.live) return goal;
  try {
    const current = await goal.live();
    if (current === null) return goal;
    return { ...goal, progress: { ...goal.progress, current } };
  } catch {
    return goal;
  }
}

const format = (n) => n.toLocaleString("en-US");

const ProgressBar = ({ title, current, target, prefix = "", unit }) => {
  const percent = Math.min(100, Math.round((current / target) * 100));
  return (
    <div className="mt-3">
      <div className="mb-1.5 flex justify-between gap-2 text-xs text-base-content/60">
        <span>
          {prefix}
          {format(current)} / {prefix}
          {format(target)} {unit}
        </span>
        <span>{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={current}
        aria-valuetext={`${prefix}${format(current)} of ${prefix}${format(target)} ${unit}`}
        className="goal-bar h-2 overflow-hidden rounded-full bg-base-content/10"
      >
        <div className="h-full rounded-full bg-primary transition-[width] duration-700" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

const Goals = async () => {
  const items = await Promise.all(goals.map(withLiveProgress));

  return (
    <section id="goals" className="scroll-mt-20 py-12">
      <h2 className="mb-8 text-3xl font-bold">2027 Goals</h2>
      <ol className="grid gap-4 sm:grid-cols-2">
        {items.map(({ title, Icon, progress }, i) => (
          <li
            key={title}
            className="flex items-start gap-4 rounded-box border border-base-300 bg-base-100 p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-field bg-primary text-primary-content">
              <Icon size={20} stroke={1.8} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-base-content/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="block font-semibold">{title}</span>
              {progress && <ProgressBar title={title} {...progress} />}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Goals;
