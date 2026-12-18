import { IconBrandGithub, IconFlame, IconTrophy, IconCalendarStats } from "@tabler/icons-react";

const USERNAME = "Sinhapratik006";

// Public contribution data (no token needed): https://github.com/grubersjoe/github-contributions-api
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

// GitHub's own green scale, from 1 (a little) to 4 (a lot). Level 0 uses the theme colour.
const LEVEL_COLORS = ["", "#9be9a8", "#40c463", "#30a14e", "#216e39"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

async function getContributions() {
  try {
    // Cached on the server and refreshed at most once an hour.
    const res = await fetch(API, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    return data.contributions?.length ? data : null;
  } catch {
    return null;
  }
}

function getStreaks(days) {
  // Current streak: count back from the latest day. If nothing has been
  // committed yet today, the streak is still alive, so start from yesterday.
  let i = days.length - 1;
  if (days[i]?.count === 0) i--;
  let current = 0;
  while (i >= 0 && days[i].count > 0) {
    current++;
    i--;
  }

  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  return { current, longest };
}

// Split days into week columns (Sunday first), padding the first week if needed.
function toWeeks(days) {
  const firstDay = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const padded = [...Array(firstDay).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));
  return weeks;
}

// A month label above each week whose first day is in a new month.
function getMonthLabels(weeks) {
  const monthOf = (week) => new Date(week.find(Boolean).date + "T00:00:00Z").getUTCMonth();
  return weeks.map((week, i) => {
    if (i === 0) return ""; // the first column is usually a partial month
    const month = monthOf(week);
    return month === monthOf(weeks[i - 1]) ? "" : MONTHS[month];
  });
}

const formatDate = (date) =>
  new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const Stat = ({ icon: Icon, value, label, accent }) => (
  <div className="rounded-box border border-base-300 bg-base-100 p-4">
    <div className={`flex items-center gap-2 ${accent}`}>
      <Icon size={20} stroke={1.8} />
      <span className="text-2xl font-bold text-base-content">{value}</span>
    </div>
    <p className="mt-1 text-sm text-base-content/60">{label}</p>
  </div>
);

const GitHubActivity = async () => {
  const data = await getContributions();

  return (
    <section id="github" className="scroll-mt-20 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h2 className="text-3xl font-bold">GitHub Activity</h2>
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost btn-sm"
        >
          <IconBrandGithub size={18} /> @{USERNAME}
        </a>
      </div>

      {!data ? (
        <p className="text-base-content/60">
          Couldn&apos;t load GitHub activity right now —{" "}
          <a className="link" href={`https://github.com/${USERNAME}`} target="_blank" rel="noreferrer">
            see it on GitHub
          </a>
          .
        </p>
      ) : (
        <Calendar data={data} />
      )}
    </section>
  );
};

const Calendar = ({ data }) => {
  const days = data.contributions;
  const { current, longest } = getStreaks(days);
  const weeks = toWeeks(days);

  const monthLabels = getMonthLabels(weeks);

  return (
    <>
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat
          icon={IconFlame}
          value={`${current} ${current === 1 ? "day" : "days"}`}
          label="Current streak"
          accent="text-orange-500"
        />
        <Stat
          icon={IconTrophy}
          value={`${longest} ${longest === 1 ? "day" : "days"}`}
          label="Longest streak"
          accent="text-yellow-500"
        />
        <Stat
          icon={IconCalendarStats}
          value={data.total.lastYear}
          label="Contributions this year"
          accent="text-green-500"
        />
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-4">
        <div className="overflow-x-auto">
          <div className="inline-flex flex-col gap-1">
            <div className="flex gap-0.75 text-[10px] text-base-content/50">
              {monthLabels.map((m, i) => (
                <span key={i} className="w-2.5 overflow-visible whitespace-nowrap">
                  {m}
                </span>
              ))}
            </div>
            <div className="flex gap-0.75">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-0.75">
                  {week.map((day, di) =>
                    day ? (
                      <span
                        key={day.date}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                        className={`h-2.5 w-2.5 rounded-xs ${day.level === 0 ? "calendar-empty" : ""}`}
                        style={day.level ? { backgroundColor: LEVEL_COLORS[day.level] } : undefined}
                      />
                    ) : (
                      <span key={`pad-${di}`} className="h-2.5 w-2.5" />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end gap-1 text-xs text-base-content/50">
          Less
          <span className="h-2.5 w-2.5 rounded-xs calendar-empty" />
          {LEVEL_COLORS.slice(1).map((c) => (
            <span key={c} className="h-2.5 w-2.5 rounded-xs" style={{ backgroundColor: c }} />
          ))}
          More
        </div>
      </div>
    </>
  );
};

export default GitHubActivity;
