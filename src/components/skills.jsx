import TechBadge from "./TechBadge";

// Edit these lists to match your skills.
const groups = [
  { name: "Languages", items: ["TypeScript","JavaScript", "Python", "HTML", "CSS"] },
  { name: "Frameworks & Libraries", items: ["Next.js","React", "Node.js","Express","Tailwind CSS", "daisyUI", ] },
  { name: "Tools", items: ["Git", "GitHub", "Postman","VS Code", "Vite"] },
];

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-20 py-12">
      <h2 className="mb-8 text-3xl font-bold">Skills</h2>
      <div className="space-y-6">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-base-content/50">
              {g.name}
            </h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <TechBadge key={s} name={s} size="lg" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
