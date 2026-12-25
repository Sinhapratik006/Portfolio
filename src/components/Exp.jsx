// Replace these entries with your real experience.
const experience = [
  {
    role: "Co-founder",
    company: "ApiTradeX",
    period: "Dec 2026 — Present",
    points: [
      "Built the whole product from scratch.",
      "",
    ],
  },
  {
    role: "Co-founder",
    company: "Redsheel",
    period: " May 2025 — Present",
    points: [
      "Led the development of the core platform.",
      "Improved user engagement by 40%.",
    ],
  },
];

const Exp = () => {
  return (
    <section id="experience" className="scroll-mt-20 py-12">
      <h2 className="mb-8 text-3xl font-bold">Experience</h2>
      <ol className="relative space-y-8 border-l border-base-300 pl-6">
        {experience.map((e) => (
          <li key={e.role + e.company} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">
                {e.role} <span className="text-base-content/60">· {e.company}</span>
              </h3>
              <span className="text-sm text-base-content/50">{e.period}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-base-content/75">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Exp;
