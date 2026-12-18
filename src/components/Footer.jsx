import { IconBrandX, IconBrandLinkedin, IconBrandGithub, IconBrandYoutube, IconMail } from "@tabler/icons-react";

const socials = [
  { href: "https://x.com/PratikSinhatwt", label: "X", Icon: IconBrandX },
  { href: "https://www.linkedin.com/in/pratik-sinha-803b09340/", label: "LinkedIn", Icon: IconBrandLinkedin },
  { href: "https://github.com/Sinhapratik006", label: "GitHub", Icon: IconBrandGithub },
  { href: "https://youtube.com/@you", label: "YouTube", Icon: IconBrandYoutube },
  { href: "mailto:sinhapratik0004@gmail.com", label: "Email", Icon: IconMail },
];

const Footer = () => {
  return (
    <footer className="site-footer mt-12 border-t border-base-300 bg-base-200">
      <div className="site-container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-base-content/60">© {new Date().getFullYear()} Pratik Sinha</p>
        <nav className="flex gap-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="text-base-content/60 transition-colors hover:text-base-content"
            >
              <Icon size={22} stroke={1.5} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
