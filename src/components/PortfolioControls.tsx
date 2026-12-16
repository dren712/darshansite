"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Github, Moon, Sun } from "lucide-react";
import { profile } from "@/content/portfolio";

export function Navigation() {
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light"); }, []);

  function toggleTheme() {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
  }

  return (
    <header className="site-header">
      <nav className="navigation page-width" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Darshan Gaikwad, home">dg<span> / </span></a>
        <div className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div>
        <div className="nav-actions">
          <a className="icon-button github-nav" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="dren712 on GitHub (opens in new tab)"><Github size={17} /></a>
          <button className="icon-button theme-button" onClick={toggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}>{light ? <Moon size={17} /> : <Sun size={17} />}</button>
        </div>
      </nav>
    </header>
  );
}

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="local-time">{time ? `${time} IST` : "UTC +05:30"}</span>;
}

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try { await navigator.clipboard.writeText(profile.email); setState("copied"); }
    catch { setState("error"); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 3500);
  }
  return <div className="copy-control"><button className="icon-button copy-button" onClick={copy} aria-label={state === "copied" ? "Email copied" : "Copy email address"}>{state === "copied" ? <Check size={16} /> : <Copy size={16} />}</button><span className="copy-feedback" role="status">{state === "copied" ? "Copied!" : state === "error" ? "Please use the email link" : ""}</span></div>;
}
