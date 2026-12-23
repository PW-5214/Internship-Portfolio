import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GitPullRequest,
  Lock,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ProjectModalDialog({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      } else if (project.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setImageIndex((prev) => (prev + 1) % project.images.length);
        } else if (e.key === 'ArrowLeft') {
          setImageIndex(
            (prev) => (prev - 1 + project.images.length) % project.images.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocusRef.current?.focus();
    };
  }, [project.images.length, isFullscreen, onClose]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (project.images.length <= 1 || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        setImageIndex((prev) => (prev + 1) % project.images.length);
      } else {
        setImageIndex(
          (prev) => (prev - 1 + project.images.length) % project.images.length
        );
      }
    }
    touchStartX.current = null;
  };

  const activeImage = project.images[imageIndex];
  const hasMultipleImages = project.images.length > 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-xs"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 flex max-h-[88vh] w-full max-w-[800px] flex-col overflow-hidden rounded-2xl border border-[#E7E7E5] bg-white shadow-xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E7E5] px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            {project.companyLogoUrl && (
              <img
                src={project.companyLogoUrl}
                alt=""
                className="mt-1 h-7 w-auto shrink-0 object-contain"
              />
            )}
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-[#315B96] uppercase">
                {project.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-1 text-xl font-bold text-[#18181B]"
              >
                {project.name}
              </h3>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] text-[#63636B] transition-colors hover:bg-[#F5F5F3] hover:text-[#18181B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Image Gallery */}
          {activeImage && (
            <div className="space-y-2.5">
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative overflow-hidden rounded-xl border border-[#E7E7E5] bg-[#F5F5F3]"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-[360px] w-full bg-white object-contain"
                />

                {/* Counter & Fullscreen Button */}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {hasMultipleImages && (
                    <span className="rounded-lg border border-[#E7E7E5] bg-white/92 px-2.5 py-1 text-xs font-medium text-[#18181B] backdrop-blur-xs">
                      {imageIndex + 1} / {project.images.length}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(true)}
                    aria-label="Open fullscreen image preview"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#E7E7E5] bg-white/92 text-[#18181B] backdrop-blur-xs transition-colors hover:bg-white"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Prev / Next Gallery Controls */}
                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setImageIndex(
                          (prev) =>
                            (prev - 1 + project.images.length) %
                            project.images.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute top-1/2 left-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E7E5] bg-white/92 text-[#18181B] shadow-xs transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setImageIndex((prev) => (prev + 1) % project.images.length)
                      }
                      aria-label="Next image"
                      className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E7E5] bg-white/92 text-[#18181B] shadow-xs transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {activeImage.caption && (
                <p className="text-xs text-[#63636B]">{activeImage.caption}</p>
              )}

              {/* Thumbnails */}
              {hasMultipleImages && (
                <div className="flex flex-wrap gap-2">
                  {project.images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setImageIndex(i)}
                      aria-label={`View image ${i + 1}: ${img.caption ?? img.alt}`}
                      className={`overflow-hidden rounded-lg border transition-all ${
                        i === imageIndex
                          ? 'border-[#315B96] ring-2 ring-[#315B96]/25'
                          : 'border-[#E7E7E5] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt=""
                        className="h-12 w-20 bg-[#F5F5F3] object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <p className="text-[15px] leading-relaxed text-[#18181B]">
              {project.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#63636B] uppercase">
              My Contributions
            </h4>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {project.contributions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#18181B]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#315B96]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wider text-[#63636B] uppercase">
              Technologies Used
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#E7E7E5] bg-[#FAFAF8] px-3 py-1 text-xs font-medium text-[#18181B]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.requiresAuth && project.authNote && (
            <div className="flex items-center gap-2 rounded-xl border border-[#E7E7E5] bg-[#EEF3FA] px-3.5 py-2.5 text-xs text-[#315B96]">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>{project.authNote}</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E7E5] bg-[#FAFAF8] px-5 py-3.5 sm:px-6">
          <span className="text-xs text-[#63636B]">
            Team project contribution at Two Registers Pvt. Ltd.
          </span>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E7E7E5] bg-white px-4 py-2 text-xs font-medium text-[#63636B] transition-colors hover:text-[#18181B]"
            >
              Close
            </button>
            {project.prPubliclyAccessible && project.prUrl && (
              <a
                href={project.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E5] bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:border-[#315B96]/40 hover:text-[#315B96]"
              >
                <GitPullRequest className="h-3.5 w-3.5" />
                <span>View GitHub PR</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#315B96] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#274A7A]"
              >
                <span>
                  {project.requiresAuth ? 'Open Platform' : 'Visit Live Website'}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Image Lightbox */}
      {isFullscreen && activeImage && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            aria-label="Exit fullscreen preview"
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25"
          >
            <Minimize2 className="h-4 w-4" />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[94vw] rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModalDialog
          key={project.id}
          project={project}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
