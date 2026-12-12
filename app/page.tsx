import HomeAbout from "./_components/home-about";
import LaptopSection from "./_components/laptop-section";
import ProjectsSection from "./_components/projects-section";
import ExperienceSection from "./_components/experience-section";
import ContactForm from "./_components/contact-form";
import SiteHeader from "./_components/site-header";
import FooterSection from "./_components/footer-section";
import { getProjects, type Project } from "./_actions/projects";

export default async function Home() {
  const response = await getProjects();
  const projects: Project[] = response.success && response.data ? response.data : [];

  return (
    <>
      <SiteHeader />
      <main id="main" className="relative w-full overflow-x-clip bg-ink">
        <HomeAbout />
        <LaptopSection />
        <ProjectsSection projects={projects} />
        <ExperienceSection />
        <ContactForm />
      </main>
      <FooterSection />
    </>
  );
}
