import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Hackathons from "@/components/Hackathons";
import About from "@/components/About";
import Contact from "@/components/Contact";
import ProjectModal from "@/components/ProjectModal";
import ResumeModal from "@/components/ResumeModal";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Hackathons />
        <About />
        <Contact />
      </main>
      <ProjectModal />
      <ResumeModal />
      <Loader />
      <div className="grain" aria-hidden />
    </>
  );
}
