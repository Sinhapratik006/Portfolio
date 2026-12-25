import { IconUsers, IconTrendingUp, IconRocket, IconPlane } from "@tabler/icons-react";

// Public numbers from my own products. Each returns only a number, never customer data.
// ApiTradeX: verified users (server/src/routes/public.tsx in the Survixo repo).
const APITRADEX_USERS_URL =
  process.env.APITRADEX_USERS_URL ?? "https://www.apitradex.com/api/stats/users";
// CrawlSite: MRR in USD from active Dodo subscriptions (src/app/api/stats/mrr in the CrawlSite repo).
const CRAWLSITE_MRR_URL = process.env.CRAWLSITE_MRR_URL ?? "https://CrawlSite.vercel.app/api/stats/mrr";

// Reads one number from a stats endpoint, refreshed at most once an hour.
const liveNumber = (url, field) => async () => {
  const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) return null;
  const value = (await res.json())[field];
  return Number.isFinite(value) ? value : null;
};

// Edit this list as your goals change.
// progress: optional. `current` is the number shown, or the fallback when `live` is set.
//           `milestones` splits the bar into equal steps; the last one is the goal.
// live:     optional. Loads the real number from the server.
const goals = [
  {
    title: "Get ApiTradeX to 10,000 users",
    Icon: IconUsers,
    progress: { current: 0, milestones: [100, 500, 1000, 5000, 10000], unit: "users" },
    live: liveNumber(APITRADEX_USERS_URL, "users"),
  },
  {
    title: "Get CrawlSite.si to $10k MRR",
    Icon: IconTrendingUp,
    progress: { current: 0, milestones: [500, 1000, 2500, 5000, 10000], prefix: "$", unit: "MRR" },
    live: liveNumber(CRAWLSITE_MRR_URL, "mrr"),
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
// 1000 -> "1k", 2500 -> "2.5k", 500 -> "500"
const short = (n) => (n >= 1000 ? `${n / 1000}k` : String(n));

const ProgressBar = ({ title, current, milestones, prefix = "", unit }) => {
  const goal = milestones[milestones.length - 1];
  const next = milestones.find((m) => current < m);
  const money = (n) => `${prefix}${format(n)}`;

  return (
    <div className="mt-3">
      <div className="mb-1.5 flex justify-between gap-2 text-xs text-base-content/60">
        <span>
          {next ? (
            <>
              Next: <b className="text-base-content">{money(next)}</b> {unit} · {money(current)} so far
            </>
          ) : (
            <b className="text-base-content">Goal reached! {money(current)} {unit}</b>
          )}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={current}
        aria-valuetext={`${money(current)} ${unit}${next ? `, next milestone ${money(next)}` : ", goal reached"}`}
        className="flex gap-1"
      >
        {milestones.map((m, i) => {
          // Each step fills from the previous milestone up to this one.
          const from = milestones[i - 1] ?? 0;
          const fill = Math.min(1, Math.max(0, (current - from) / (m - from)));
          return (
            <div key={m} className="flex-1">
              <div className="goal-bar h-2 overflow-hidden rounded-full bg-base-content/10">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-700"
                  style={{ width: `${fill * 100}%` }}
                />
              </div>
              <span
                aria-hidden="true"
                className={`mt-1 block text-right text-[10px] ${current >= m ? "font-semibold text-base-content" : "text-base-content/50"}`}
              >
                {prefix}
                {short(m)}
              </span>
            </div>
          );
        })}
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
