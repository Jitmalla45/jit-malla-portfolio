import { Download, FileText } from "lucide-react";
import React from "react";
import GlassPanel from "../components/GlassPanel.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { profile } from "../data/portfolio";

export default function Resume() {
  return (
    <section id="resume" className="section-shell">
      <SectionHeader title="Resume" />
      <GlassPanel data-reveal className="mx-auto max-w-xl overflow-hidden p-0">
        <div>
          <div className="bg-white/[0.045] p-8">
            <div className="grid h-24 w-24 place-items-center rounded-lg border border-labCyan/30 bg-labCyan/10 text-labCyan shadow-glow">
              <FileText size={42} />
            </div>
            <h3 className="mt-8 text-3xl font-semibold text-white">{profile.name}</h3>
            <p className="mt-3 text-slate-300">
              {profile.title}
            </p>
            <a
              className="cv-button mt-8"
              href={profile.cvPath}
              target="_blank"
              rel="noreferrer"
              download
            >
              <Download size={18} />
              Download CV
            </a>
          </div>
        </div>
      </GlassPanel>
    </section>
  );
}
