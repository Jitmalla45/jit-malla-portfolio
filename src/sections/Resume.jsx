import { ArrowDown, FileText } from "lucide-react";
import React from "react";
import SectionHeader from "../components/SectionHeader.jsx";
import { profile } from "../data/portfolio";

export default function Resume() {
  return (
    <section id="resume" className="section-shell">
      <SectionHeader title="Resume" />
      <div className="resume-feature" data-reveal>
        <div className="resume-feature-top"><span>CURRICULUM VITAE</span><span>JM / CV</span></div>
        <div className="resume-feature-content">
          <div className="resume-feature-icon"><FileText size={29} strokeWidth={1.5} /></div>
          <p className="resume-feature-label">RESUME</p>
          <h3>{profile.name}</h3>
          <p className="resume-feature-title">{profile.title}</p>
          <a className="resume-download" href={profile.cvPath} download>
            Download CV <ArrowDown size={17} />
          </a>
        </div>
        <div className="resume-feature-bottom"><span>JIT MALLA</span><span>PDF DOCUMENT ↗</span></div>
      </div>
    </section>
  );
}
