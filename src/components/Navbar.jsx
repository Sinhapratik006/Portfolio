"use client";

import { Moon, Sun } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#github", label: "GitHub" },
];

// The starting theme is set by the script in app/layout.jsx.
const toggleTheme = () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
};

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-base-300 bg-base-200/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
        <div className="flex items-center gap-5 overflow-x-auto text-sm sm:gap-7 sm:text-base">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-base-content/60 transition-colors hover:text-base-content"
            >
              {l.label}
            </a>
          ))}
        </div>

        <button className="btn btn-ghost btn-circle btn-sm" aria-label="Toggle theme" onClick={toggleTheme}>
          {/* CSS shows the right icon for the current theme */}
          <Moon size={19} strokeWidth={1.7} className="in-data-[theme=dark]:hidden" />
          <Sun size={19} strokeWidth={1.7} className="hidden in-data-[theme=dark]:block" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
