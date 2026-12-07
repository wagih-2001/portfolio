import React from 'react';
import { motion } from 'motion/react';
import { BriefcaseBusiness, CodeXml, GraduationCap } from 'lucide-react';
import { imageUrl } from '../lib/content-utils';
import ContentImage from './ContentImage';

const About = ({ profile, skills = [], experience = [] }) => {
  const profileImage = imageUrl(profile?.image);
  const facts = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Computer Science – Zagazig University'
    },
    {
      icon: BriefcaseBusiness,
      title: 'Experiences',
      description:
        experience
          .map(experience => experience.company)
          .filter(Boolean)
          .join(' · ') || 'No public experience listed'
    },
    {
      icon: CodeXml,
      title: 'Skills',
      description:
        skills
          .map(skill => skill.name)
          .filter(Boolean)
          .join(', ') || 'No public skills listed'
    }
  ];

  return (
    <motion.div
      id="about"
      className="w-full px-[12%] py-10 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mb-2 text-lg font-Ovo"
      >
        Introduction
      </motion.h4>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center text-5xl font-Ovo"
      >
        About Me
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex w-full flex-col lg:flex-row items-center gap-10 my-5"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-64 sm:w-80 rounded-3xl max-w-none lg:-mt-20"
        >
          <ContentImage
            src={profileImage}
            alt={profile?.name ? `${profile.name} profile` : 'Profile'}
            width={320}
            height={400}
            className="w-full rounded-3xl"
            fallback={
              <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl bg-gray-200 text-6xl font-semibold text-gray-500 dark:bg-darkHover dark:text-white">
                {profile?.name?.slice(0, 1)?.toUpperCase() || '?'}
              </div>
            }
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex-1"
        >
          <p className="mb-10 max-w-2xl font-Ovo">
            {profile?.bio ||
              'Portfolio information is temporarily unavailable.'}
          </p>
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
          >
            {facts.map(({ icon: Icon, title, description }) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50"
                key={title}
              >
                <Icon aria-hidden="true" className="mt-3 h-7 w-7" />
                <h3 className="my-4 font-semibold text-gray-700 dark:text-white ">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm dark:text-white/80">
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ul>
          <motion.h4
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.5 }}
            className="my-6 text-gray-700 font-Ovo dark:text-white/80"
          >
            Skills
          </motion.h4>
          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 sm:gap-5"
          >
            {skills.map((skill, index) => (
              <motion.li
                whileHover={{ scale: 1.1 }}
                className="flex justify-center items-center w-12 aspect-square border border-gray-700 rounded-lg cursor-pointer hover:-translate-y-1 duration-500 "
                key={skill._id || skill.name || index}
              >
                <ContentImage
                  src={imageUrl(skill.image)}
                  alt={skill.name}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain sm:h-7 sm:w-7"
                  fallback={
                    <span className="text-sm font-semibold">
                      {skill.name?.slice(0, 1)?.toUpperCase() || '?'}
                    </span>
                  }
                />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
