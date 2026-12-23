import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenText,
  ExternalLink,
  GitPullRequest,
  Images,
  Lock,
} from 'lucide-react';
import {
  companyWebsiteFeature,
  plannedProject,
  projects,
  type ProjectItem,
} from '../data/projects';
import { ProjectModal } from './ProjectModal';

function ProjectCardVisual({ project }: { project: ProjectItem }) {
  const primaryImage = project.images[0];

  if (primaryImage) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F5F5F3] p-2.5">
        <img
          src={primaryImage.src}
          alt={primaryImage.alt}
          className="h-full w-full rounded-lg border border-[#E7E7E5]/80 bg-white object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {project.images.length > 1 && (
          <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-lg border border-[#E7E7E5] bg-white/95 px-2 py-0.5 text-[11px] font-medium text-[#18181B] shadow-2xs">
            <Images className="h-3 w-3 text-[#315B96]" />
            <span>{project.images.length}</span>
          </span>
        )}
      </div>
    );
  }

  /* Authorized official logos on a restrained neutral cover */
  if (project.coverLogos && project.coverLogos.length > 0) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#FAFAF8] p-4 transition-colors duration-200 group-hover:bg-[#F5F5F3]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[#63636B] uppercase">
            {project.category}
          </span>
          {project.requiresAuth && (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#E7E7E5] bg-white px-2 py-0.5 text-[10px] font-medium text-[#63636B]">
              <Lock className="h-2.5 w-2.5 text-[#315B96]" />
              <span>Authorized</span>
            </span>
          )}
        </div>

        <div className="my-auto flex items-center justify-center gap-5 rounded-xl border border-[#E7E7E5] bg-white px-5 py-4 shadow-[0_1px_4px_rgba(24,24,27,0.03)] transition-transform duration-300 group-hover:scale-[1.015]">
          {project.coverLogos.map((logo) => (
            <img
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              className={
                project.coverLogos && project.coverLogos.length > 1
                  ? 'h-10 max-w-[46%] object-contain'
                  : 'h-12 max-w-[82%] object-contain'
              }
            />
          ))}
        </div>

        {project.coverTagline && (
          <p className="truncate text-center text-[11px] font-medium text-[#63636B]">
            {project.coverTagline}
          </p>
        )}
      </div>
    );
  }

  /* Minimal typographic cover for projects without public logos or screenshots */
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAFAF8] p-4 transition-colors duration-200 group-hover:bg-[#F5F5F3]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold tracking-[0.12em] text-[#63636B] uppercase">
          {project.category}
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E7E5] bg-white text-[#315B96]">
          <BookOpenText className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="my-auto rounded-xl border border-[#E7E7E5] bg-white px-4 py-4">
        <p className="font-display text-lg font-bold tracking-tight text-[#18181B]">
          {project.name}
        </p>
        {project.coverTagline && (
          <p className="mt-1 text-xs text-[#63636B]">{project.coverTagline}</p>
        )}
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-[#63636B]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#315B96]/70" />
        <span>Structured Text Corpus</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const companyModalItem: ProjectItem = {
    id: 'two-registers-website',
    name: companyWebsiteFeature.title,
    category: companyWebsiteFeature.category,
    description: companyWebsiteFeature.description,
    contributions: companyWebsiteFeature.contributions,
    technologies: companyWebsiteFeature.technologies,
    liveUrl: companyWebsiteFeature.liveUrl,
    prUrl: companyWebsiteFeature.prUrl,
    prPubliclyAccessible: companyWebsiteFeature.prPubliclyAccessible,
    companyLogoUrl: companyWebsiteFeature.logoUrl,
    images: companyWebsiteFeature.images,
  };

  return (
    <section
      id="projects"
      className="border-b border-[#E7E7E5] bg-[#F5F5F3]/60 py-14 sm:py-[68px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-9 max-w-2xl">
          <h2 className="heading-section font-bold text-[#18181B]">
            My Internship Work
          </h2>
          <p className="mt-2 text-[15px] text-[#63636B] sm:text-base">
            A selection of projects and assignments I contributed to during my internship.
          </p>
        </div>

        {/* Featured Two Registers Website Entry (enabled once PR contributions are verified) */}
        {companyWebsiteFeature.enabled && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className="group mb-6 grid overflow-hidden rounded-2xl border border-[#E7E7E5] bg-white md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(companyModalItem)}
              aria-label={`Open details for ${companyWebsiteFeature.title}`}
              className="aspect-[16/10] w-full overflow-hidden border-b border-[#E7E7E5] bg-[#F5F5F3] p-2.5 text-left md:col-span-5 md:aspect-auto md:border-r md:border-b-0"
            >
              <img
                src={companyWebsiteFeature.images[0]?.src}
                alt={companyWebsiteFeature.images[0]?.alt ?? companyWebsiteFeature.title}
                className="h-full w-full rounded-lg border border-[#E7E7E5]/80 bg-white object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>

            <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src={companyWebsiteFeature.logoUrl}
                    alt="Two Registers Logo"
                    className="h-6 w-auto object-contain"
                  />
                  <span className="text-[11px] font-semibold tracking-wider text-[#315B96] uppercase">
                    {companyWebsiteFeature.category}
                  </span>
                </div>

                <h3 className="mt-2.5 text-xl font-bold text-[#18181B]">
                  {companyWebsiteFeature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#63636B]">
                  {companyWebsiteFeature.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F5F5F3] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(companyModalItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#315B96] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#274A7A]"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={companyWebsiteFeature.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#315B96]/40 hover:text-[#315B96]"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {companyWebsiteFeature.prPubliclyAccessible &&
                  companyWebsiteFeature.prUrl && (
                    <a
                      href={companyWebsiteFeature.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E5] bg-white px-3.5 py-2 text-xs font-medium text-[#63636B] transition-colors hover:text-[#18181B]"
                    >
                      <GitPullRequest className="h-3.5 w-3.5" />
                      <span>View GitHub PR</span>
                    </a>
                  )}
              </div>
            </div>
          </motion.article>
        )}

        {/* 3 / 2 / 1 Responsive Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.22,
                delay: prefersReducedMotion ? 0 : idx * 0.03,
              }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E7E5] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4D4D2] hover:shadow-[0_6px_20px_rgba(24,24,27,0.05)]"
            >
              {/* 16:10 Image Container */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open details for ${project.name}`}
                className="aspect-[16/10] w-full overflow-hidden border-b border-[#E7E7E5] text-left focus:outline-none"
              >
                <ProjectCardVisual project={project} />
              </button>

              {/* Minimal Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#315B96] uppercase">
                    {project.category}
                  </span>

                  <h3 className="mt-1.5 text-[19px] font-bold leading-snug text-[#18181B]">
                    {project.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#63636B]">
                    {project.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center justify-between border-t border-[#F5F5F3] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18181B] transition-colors hover:text-[#315B96]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        project.requiresAuth
                          ? `${project.name} (Access may require authorization)`
                          : `Visit ${project.name}`
                      }
                      aria-label={`Open ${project.name} website in new tab`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E7E5] bg-[#FAFAF8] text-[#63636B] transition-colors hover:border-[#315B96]/40 hover:text-[#315B96]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* PROJECT 07 — Global Enterprise (Compact Horizontal Planned Entry) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          className="mt-6 rounded-2xl border border-[#E7E7E5] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-semibold tracking-wider text-[#63636B] uppercase">
                  {plannedProject.category}
                </span>
                <span className="rounded-full border border-[#E7E7E5] bg-[#EEF3FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#315B96]">
                  {plannedProject.status}
                </span>
              </div>

              <h3 className="mt-1.5 text-[19px] font-bold text-[#18181B]">
                {plannedProject.name} — {plannedProject.title}
              </h3>

              <p className="mt-1.5 text-sm leading-relaxed text-[#63636B]">
                {plannedProject.description}{' '}
                <span className="text-[13px] text-[#63636B]/90">
                  (Planned scope — not yet implemented.)
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {plannedProject.plannedScope.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[#E7E7E5] bg-[#FAFAF8] px-2.5 py-1 text-xs font-medium text-[#63636B]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
