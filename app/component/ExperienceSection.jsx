'use client';

import { motion } from 'motion/react';
import { FaLinkedin, FaGlobe } from 'react-icons/fa';
import { imageUrl, safeExternalUrl } from '../lib/content-utils';
import ContentImage from './ContentImage';

export default function ExperienceSection({ experience = [] }) {
  if (!experience.length) return null;

  const formatDate = value => {
    if (!value) return '';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '';

    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  return (
    <motion.section
      id="experience"
      className="w-full scroll-mt-20 px-[12%] py-10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h4 className="mb-2 text-center font-Ovo text-lg">
        Career
      </motion.h4>

      <motion.h2 className="text-center font-Ovo text-5xl">
        Experience
      </motion.h2>

      <motion.div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
        {experience.map(item => {
          const logo = imageUrl(item.image);

          const technologies = Array.isArray(item.technologies)
            ? item.technologies
            : String(item.technologies || '')
                .split(',')
                .map(value => value.trim())
                .filter(Boolean);

          const startDate = formatDate(item.startDate);

          const endDate = item.isCurrent ? 'Present' : formatDate(item.endDate);

          const dates = [startDate, endDate].filter(Boolean).join(' – ');

          const companyWebsite = safeExternalUrl(item.companyWebsite);
          const companyLinkedIn = safeExternalUrl(item.companyLinkedIn);

          return (
            <motion.article
              key={item._id || item.id || `${item.company}-${item.position}`}
              whileHover={{ y: -3 }}
              className="flex h-full min-w-0 flex-col justify-between gap-5 rounded-xl border border-gray-300 bg-white p-5 shadow-lg transition-shadow hover:shadow-xl dark:border-gray-600 dark:bg-black"
            >
              {/* Top Section: Logo & Social Links */}
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between">
                  {/* Company Logo */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-darkHover">
                    <ContentImage
                      src={logo}
                      alt={`${item.company} logo`}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                      fallback={
                        <span className="font-semibold">
                          {item.company?.slice(0, 1) || '?'}
                        </span>
                      }
                    />
                  </div>

                  {/* Website & LinkedIn */}
                  <div className="flex items-center gap-4 pt-2">
                    {companyWebsite && (
                      <a
                        href={companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.company} website`}
                        title="Company Website"
                        className="text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                      >
                        <FaGlobe className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}

                    {companyLinkedIn && (
                      <a
                        href={companyLinkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.company} on LinkedIn`}
                        title="LinkedIn"
                        className="text-gray-500 transition-colors hover:text-[#0A66C2] dark:text-gray-400 dark:hover:text-[#0A66C2]"
                      >
                        <FaLinkedin className="h-5 w-5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Experience Information */}
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold">{item.position}</h3>

                  {/* Company & Date */}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate text-gray-600 dark:text-gray-300">
                      {item.company}
                    </p>

                    {dates && (
                      <p className="shrink-0 text-right text-xs text-gray-500 dark:text-gray-400">
                        {dates}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Middle Section: Description & Technologies */}
              <div className="flex flex-1 flex-col justify-start">
                {item.description && (
                  <p className="whitespace-pre-line text-sm leading-6 text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                )}

                {!!technologies.length && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {technologies.map((technology, index) => (
                      <span
                        key={`${technology}-${index}`}
                        className="rounded-full border border-gray-200 px-3 py-1 text-xs dark:border-gray-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </motion.section>
  );
}
