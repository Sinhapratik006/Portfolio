"use client";

// Logos come from the Devicon CDN (https://devicon.dev).
// To add a technology: add "name in lowercase": "devicon-folder/file.svg".
const ICONS = {
  javascript: "javascript/javascript-original.svg",
  typescript: "typescript/typescript-original.svg",
  python: "python/python-original.svg",
  "c++": "cplusplus/cplusplus-original.svg",
  c: "c/c-original.svg",
  java: "java/java-original.svg",
  html: "html5/html5-original.svg",
  css: "css3/css3-original.svg",
  react: "react/react-original.svg",
  "next.js": "nextjs/nextjs-original.svg",
  tailwind: "tailwindcss/tailwindcss-original.svg",
  tailwindcss: "tailwindcss/tailwindcss-original.svg",
  postman: "postman/postman-original.svg",
  "tailwind css": "tailwindcss/tailwindcss-original.svg",
  "node.js": "nodejs/nodejs-original.svg",
  express: "express/express-original.svg",
  postgresql: "postgresql/postgresql-original.svg",
  mongodb: "mongodb/mongodb-original.svg",
  mysql: "mysql/mysql-original.svg",
  docker: "docker/docker-original.svg",
  git: "git/git-original.svg",
  github: "github/github-original.svg",
  "vs code": "vscode/vscode-original.svg",
  vite: "vitejs/vitejs-original.svg",
};

// Logos that are black and would vanish on the dark theme.
const INVERT_IN_DARK = new Set(["github", "next.js", "express"]);

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";

const TechBadge = ({ name, size = "sm" }) => {
  const key = name.toLowerCase();
  const icon = ICONS[key];
  const iconSize = size === "lg" ? "h-5 w-5" : "h-4 w-4";

  return (
    <span
      className={`badge ${size === "lg" ? "badge-lg" : "badge-md"} gap-1.5 border-base-300 bg-base-100`}
    >
      {icon && (
        // External image with a fallback, so a plain <img> is used on purpose.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={CDN + icon}
          alt=""
          loading="lazy"
          className={`${iconSize} ${INVERT_IN_DARK.has(key) ? "in-data-[theme=dark]:invert" : ""}`}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
      {name}
    </span>
  );
};

export default TechBadge;
