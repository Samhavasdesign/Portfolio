"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import Arrow from "@/components/ui/Arrow";
import ContactModal from "@/components/ContactModal";

const NAV_LINKS = ["Case studies", "AI lab", "About", "Resume"];
const RESUME_PATH = "/SamanthaHavas_SeniorProductDesigner_Resume.pdf";

/** Home page section ids. Fragments must match those `id`s exactly. About starts at How I work, which leads into the About section. */
const SECTION_FRAGMENT = {
  "Case studies": "work",
  "AI lab": "Lab",
  About: "process",
};

function isHomePath(pathname) {
  return pathname === "/" || pathname === "";
}

function getNavLinkProps(label, pathname) {
  if (label === "Resume") {
    return {
      href: RESUME_PATH,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  }

  const fragment = SECTION_FRAGMENT[label];
  if (!fragment) return { href: "#" };

  const hash = `#${fragment}`;
  return { href: isHomePath(pathname) ? hash : `/${hash}` };
}

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("scroll", close);
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className="nav-root" data-scrolled={isScrolled ? "true" : "false"}>
      <div className="nav-inner">
        <a href="/" className="nav-home inline-flex shrink-0 items-center" aria-label="Samantha Havas home">
          <Image
            src="/samantha-havas-logo.png"
            alt="Samantha Havas logo"
            width={240}
            height={44}
            className="nav-logo block h-10 w-auto max-w-[200px] object-contain object-left md:h-11 md:max-w-[240px]"
            decoding="async"
          />
        </a>

        <div className="nav-links hidden md:flex items-center">
          {NAV_LINKS.map((label) => (
            <a key={label} {...getNavLinkProps(label, pathname)} className="nav-link">{label}</a>
          ))}
        </div>

        <ContactModal triggerClassName="btn nav-cta" triggerLabel={<>Let&apos;s talk<Arrow /></>} />

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle flex md:hidden items-center justify-center p-1"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--c-text)" }}
        >
          <MenuToggleIcon open={mobileOpen} className="size-6" duration={400} />
        </button>
      </div>

      <div
        className="nav-mobile-panel flex md:hidden"
        style={{
          maxHeight: mobileOpen ? "360px" : "0px",
          visibility: mobileOpen ? "visible" : "hidden",
          borderTop: mobileOpen ? "0.5px solid var(--c-border)" : "none",
        }}
      >
        {NAV_LINKS.map((label) => (
          <a
            key={label}
            {...getNavLinkProps(label, pathname)}
            className="nav-mobile-link"
            onClick={() => setMobileOpen(false)}
          >
            {label}
          </a>
        ))}
        <div className="nav-mobile-cta-wrap">
          <ContactModal
            triggerClassName="btn nav-cta"
            triggerLabel={<>Let&apos;s talk<Arrow /></>}
            onOpen={() => setMobileOpen(false)}
            onClose={() => toggleRef.current?.focus()}
          />
        </div>
      </div>
    </nav>
  );
}
