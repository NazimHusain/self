import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

import { navItems, profile } from "@/lib/portfolio-data";
import { SocialLinks } from "./SocialLinks";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-50 text-on-dark shadow-md transition-colors duration-500 ${
        scrolled || open ? "bg-hero" : "bg-transparent"
      }`}
    >
      <div className="my-1 px-2 md:px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="ml-2 shrink-0 font-rubik text-2xl font-medium uppercase lg:text-3xl">
            {profile.name}
          </Link>
          <div className="hidden lg:block">
            <div className="flex items-baseline space-x-2 uppercase md:space-x-4 lg:space-x-10 xl:space-x-14">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to} className="nav-link font-montserrat text-sm xl:text-base">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="relative hidden xl:block">
            <Link to="/contact" className="mui-button">
              Contact Us
            </Link>
          </div>
          <div className="-mr-2 flex lg:hidden">
            <button
              type="button"
              aria-label="Open main menu"
              aria-controls="mobile-menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="mb-1 inline-flex items-center justify-center rounded-md px-4 text-[42px] transition-colors hover:text-gold"
            >
              <HiOutlineMenuAlt3 aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 transform transition-transform duration-500 ease-in lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="absolute right-0 top-0 h-screen w-full bg-mobile shadow-lg">
          <div className="mr-4 mt-4 flex items-center justify-between">
            <span className="pl-6 font-rubik text-2xl uppercase">{profile.name}</span>
            <button
              type="button"
              aria-label="Close main menu"
              onClick={() => setOpen(false)}
              className="rounded-sm bg-close p-1 text-heading transition-colors hover:bg-gold"
            >
              <IoClose className="text-2xl" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-12 pl-2">
            <div className="flex cursor-pointer flex-col gap-2 font-montserrat">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-4 py-2 text-on-dark transition-transform duration-300 hover:translate-x-2 hover:text-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="my-8 px-4">
              <hr className="h-0.5 border-0 bg-on-dark/40" />
            </div>
            <div className="px-4">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
