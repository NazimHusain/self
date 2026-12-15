import { createFileRoute } from "@tanstack/react-router";
import { FaDownload, FaEnvelope, FaLocationDot, FaPhone } from "react-icons/fa6";

import { ContactForm } from "@/components/portfolio/ContactForm";
import { PageHero } from "@/components/portfolio/PageHero";
import { assets, profile } from "@/lib/portfolio-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nazim Husain | Software Developer" },
      { name: "description", content: "Contact Nazim Husain for full-stack development, Django, React, backend, automation, and cloud opportunities." },
      { property: "og:title", content: "Contact Nazim Husain" },
      { property: "og:description", content: "Start a conversation about your next full-stack or automation project." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: assets.contact },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: assets.contact },
    ],
  }),
  component: Contact,
});

function Contact() {
  const focusForm = () => {
    const input = document.getElementById("direct-name");
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
    input?.focus({ preventScroll: true });
  };

  return (
    <>
      <PageHero title="Reach Out and Let's Build Together!" image={assets.contact} imageAlt="Contact conversation illustration" titleSize="small">
        <p className="mt-4 lg:text-xl">
          If you're looking for a dedicated full-stack and automation engineer to bring your software projects to life, I would love to connect and discuss how we can create something remarkable.
        </p>
        <p className="mt-4 lg:text-xl">
          Whether you need a web application, backend APIs, network automation, or expert advice, drop me a message by phone or email and let's begin the journey.
        </p>
      </PageHero>

      <section className="bg-surface py-12">
        <div className="mx-auto my-8 max-w-7xl px-8">
          <div className="my-8 grid grid-cols-1 gap-8 text-lg md:grid-cols-2 xl:grid-cols-4">
            <div className="interactive-card p-4 text-center">
              <FaPhone aria-hidden="true" className="mx-auto text-3xl text-gold-dark" />
              <h2 className="my-2 font-medium">Phone</h2>
              <a className="rounded-2xl px-2 py-1 font-rubik hover:bg-surface" href={profile.phoneHref}>{profile.phoneDisplay}</a>
            </div>
            <div className="interactive-card p-4 text-center">
              <FaEnvelope aria-hidden="true" className="mx-auto text-3xl text-gold-dark" />
              <h2 className="my-2 font-medium">Email</h2>
              <a className="rounded-2xl px-1 py-1 font-rubik text-base hover:bg-surface" href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="interactive-card p-4 text-center">
              <FaLocationDot aria-hidden="true" className="mx-auto text-3xl text-gold-dark" />
              <h2 className="my-2 font-medium">Location</h2>
              <p className="font-montserrat text-sm">{profile.location}</p>
            </div>
            <div className="interactive-card p-4 text-center">
              <FaDownload aria-hidden="true" className="mx-auto text-3xl text-gold-dark" />
              <h2 className="my-2 font-medium">Download Resume</h2>
              <a className="rounded-2xl px-2 py-1 font-rubik hover:bg-surface" href={profile.resume} download="Nazim-Husain-Resume.pdf">Click here</a>
            </div>
          </div>

          <div className="my-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-montserrat text-xl font-semibold lg:text-2xl">Get in Touch: Your Web Solution Awaits!</h2>
              <p className="mt-4 font-montserrat text-lg tracking-wider lg:text-xl">
                I'm thrilled to connect with you! Whether you have a project in mind, a business opportunity, or just want to say hello, this is the place to get in touch. Drop me a message using the form, and I'll get back to you as soon as possible.
              </p>
              <p className="mt-4 font-montserrat text-lg tracking-wider lg:text-xl">
                Reliable engineering and practical automation are at the heart of my work. If you're looking to level up your web experiences or operational workflows, let's create something amazing together.
              </p>
            </div>
            <div className="md:pl-6">
              <h2 className="font-montserrat text-xl font-semibold lg:text-2xl">Ask Me Anytime</h2>
              <button type="button" className="direct-contact-button" onClick={focusForm}>Direct contact</button>
              <ContactForm variant="direct" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
