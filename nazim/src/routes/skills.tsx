import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/portfolio/PageHero";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { assets, skillCategories } from "@/lib/portfolio-data";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Technical Skills | Nazim Husain" },
      { name: "description", content: "Nazim Husain's skills in Python, Django, React, AWS, Docker, automation, databases, data analysis, and machine learning." },
      { property: "og:title", content: "Nazim Husain's Technical Skills" },
      { property: "og:description", content: "Full-stack, backend, cloud, network automation, data, and machine learning expertise." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.skills },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.skills },
    ],
  }),
  component: Skills,
});

function Skills() {
  return (
    <>
      <PageHero title="Full-Stack & Automation Engineer: Building Reliable Digital Solutions" image={assets.skills} imageAlt="Programming skills illustration" titleSize="medium">
        <p className="mt-5 lg:text-xl">
          I create scalable web solutions using Python, Django, React, SQL, AWS, and asynchronous task processing. I am passionate about network automation, efficient APIs, and software that delivers measurable operational improvements.
        </p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-6 py-12">
        {skillCategories.map((category) => (
          <section key={category.id} className="mb-12 last:mb-0">
            <SectionHeading id={category.id}>{category.title}</SectionHeading>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {category.skills.map((skill) => (
                <article key={skill.name} className="rounded-md bg-skill-card p-4 shadow-sm">
                  <h3 className="font-rubik text-xl font-semibold">{skill.name}</h3>
                  <p className="mt-2 font-montserrat text-sm leading-relaxed">{skill.description}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
