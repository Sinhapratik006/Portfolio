import { IconUsers, IconTrendingUp, IconRocket, IconPlane } from "@tabler/icons-react";

// Edit this list as your goals change.
const goals = [
  { title: "Get ApiTradeX to 10,000 users", Icon: IconUsers },
  { title: "Get CrawlSite.si to $10k MRR", Icon: IconTrendingUp },
  { title: "Launch 5 new SaaS products", Icon: IconRocket },
  { title: "Take 1 international trip", Icon: IconPlane },
];

const Goals = () => {
  return (
    <section id="goals" className="scroll-mt-20 py-12">
      <h2 className="mb-8 text-3xl font-bold">2027 Goals</h2>
      <ol className="grid gap-4 sm:grid-cols-2">
        {goals.map(({ title, Icon }, i) => (
          <li
            key={title}
            className="flex items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-field bg-primary text-primary-content">
              <Icon size={20} stroke={1.8} aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block text-xs font-semibold text-base-content/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="block font-semibold">{title}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Goals;
