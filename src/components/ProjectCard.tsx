'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Play, Video, Youtube } from 'lucide-react';
import Image from 'next/image';
import { ProjectType } from '@/data/portfolio';
import { useTranslation } from '@/hooks/useTranslation';
import { useState } from 'react';

const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.17 8.17 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
  </svg>
);

interface ProjectCardProps {
  project: ProjectType;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
        {!imageError ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white text-6xl opacity-50">
            🖼️
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed line-clamp-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3">
          {/* Play Game / Demo Button */}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-800 shadow-md hover:shadow-lg transition-all"
            >
              <Play size={18} />
              <span>{t.buttons.playGame}</span>
            </a>
          )}

          {/* Video Demo Button */}
          {project.links.video && (
            <a
              href={project.links.video}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-lg font-semibold hover:from-pink-600 hover:to-pink-800 shadow-md hover:shadow-lg transition-all"
            >
              <Video size={18} />
              <span>{t.buttons.videoDemo}</span>
            </a>
          )}

          {/* Live Demo Button */}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-800 shadow-md hover:shadow-lg transition-all"
            >
              <ExternalLink size={18} />
              <span>{t.buttons.liveDemo}</span>
            </a>
          )}

          {/* GitHub Button */}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-800 shadow-md hover:shadow-lg transition-all"
            >
              <Github size={18} />
              <span>{t.buttons.github}</span>
            </a>
          )}

          {/* Youtube Button */}
          {project.links.channel && (
            <a
              href={project.links.channel}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#FF0000] to-[#CC0000] text-white rounded-lg font-semibold hover:from-[#CC0000] hover:to-[#990000] shadow-md hover:shadow-lg transition-all"
            >
              <Youtube size={18} />
              <span>{t.buttons.channel}</span>
            </a>
          )}

          {/* Tiktok Button */}
          {project.links.tiktok && (
            <a
              href={project.links.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gray-900 to-black text-white rounded-lg font-semibold hover:from-black hover:to-gray-800 shadow-md hover:shadow-lg transition-all"
            >
              <TikTokIcon size={18} />
              <span>{t.buttons.tiktok}</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
