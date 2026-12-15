import { createFileRoute, Link } from "@tanstack/react-router";
import type { IconType } from "react-icons";
import { FaAws, FaDocker, FaJs, FaPython, FaReact } from "react-icons/fa6";
import { SiDjango, SiPostgresql, SiRedis } from "react-icons/si";

import { ContactForm } from "@/components/portfolio/ContactForm";
import { PageHero } from "@/components/portfolio/PageHero";
import { ProjectPreview } from "@/components/portfolio/ProjectPreview";
import { assets, projects } from "@/lib/portfolio-data";

const homeSkills: { name: string; icon: IconType; color: string }[] = [
  { name: "Python", icon: FaPython, color: "text-tech-blue" },
  { name: "Django", icon: SiDjango, color: "text-tech-green" },
  { name: "React", icon: FaReact, color: "text-tech-blue" },
  { name: "JavaScript", icon: FaJs, color: "text-tech-yellow" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-tech-blue" },
  { name: "AWS", icon: FaAws, color: "text-gold-dark" },
  { name: "Docker", icon: FaDocker, color: "text-tech-blue" },
  { name: "Redis", icon: SiRedis, color: "text-destructive" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nazim Husain | Full-Stack & Automation Engineer" },
      { name: "description", content: "Nazim Husain's portfolio: full-stack development, Django, React, network automation, cloud, and machine learning." },
      { property: "og:title", content: "Nazim Husain | Full-Stack & Automation Engineer" },
      { property: "og:description", content: "Explore Nazim Husain's software projects, technical skills, and professional experience." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.hero },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <PageHero title="Welcome to My Portfolio!" image={assets.hero} imageAlt="Full-stack development illustration" titleSize="large">
        <p className="my-6 lg:my-10 lg:text-xl">
          Hello there! I'm Nazim Husain, a passionate <strong className="uppercase">Full-Stack & Automation Engineer</strong> focused on scalable, reliable web applications.
        </p>
        <p className="my-6 lg:my-10 lg:text-xl">
          With almost five years of experience across Django, Django REST Framework, and React, I build network automation platforms, REST APIs, and data-driven dashboards. Explore my work or contact me to discuss your next project.
        </p>
        <div className="mt-4 flex flex-wrap gap-6">
          <Link to="/contact" className="rounded-md bg-purple px-4 py-2 font-rubik text-lg transition-colors hover:bg-purple-dark lg:text-xl">
            contact me
          </Link>
          <Link to="/about" className="rounded-md bg-purple px-4 py-2 font-rubik text-lg transition-colors hover:bg-purple-dark lg:text-xl">
            Learn More ↓
          </Link>
        </div>
      </PageHero>

      <section className="bg-surface py-6">
        <div className="mx-auto my-12 max-w-7xl">
          <div className="px-6 py-2">
            <h2 className="font-rubik text-3xl font-medium lg:text-5xl">Skills and Technologies:</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 px-6 py-2 lg:grid-cols-3">
            <p className="font-rubik text-xl lg:col-span-2">
              A comprehensive overview of the technologies I use to build scalable full-stack systems, reliable REST APIs, network automation platforms, and data-driven applications.
            </p>
            <div className="flex items-center justify-center lg:justify-end">
              <Link to="/skills" className="rounded-md bg-purple-light px-4 py-1.5 font-montserrat text-on-dark transition-colors hover:bg-purple-dark">
                View All Skills
              </Link>
            </div>
          </div>
          <div className="my-4 grid grid-cols-2 gap-2 px-6 text-center lg:grid-cols-4">
            {homeSkills.map(({ name, icon: Icon, color }) => (
              <div key={name} className="interactive-card cursor-pointer p-4">
                <div className="flex justify-center">
                  <Icon aria-hidden="true" className={`text-6xl lg:text-8xl ${color}`} />
                </div>
                <h3 className="my-2 font-montserrat text-2xl font-bold lg:text-3xl">{name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-purple px-8 py-8">
        <h2 className="mb-12 py-4 font-rubik text-3xl font-bold text-gold lg:text-5xl">My Latest Works</h2>
        <div className="grid grid-cols-1 items-center gap-8 pb-8 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => <ProjectPreview key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="mx-auto my-8 max-w-7xl">
        <h2 className="my-8 px-4 py-2 text-center font-rubik text-xl font-medium lg:text-3xl">
          Maximize Your Business's Capabilities through My Dynamic Web Solutions. Embrace Transformational Web Solutions to Skyrocket Your Business's Success!
        </h2>
        <div className="grid grid-cols-1 gap-6 px-6 py-2 md:grid-cols-2">
          <div className="flex items-center justify-center">
            <img alt="Web solutions illustration" className="w-3/4" src={assets.web} />
          </div>
          <div>
            <h2 className="mb-4 bg-surface text-center font-rubik text-xl font-medium lg:text-3xl">Contact Me</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
