'use client';

import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Header from './Header';
import About from './About';
import MySkills from './MySkills';
import Services from './Services';
import Project from './Project';
import ExperienceSection from './ExperienceSection';
import Contact from './Contact';
import Footer from './Footer';

export default function PortfolioHome({ content, resumeDownloadUrl }) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { profile, resume, projects, skills, experience, socialLinks } =
    content;

  useEffect(() => {
    if (
      localStorage.theme === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    ) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = '';
    }
  }, [isDarkMode]);

  return (
    <>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Header profile={profile} resume={resume} resumeDownloadUrl={resumeDownloadUrl} />
      {/* <About profile={profile} skills={skills} projects={projects} isDarkMode={isDarkMode} /> */}
      <MySkills skills={skills} isDarkMode={isDarkMode} />
      {/* <Services isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} /> */}
      <Project projects={projects} />
      <ExperienceSection experience={experience} />
      <Contact profile={profile} socialLinks={socialLinks} />
      <Footer
        profile={profile}
        socialLinks={socialLinks}
        isDarkMode={isDarkMode}
      />
    </>
  );
}
