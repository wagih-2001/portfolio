import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { imageUrl, safeExternalUrl } from '../lib/content-utils';
import { filterProjectsByCategory } from '../lib/project-filters.mjs';
import ContentImage from './ContentImage';

const filters = [
  { label: 'ALL', value: 'ALL' },
  { label: 'FRONT-END', value: 'FRONT-END' },
  { label: 'BACK-END', value: 'BACK-END' },
  { label: 'FULLSTACK', value: 'FULLSTACK' }
];

const Project = ({ projects = [] }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const visibleProjects = useMemo(
    () => filterProjectsByCategory(projects, activeFilter),
    [projects, activeFilter]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="projects"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      {/* Title Section */}
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center mb-2 text-lg font-Ovo"
      >
        My Portfolio
      </motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="text-center text-5xl font-Ovo"
      >
        My Projects
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo"
      >
        A selection of projects I’ve built using modern web technologies.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10"
        role="group"
        aria-label="Filter projects by category"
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

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="flex flex-col gap-10"
      >
        {visibleProjects.length === 0 && (
          <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
            {projects.length === 0
              ? 'No public projects are available right now.'
              : 'No projects in this category yet.'}
          </p>
        )}
        <AnimatePresence mode="popLayout">
        {visibleProjects.map((project, index) => {
          const preview = imageUrl(project.image);
          const technologies = Array.isArray(project.technologies)
            ? project.technologies
            : String(project.technologies || '').split(',').map(item => item.trim()).filter(Boolean);
          return (
          <motion.div
            layout
            key={project._id || project.id || project.title || index}
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.25) }}
            className="flex flex-col md:flex-row border border-gray-400 dark:border-gray-400 bg-white dark:bg-black shadow-xl rounded-xl
            px-5 py-5 overflow-hidden cursor-pointer hover:-translate-y-1 duration-500"
          >
            <motion.div
              className="md:w-1/3 w-full h-52 md:h-auto overflow-hidden"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <ContentImage
                src={preview}
                alt={project.title || 'Project preview'}
                width={500}
                height={300}
                className="object-cover w-full h-full"
                fallback={<div className="flex h-full min-h-52 items-center justify-center bg-gray-100 text-sm text-gray-500 dark:bg-darkHover dark:text-gray-300">Project preview unavailable</div>}
              />
            </motion.div>

            <div className="md:w-2/3 w-full p-6 flex flex-col gap-4">
              <h2 className="font-bold text-xl text-gray-800 dark:text-gray-100">
                {project.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-2">
                {technologies.map((technology, i) => (
                  <div
                    key={`${technology}-${i}`}
                    className="flex items-center gap-2 px-3 py-1 text-xs border border-gray-200 dark:border-gray-600 rounded-full bg-gray-100 dark:bg-gray-700"
                  >
                    <span>{technology}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-4 mt-4 flex-wrap">
                {safeExternalUrl(project.liveDemo) && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    href={safeExternalUrl(project.liveDemo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-white bg-black border border-black rounded-full py-2 px-6 sm:py-1 sm:px-4 hover:bg-gray-800 duration-300 dark:bg-transparent dark:border-white dark:hover:bg-darkHover"
                  >
                    Live Demo
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 sm:h-3 sm:w-3" />
                  </motion.a>
                )}
                {safeExternalUrl(project.github) && (
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    href={safeExternalUrl(project.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-white bg-black border border-black rounded-full py-2 px-6 sm:py-1 sm:px-4 hover:bg-gray-800 duration-300 dark:bg-transparent dark:border-white dark:hover:bg-darkHover"
                  >
                    GitHub
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 sm:h-3 sm:w-3" />
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
          );
        })}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

export default Project;
