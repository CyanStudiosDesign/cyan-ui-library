"use client";

import React, { useEffect, useState } from "react";
import docsData from "@/lib/data/docs.json";
import "./docs.css";

export default function DesignSystemDocs() {
  const [activeSection, setActiveSection] = useState(
    docsData.navigation[0]?.links[0]?.id || ""
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen bg-canvas text-fg font-sans selection:bg-primary/20 selection:text-primary">
      {/* Sidebar Navigation */}
      <nav className="w-60 shrink-0 bg-surface border-r border-border py-8 sticky top-0 h-screen overflow-y-auto">
        <div className="px-6 pb-7 border-b border-border mb-4">
          <span className="font-mono text-xs text-primary uppercase tracking-wider block mb-1">
            {docsData.meta.version}
          </span>
          <span className="text-lg font-medium text-fg">
            {docsData.meta.sidebarTitle}
          </span>
        </div>

        <ul className="px-3 list-none">
          {docsData.navigation.map((navGroup) => (
            <React.Fragment key={navGroup.group}>
              <li className="font-mono text-xs uppercase tracking-wider text-fg-subtle px-3 pt-4 pb-1.5">
                {navGroup.group}
              </li>
              {navGroup.links.map((link) => (
                <li key={link.id} className="mb-0.5">
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollTo(e, link.id)}
                    className={`block px-3 py-1.5 rounded-md text-sm transition-colors duration-fast ${
                      activeSection === link.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-fg-muted hover:bg-subtle hover:text-fg font-normal"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </React.Fragment>
          ))}
        </ul>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-215 px-16 py-14">
        {/* Breadcrumb */}
        <div className="font-mono text-xs text-fg-muted mb-4">
          UI Library <span className="mx-1.5">›</span> Documentation
        </div>

        {/* Page Title */}
        <h1 className="text-[2.4rem] font-medium leading-tight text-fg mb-3">
          {docsData.meta.pageTitle}
        </h1>

        {/* Description */}
        <p className="text-base text-fg-muted leading-normal mb-8 font-normal">
          {docsData.meta.description}
        </p>

        {/* Dynamic Sections */}
        <div className="doc-content text-fg">
          {docsData.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-6">
              <div dangerouslySetInnerHTML={{ __html: section.html }} />
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
