import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/portfolio/PageHero";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { assets, education, experiences } from "@/lib/portfolio-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nazim Husain | Experience & Education" },
      { name: "description", content: "Nazim Husain's professional experience at Bharti Airtel and Avi Root Info Solutions, plus education and achievements." },
      { property: "og:title", content: "About Nazim Husain" },
      { property: "og:description", content: "Full-stack and automation engineering experience, projects, and education." },
      { property: "og:type", content: "profile" },
      { property: "og:image", content: assets.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.hero },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        title={<>As a <strong className="text-gold">Full-Stack & Automation Engineer</strong>, my goal is to translate business requirements into reliable, production-grade software and user-centric experiences.</>}
        image={assets.hero}
        imageAlt="Software development illustration"
        titleSize="prose"
      >
        <p className="mt-5 lg:text-xl">
          If you're looking for a dedicated engineer to build scalable full-stack systems, REST APIs, automation platforms, or data-driven dashboards, I would love to connect and discuss how we can work together.
        </p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <SectionHeading>Work experience</SectionHeading>
        <p className="mb-10 text-xl font-medium">
          Total Experience = <strong className="text-job">5 +</strong> Years as a Full-Stack & Automation Engineer.
        </p>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {experiences.map((experience) => (
            <article key={experience.company}>
              <span className="font-rubik text-5xl font-bold text-number">{experience.number}</span>
              <h3 className="mt-1 font-rubik text-2xl font-bold">{experience.company}</h3>
              <p className="mt-3 text-xl"><strong>Job Title: </strong><span className="font-medium text-job">{experience.role}</span></p>
              <p className="my-3 text-lg font-bold">{experience.period}</p>
              {experience.projects.map((project) => (
                <section key={project.id} id={project.id} className="mt-7 scroll-mt-24">
                  <h4 className="mb-3 font-rubik text-xl font-semibold text-purple-dark">{project.name}</h4>
                  <ul className="list-disc space-y-2 pl-6 font-montserrat leading-relaxed">
                    {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </section>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-4">
        <SectionHeading>Educational Details</SectionHeading>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree}>
              <span className="font-rubik text-5xl font-bold text-number">{item.number}</span>
              <h3 className="mt-1 font-rubik text-2xl font-bold">{item.school}</h3>
              <p className="mt-4 text-xl"><strong>Degree: </strong><span className="font-medium text-job">{item.degree}</span></p>
              <p className="mt-2 text-lg font-bold">{item.period}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-md bg-surface p-6">
          <h3 className="font-rubik text-2xl font-semibold">Additional Information</h3>
          <p className="mt-3 font-montserrat text-lg"><strong>Languages:</strong> English, Hindi</p>
        </div>
      </section>
    </>
  );
}
