import { Binary, Braces, Facebook, Github, Images, Instagram, Linkedin, Mail, Music4 } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { heroDashboard, profile } from "../data/portfolio";

const links = [
  { label: "Contact", href: "#contact", icon: Mail },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GeeksForGeeks", href: profile.geeksforgeeks, icon: Braces },
  { label: "LeetCode", href: profile.leetcode, icon: Binary },
  { label: "Instagram", href: profile.instagram, icon: Instagram },
  { label: "Facebook", href: profile.facebook, icon: Facebook },
  { label: "Playlist 🎧", href: profile.youtubemusic, icon: Music4 },
];

export default function Hero() {
  return (
    <>
      <section id="hero" className="portfolio-hero">
        <div className="hero-copy">
          <p className="hero-greeting">Hi, I am</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.title} at <a href="https://www.traillab.in/" target="_blank" rel="noreferrer">traillab.in ↗</a></p>
          <p className="hero-description">Exploring neuro-symbolic architectures for multimodal policy alignment, with logic-centered trust and transparency in AI.</p>
          <div className="hero-socials" aria-label="Profile links">
            {links.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} title={label} {...(href.startsWith("https:") ? { target: "_blank", rel: "noreferrer" } : {})}><Icon size={21} /></a>
            ))}
            <Link to="/memories" aria-label="Personal Memories" title="Personal Memories"><Images size={21} /></Link>
          </div>
          <div className="hero-actions"><a href="#research">Explore Research <span>↗</span></a><Link to="/memories">Personal Memories <span>↗</span></Link></div>
        </div>
        <div className="hero-portrait"><img src="/images/new_jit.jpg" alt={`${profile.name} profile portrait`} fetchPriority="high" /></div>
      </section>
      <div className="hero-highlights"><div className="hero-highlights-inner"><p>Research &amp; achievements</p><div>{heroDashboard.map((item) => <span key={item.value}>{item.value}</span>)}</div></div></div>
    </>
  );
}
