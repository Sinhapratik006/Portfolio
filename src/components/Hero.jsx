import Image from "next/image";
import { IconMail, IconBrandGithub, IconBrandX } from "@tabler/icons-react";

const Hero = () => {
  return (
    <section id="home" className="scroll-mt-20 pt-8 pb-12">
      {/* Banner */}
      {/* Shaped like the image (735 × 242) so the whole picture shows */}
      <div className="relative aspect-735/242 w-full overflow-hidden rounded-box border border-base-300">
        <Image
          alt=""
          src="/icons/p3.jpeg"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
        />
      </div>

      {/* Only the photo overlaps the banner; the name sits below it */}
      <div className="px-4">
        <Image
          alt="Pratik Sinha"
          src="/icons/p2.jpg"
          width={96}
          height={96}
          priority
          className="relative -mt-12 block h-24 w-24 rounded-full object-cover ring-4 ring-base-200"
        />
        <div className="mt-4">
          <h1 className="mb-2 text-4xl font-bold">Pratik Sinha</h1>
          <p className="text-xl text-base-content/70">I code and build cool stuff!</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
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
      </div>
    </section>
  );
};

export default Hero;
