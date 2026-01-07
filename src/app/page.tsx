import HomeHero from "./components/HomeHero";
import HomeProjects from "./components/HomeProjects";
import HomeBlogs from "./components/HomeBlogs";
import CTASection from "./components/CTASection";
import HomeWorkExperience from "./components/HomeWorkExperience";
import HomeTechOrbit from "./components/HomeTechOrbit";
import HomeAvatar from "./components/HomeAvatar";
import FeaturedProjectsSlider from "./components/FeaturedProjectsSlider";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <HomeAvatar />
      <HomeHero />
      <FeaturedProjectsSlider projects={projects} />

      <HomeWorkExperience />

      <HomeTechOrbit />

      <HomeProjects />
      <HomeBlogs />
      <CTASection />
    </>
  );
}
