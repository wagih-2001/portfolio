'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { imageUrl } from '../lib/content-utils';
import { filterSkillsByCategory } from '../lib/skill-filters.mjs';
import ContentImage from './ContentImage';

const filters = [
  { label: 'All', value: 'All' },
  { label: 'Frontend', value: 'Frontend' },
  { label: 'Backend', value: 'Backend' },
  { label: 'Database', value: 'Database' },
  { label: 'Tools', value: 'Tools' }
];

const MySkills = ({ isDarkMode, skills = [] }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleSkills = useMemo(() => {
    return filterSkillsByCategory(skills, activeFilter);
  }, [activeFilter, skills]);

  return (
    <motion.section
      id="skills"
      className="w-full px-[6%] md:px-[10%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      {/* Section Heading */}
      <div className="text-center mb-10">
        <motion.h4
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm md:text-base mb-2 font-Ovo text-gray-500 dark:text-gray-400"
        >
          My Expertise
        </motion.h4>

        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-5xl font-Ovo"
        >
          My Skills
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm md:text-base mt-4 font-Ovo text-gray-500 dark:text-gray-400"
        >
          Technologies and tools I use to build modern applications
        </motion.p>
      </div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10"
        role="group"
        aria-label="Filter skills by category"
      >
        {filters.map(filter => (
          <button
            key={filter.value}
            type="button"
            aria-pressed={activeFilter === filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`
              px-5 py-2 rounded-full text-xs md:text-sm
              border transition-all duration-300
              focus-visible:outline focus-visible:outline-2
              focus-visible:outline-offset-2 focus-visible:outline-blue-500
              ${
                activeFilter === filter.value
                  ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                  : 'border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/10'
              }
            `}
          >
            {filter.label}
          </button>
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.ul
        layout
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-5
          xl:grid-cols-6
          gap-3 md:gap-4
          max-w-6xl
          mx-auto
        "
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill, index) => (
            <motion.li
              layout
              key={skill._id || skill.name || index}
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.04, 0.25)
              }}
              whileHover={{
                y: -5,
                scale: 1.03,
                transition: { duration: 0.2 }
              }}
              className={`
                group
                min-h-[125px] md:min-h-[145px]
                rounded-xl
                flex flex-col
                items-center
                justify-center
                gap-3
                p-4
                border
                transition-colors duration-300
                ${
                  isDarkMode
                    ? 'bg-[#171717] border-white/[0.06] hover:bg-[#222222] hover:border-white/20'
                    : 'bg-[#f7f7f7] border-gray-200 hover:bg-white hover:border-gray-300'
                }
              `}
            >
              {/* Skill Image */}
              <div
                className={`
                  w-11 h-11 md:w-12 md:h-12
                  flex items-center justify-center
                  rounded-xl
                  p-1.5
                  transition-all duration-300
                  group-hover:scale-110
                  ${isDarkMode ? 'bg-white shadow-sm' : 'bg-transparent'}
                `}
              >
                <ContentImage
                  src={imageUrl(skill.image)}
                  alt={skill.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                  fallback={
                    <span
                      className="
                        w-full h-full
                        flex items-center justify-center
                        rounded-lg
                        bg-gray-200 dark:bg-gray-800
                        text-sm font-bold
                        text-gray-700 dark:text-white
                      "
                    >
                      {skill.name?.slice(0, 2)?.toUpperCase() || '?'}
                    </span>
                  }
                />
              </div>

              {/* Skill Name */}
              <h3
                className="
                  text-xs md:text-sm
                  font-semibold
                  text-center
                  text-gray-700 dark:text-gray-200
                  group-hover:text-black
                  dark:group-hover:text-white
                  transition-colors
                  leading-snug
                  break-words
                "
              >
                {skill.name}
              </h3>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {/* Empty State */}
      {visibleSkills.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400"
          role="status"
        >
          No skills in this category yet.
        </motion.p>
      )}
    </motion.section>
  );
};

export default MySkills;
