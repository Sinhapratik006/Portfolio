import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/about";
import Exp from "@/components/Exp";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Footer from "@/components/Footer";
import GitHubActivity from "@/components/GitHubActivity";

export default function Home() {
  return (
    <div className="min-h-screen bg-base-300 text-base-content">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6">
        <Hero />
        <About />
        <Projects />
        <Exp />
        <Skills />
        <GitHubActivity />
      </main>
      <Footer />
    </div>
  );
}
