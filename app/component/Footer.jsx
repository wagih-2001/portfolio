import React from 'react';
import Image from 'next/image';
import { assets } from '@/assets/assets';
import SocialIcon from './SocialIcon';

const footerLinks = [
  { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/wagih-ahmed12/' },
  { platform: 'github', label: 'GitHub', url: 'https://github.com/wagih-2001' },
  { platform: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/201008359142' }
];

const Footer = ({ isDarkMode, profile }) => {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t px-[12%] py-4 text-black transition-colors duration-300 md:flex-row md:gap-6">
      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
        <Image
          src={isDarkMode ? assets.logo_dark : assets.logo}
          alt="Logo"
          className="w-24 md:w-28 mb-1 md:mb-0"
        />
        <p className="text-xs text-gray-500 mt-1 dark:text-white">
          © {new Date().getFullYear()} {profile?.name || 'Portfolio owner'}. All rights reserved.
        </p>
      </div>

      <ul className="mt-1 flex items-center gap-5 text-xl md:mt-0" aria-label="Social media links">
        {footerLinks.map(link => (
          <li key={link._id || link.platform}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${link.label} profile (opens in a new tab)`}
              className="transition duration-200 hover:-translate-y-0.5 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
            >
              <SocialIcon iconKey={link.platform} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
