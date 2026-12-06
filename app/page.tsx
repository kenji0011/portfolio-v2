"use client";

import React, { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { GithubActivitySection } from "@/components/sections/GithubActivitySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { ImageZoomModal } from "@/components/sections/ImageZoomModal";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { CertificationModal } from "@/components/sections/CertificationModal";
import { ContactSection } from "@/components/sections/ContactSection";
import { BackToTop } from "@/components/ui/BackToTop";
import { Project, Certification } from "@/types/portfolio";

export default function Portfolio() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [certPage, setCertPage] = useState(0);
  const [certDirection, setCertDirection] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const [showAllProjects, setShowAllProjects] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showNavName, setShowNavName] = useState(false);

  // Responsive mobile screen check (< 768px)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Persist theme preference
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved) {
      requestAnimationFrame(() => setIsDark(saved === "dark"));
    }
  }, []);

  // Back to top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock background scroll while a modal is open
  useEffect(() => {
    const hasOpenModal = Boolean(selectedProject || selectedCert || isZoomed);
    if (!hasOpenModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject, selectedCert, isZoomed]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
      return next;
    });
  };

  const goToCertPage = (newPage: number) => {
    setCertDirection(newPage >= certPage ? 1 : -1);
    setCertPage(newPage);
  };

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setGalleryIndex(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-theme={isDark ? "dark" : "light"}
        style={{ background: "var(--bg-page)", color: "var(--text-base)" }}
        className={`relative min-h-[100dvh] font-sans overflow-x-clip ${
          isDark ? "dark" : ""
        }`}
      >
        {/* Navigation */}
        <Navbar
          isDark={isDark}
          toggleTheme={toggleTheme}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          showBrand={showNavName}
        />

        <main className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 pt-28 pb-24 space-y-24 sm:space-y-28">
          {/* Hero */}
          <HeroSection
            isDark={isDark}
            isNameInNav={showNavName}
            onNameScrolledChange={setShowNavName}
          />

          {/* Skills & Interests */}
          <ExpertiseSection />

          {/* Tech Stack */}
          <TechStackSection />

          {/* GitHub Activity */}
          <GithubActivitySection isDark={isDark} />

          {/* Featured Projects */}
          <ProjectsSection
            showAllProjects={showAllProjects}
            setShowAllProjects={setShowAllProjects}
            onSelectProject={handleSelectProject}
          />

          {/* Certifications */}
          <CertificationsSection
            isMobile={isMobile}
            certPage={certPage}
            certDirection={certDirection}
            goToCertPage={goToCertPage}
            onSelectCert={setSelectedCert}
          />

          {/* Contact */}
          <ContactSection />
        </main>

        {/* Project Detail Modal */}
        <ProjectModal
          selectedProject={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={handleSelectProject}
          galleryIndex={galleryIndex}
          setGalleryIndex={setGalleryIndex}
          isZoomed={isZoomed}
          setIsZoomed={setIsZoomed}
          isDark={isDark}
        />

        {/* Fullscreen Image Zoom Overlay */}
        <ImageZoomModal
          isZoomed={isZoomed}
          onClose={() => setIsZoomed(false)}
          project={selectedProject}
          galleryIndex={galleryIndex}
        />

        {/* Certification Modal */}
        <CertificationModal
          selectedCert={selectedCert}
          onClose={() => setSelectedCert(null)}
          isDark={isDark}
        />

        {/* Floating Back to Top Button */}
        <BackToTop
          show={showBackToTop && !selectedProject && !selectedCert && !isZoomed}
        />

        {/* Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
