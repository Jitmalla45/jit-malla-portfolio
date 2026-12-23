import { ArrowLeft, ArrowDownRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import MemoryMarquee from "../components/MemoryMarquee.jsx";
import { memorySections } from "../data/memories.js";

export default function Memories() {
  return (
    <main className="memories-page">
      <header className="memories-header">
        <Link to="/" className="memories-logo" aria-label="Jit Malla home">JM<span>.</span></Link>
        <Link to="/" className="memories-back"><ArrowLeft size={17} /> Back to Portfolio</Link>
      </header>
      <section className="memories-intro">
        <div className="memories-intro-inner">
          <div>
            <p className="memories-kicker">Personal archive <span> / </span> Jit Malla</p>
            <h1>Personal<br /><span>Memories.</span></h1>
            <p className="memories-description">A visual journey through school, college, university, and research life.</p>
            <div className="memories-jump" aria-label="Jump to a memory collection">
              {memorySections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title} <ArrowDownRight size={14} /></a>)}
            </div>
          </div>
          <div className="memories-intro-mark" aria-hidden="true"><span>THE</span><strong>MEMORY<br />ARCHIVE</strong><small>Moments worth keeping.</small></div>
        </div>
      </section>
      <div className="memories-collections">
        <div className="memories-collections-heading"><span>THE COLLECTION</span><span>SCROLL TO EXPLORE ↓</span></div>
        {memorySections.map((section, index) => (
          <section key={section.id} id={section.id} data-reveal className="memory-section">
            <div className="memory-section-heading">
              <div className="memory-section-number">{String(index + 1).padStart(2, "0")} /</div>
              <div className="memory-section-copy">
                <p className="memory-eyebrow">{section.eyebrow}</p>
                <h2>{section.title}</h2>
                <p className="memory-subtitle">{section.subtitle}</p>
              </div>
              <span className="memory-count">{section.items.length || "Ready"} frames</span>
            </div>
            <MemoryMarquee items={section.items} reverse={index % 2 === 1} />
            <p className="memory-hint">Select a photo to explore the collection <span>↗</span></p>
          </section>
        ))}
      </div>
      <footer className="memories-footer"><span>JIT MALLA / PERSONAL ARCHIVE</span><Link to="/">BACK TO PORTFOLIO ↑</Link></footer>
    </main>
  );
}
