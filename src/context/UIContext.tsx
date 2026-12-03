"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { projects, type Project } from "@/data/projects";

type UI = {
  activeProject: Project | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
  resumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;
};

const Ctx = createContext<UI | null>(null);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openProject = useCallback((slug: string) => {
    setActiveProject(projects.find((p) => p.slug === slug) ?? null);
  }, []);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // Pause smooth scrolling while a popup is open.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("scroll-lock", { detail: !!activeProject || resumeOpen }));
  }, [activeProject, resumeOpen]);

  const value = useMemo(
    () => ({ activeProject, openProject, closeProject, resumeOpen, openResume, closeResume }),
    [activeProject, openProject, closeProject, resumeOpen, openResume, closeResume]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useUI() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useUI must be used inside UIProvider");
  return v;
}
