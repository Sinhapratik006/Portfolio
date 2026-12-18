import Image from "next/image";
import { IconMail, IconBrandGithub, IconBrandX, IconFileText } from "@tabler/icons-react";

const Hero = () => {
  return (
    <section id="home" className="hero-section scroll-mt-20 pt-8 pb-12">
      {/* Banner */}
      {/* Shaped like the image (735 × 242) so the whole picture shows */}
      <div className="hero-banner relative aspect-735/242 w-full overflow-hidden rounded-box border border-base-300">
        <Image
          alt=""
          src="/icons/p3.jpeg"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1088px"
          className="object-cover"
        />
      </div>

      {/* Only the photo overlaps the banner; the name sits below it */}
      <div className="hero-intro px-4">
        <Image
          alt="Pratik Sinha"
          src="/icons/p2.jpg"
          width={96}
          height={96}
          priority
          className="hero-photo relative -mt-12 block h-24 w-24 rounded-full object-cover ring-4 ring-base-200"
        />
        <div className="mt-4">
          <h1 className="mb-2 text-4xl font-bold">Pratik Sinha</h1>
          {/* The tagline fades out and "Full Stack Developer" fades in to replace it */}
          <p className="tagline grid text-xl text-base-content/70">
            <span className="tagline-out col-start-1 row-start-1" aria-hidden="true">
              I code and build cool stuff!
            </span>
            <span className="tagline-in col-start-1 row-start-1">Full Stack Developer</span>
          </p>
        </div>
      </div>

      <div className="hero-actions mt-8 flex flex-wrap gap-3">
        <a href="mailto:sinhapratik0004@gmail.com" className="btn btn-primary btn-sm">
          <IconMail size={18} stroke={1.6} /> Get in touch
        </a>
        <a
          href="https://github.com/Sinhapratik006"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm"
        >
          <IconBrandGithub size={18} stroke={1.6} /> GitHub
        </a>
        <a
          href="https://x.com/PratikSinhatwt"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm"
        >
          <IconBrandX size={18} stroke={1.6} /> X
        </a>
        <a
          href="https://drive.google.com/file/d/1_SRYnTXJTzxYsjtTlTzQOFHijchJUMtr/view?usp=drive_link"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline btn-sm"
        >
          <IconFileText size={18} stroke={1.6} /> Resume
        </a>
      </div>
    </section>
  );
};

export default Hero;
