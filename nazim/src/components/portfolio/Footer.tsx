import { Link } from "@tanstack/react-router";

import { navItems, profile } from "@/lib/portfolio-data";
import { SocialLinks } from "./SocialLinks";

const services = [
  { label: "Full-Stack Development", hash: "frontend" },
  { label: "Backend & REST APIs", hash: "backend" },
  { label: "Network Automation", hash: "automation" },
  { label: "Cloud & DevOps", hash: "automation" },
  { label: "Data & Machine Learning", hash: "data" },
];

const footerSkills = [
  { label: "Python", hash: "backend" },
  { label: "Django", hash: "backend" },
  { label: "React.js", hash: "frontend" },
  { label: "AWS", hash: "automation" },
  { label: "Machine Learning", hash: "data" },
];

export function Footer() {
  return (
    <footer className="bg-mobile text-on-dark">
      <div className="mx-auto max-w-7xl py-6 text-[1.05rem]">
        <div className="grid grid-cols-1 px-2 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-4">
            <h2 className="mb-4 font-rubik text-2xl font-semibold uppercase text-gold">My Services</h2>
            <ul className="font-montserrat">
              {services.map((service) => (
                <li key={service.label} className="my-2">
                  <Link to="/skills" hash={service.hash} className="nav-link">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4">
            <h2 className="mb-4 font-rubik text-2xl font-semibold uppercase text-gold">Quick Links</h2>
            <ul className="font-montserrat uppercase">
              {navItems.map((item) => (
                <li key={item.to} className="my-2">
                  <Link to={item.to} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4">
            <h2 className="mb-4 font-rubik text-2xl font-semibold uppercase text-gold">Skills</h2>
            <ul className="font-montserrat">
              {footerSkills.map((skill) => (
                <li key={skill.label} className="my-2">
                  <Link to="/skills" hash={skill.hash} className="nav-link">
                    {skill.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4">
            <Link to="/" className="font-rubik text-2xl font-medium uppercase lg:text-3xl">
              {profile.name}
            </Link>
            <p className="mt-4">© Copyright 2026 {profile.name} || All rights reserved.</p>
            <p className="my-2">
              Follow me to know more<span className="px-2 text-[22px] text-gold">↓</span>
            </p>
            <SocialLinks />
          </div>
        </div>
      </div>
    </footer>
  );
}
