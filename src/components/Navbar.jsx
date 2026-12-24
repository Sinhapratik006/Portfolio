import ThemeSwitcher from "./ThemeSwitcher";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#goals", label: "Goals" },
  { href: "#skills", label: "Skills" },
  { href: "#github", label: "GitHub" },
];

const Navbar = () => {
  return (
    <nav className="site-nav sticky top-0 z-50 w-full border-b border-base-300 bg-base-200/80 backdrop-blur">
      <div className="site-container mx-auto flex h-16 items-center justify-between gap-4 px-6">
        <div className="flex min-w-0 items-center gap-5 overflow-x-auto text-sm sm:gap-7 sm:text-base">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link whitespace-nowrap text-base-content/60 transition-colors hover:text-base-content"
            >
              {l.label}
            </a>
          ))}
        </div>

        <ThemeSwitcher />
      </div>
    </nav>
  );
};

export default Navbar;
