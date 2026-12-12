import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata = {
  title: "Pratik Sinha",
  description: "Pratik Sinha — developer portfolio. I code and build cool stuff!",
};

// Sets the saved (or system) theme before the page paints, so there is no flash.
const themeScript = `
try {
  var t = localStorage.getItem("theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
