import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/about";
import Exp from "@/components/Exp";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Goals from "@/components/Goals";
import Snowfall from "@/components/Snowfall";
import Footer from "@/components/Footer";
import GitHubActivity from "@/components/GitHubActivity";

export default function Home() {
  return (
    <div className="site-shell min-h-screen bg-base-300 text-base-content">
      <Snowfall />
      <Navbar />
      <main className="site-container mx-auto px-6">
        <Hero />
        <About />
        <Projects />
        <Exp />
        <Goals />
        <Skills />
        <GitHubActivity />
      </main>
      <Footer />
    </div>
  );
}
