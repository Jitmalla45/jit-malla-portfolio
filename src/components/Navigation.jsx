import React from "react";
import { navItems } from "../data/portfolio";

export default function Navigation() {
  return (
    <header className="portfolio-nav">
      <nav>
        <a href="#hero" className="portfolio-logo" aria-label="Jit Malla home">JM<span>.</span></a>
        <div className="portfolio-nav-links">
          {navItems.filter((item) => item !== "Contact" && item !== "Projects").map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
          <a href="#contact" className="nav-contact">Contact me</a>
        </div>
      </nav>
    </header>
  );
}
