import React from 'react';
import { motion } from 'motion/react';
import { Download, Hand } from 'lucide-react';
import { imageUrl, resumeUrl } from '../lib/content-utils';
import ContentImage from './ContentImage';
import { FaWhatsapp } from 'react-icons/fa';
const Header = ({ profile, resume, resumeDownloadUrl }) => {
  const name = profile?.name || 'Welcome';
  const letters = name.split('');
  const portrait = imageUrl(profile?.image);
  const currentResumeUrl = resumeUrl(resume);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };

  const letterAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4 ">
      {/* Profile Image */}
      <div className="mt-6">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <ContentImage
            src={portrait}
            alt={profile?.name ? `${profile.name} profile` : 'Profile'}
            width={128}
            height={128}
            className="rounded-full w-40 h-40 object-cover"
            fallback={
              <div className="rounded-full w-40 h-40 flex items-center justify-center bg-gray-200 text-4xl font-semibold text-gray-500 dark:bg-darkHover dark:text-white">
                {name.slice(0, 1).toUpperCase()}
              </div>
            }
          />
        </motion.div>
      </div>

      <motion.h3
        className="flex items-center gap-2 text-xl md:text-2xl font-Ovo justify-center"
        initial="hidden"
        animate="visible"
        variants={container}
      >
        {' '}
        {letters.map((char, idx) => (
          <motion.span key={idx} variants={letterAnimation}>
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}{' '}
      </motion.h3>

      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo"
      >
        {profile?.headline || 'Welcome to my portfolio'}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="max-w-2xl mx-auto font-Ovo text-sm sm:text-base"
      >
        {profile?.bio || 'Portfolio information is temporarily unavailable.'}
      </motion.p>
      {profile?.location && (
        <p className="text-sm text-gray-500 dark:text-gray-300">
          {profile.location}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          target="_blank"
          rel="noopener noreferrer"
          href="https://wa.me/201008359142"
          className="px-8 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 dark:bg-transparent"
        >
          Contact Me
          <FaWhatsapp className="w-5 h-5" />
        </motion.a>
        {currentResumeUrl && (
          <>
            <motion.a
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              href={resumeDownloadUrl}
              download="Wagih_Ahmed_CV.pdf"
              className="px-8 py-3 border rounded-full border-gray-500 flex items-center gap-2 bg-white dark:text-black"
            >
              Download CV
              <Download aria-hidden="true" className="h-5 w-5" />
            </motion.a>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
