'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { assets } from '@/assets/assets';

import {
  ArrowRight,
  Menu,
  Moon,
  Sun,
  X,
  House,
  Code2,
  FolderKanban,
  BriefcaseBusiness,
  Mail
} from 'lucide-react';

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const sideMenuRef = useRef(null);

  const openMenu = () => {
    if (sideMenuRef.current) {
      sideMenuRef.current.style.transform = 'translateX(-16rem)';
    }
  };

  const closeMenu = () => {
    if (sideMenuRef.current) {
      sideMenuRef.current.style.transform = 'translateX(16rem)';
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    {
      href: '#top',
      label: 'Home',
      icon: House
    },
    {
      href: '#skills',
      label: 'Skills',
      icon: Code2
    },
    {
      href: '#projects',
      label: 'Projects',
      icon: FolderKanban
    },
    {
      href: '#experience',
      label: 'Experience',
      icon: BriefcaseBusiness
    },
    {
      href: '#contact',
      label: 'Contact',
      icon: Mail
    }
  ];

  return (
    <>
      {/* Header Background */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>

      {/* Navbar */}
      <nav
        className={`w-full fixed top-0 px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all duration-300 ${
          isScroll
            ? 'bg-white/50 backdrop-blur-lg shadow-sm dark:bg-darkTheme dark:shadow-white/20'
            : ''
        }`}
      >
        {/* Logo */}
        <a href="#top" aria-label="Go to homepage">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt="Wagih Logo"
            className="w-28 cursor-pointer mr-14"
          />
        </a>

        {/* Desktop Navigation */}
        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${
            isScroll
              ? ''
              : 'bg-white shadow-sm bg-opacity-50 dark:border dark:border-white/50 dark:bg-transparent'
          }`}
        >
          {navLinks.map(link => {
            const Icon = link.icon;

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex items-center gap-2 font-Ovo transition-colors hover:text-blue-500"
                >
                  <Icon
                    className="w-5 h-5 shrink-0"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span>{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            type="button"
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
            onClick={() => setIsDarkMode(prev => !prev)}
          >
            {isDarkMode ? (
              <Sun aria-hidden="true" className="h-6 w-6" />
            ) : (
              <Moon aria-hidden="true" className="h-6 w-6" />
            )}
          </button>

          {/* Contact Button */}
          <a
            className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo dark:border-white/50"
            href="#contact"
          >
            Contact
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Open navigation menu"
            className="block md:hidden ml-3"
            onClick={openMenu}
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Sidebar */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col justify-between py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white transition duration-500 dark:bg-black dark:text-white shadow-lg border-l border-gray-400 rounded-xl"
        >
          <div>
            {/* Close Button */}
            <button
              type="button"
              aria-label="Close navigation menu"
              className="absolute right-6 top-6 my-5"
              onClick={closeMenu}
            >
              <X aria-hidden="true" className="h-5 w-5 cursor-pointer" />
            </button>

            {/* Mobile Links */}
            {navLinks.map(link => {
              const Icon = link.icon;

              return (
                <li key={link.href}>
                  <a
                    onClick={closeMenu}
                    href={link.href}
                    className="flex items-center gap-3 font-Ovo transition-transform duration-300 hover:translate-x-2 my-5"
                  >
                    <Icon
                      className="w-5 h-5 shrink-0"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </div>

          {/* Mobile Footer */}
          <div className="mt-10 text-center border-t border-gray-400 dark:border-gray-700 pt-4">
            <p className="text-sm font-medium">
              © {new Date().getFullYear()} Wagih Ahmed
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Full Stack Developer
            </p>
          </div>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
