import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { timelineMilestones } from '../data/timeline';

export function Timeline() {
  const [expandedId, setExpandedId] = useState<string>(timelineMilestones[0].id);
  const { groupPhoto } = portfolioData;
  const hasGroupPhoto = Boolean(groupPhoto.image && groupPhoto.image.trim().length > 0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="border-b border-[#E7E7E5] bg-[#FAFAF8] py-14 sm:py-[68px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-9 max-w-2xl">
          <h2 className="heading-section font-bold text-[#18181B]">
            My Internship Journey
          </h2>
          <p className="mt-2 text-[15px] text-[#63636B] sm:text-base">
            Chronological progression of assignments and technical exposure across the internship term.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Side: Compact Vertical Timeline */}
          <div className="relative pl-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[7px] w-px bg-[#E7E7E5]"
            />

            <div className="space-y-3">
              {timelineMilestones.map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <div key={item.id} className="relative">
                    {/* Small timeline dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-4 -left-6 h-3.5 w-3.5 rounded-full border-2 transition-colors duration-200 ${
                        isOpen
                          ? 'border-[#315B96] bg-[#315B96]'
                          : 'border-[#D4D4D2] bg-[#FAFAF8]'
                      }`}
                    />

                    <div
                      className={`rounded-xl border transition-colors duration-200 ${
                        isOpen
                          ? 'border-[#315B96]/35 bg-white'
                          : 'border-[#E7E7E5] bg-white/75 hover:bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                            <span className="text-xs font-semibold text-[#315B96]">
                              {item.step}.
                            </span>
                            <h3 className="text-sm font-bold text-[#18181B] sm:text-[15px]">
                              {item.title}
                            </h3>
                            <span className="text-xs text-[#63636B]">
                              · {item.dateRange}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] text-[#63636B]">
                            {item.summary}
                          </p>
                        </div>

                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#63636B] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#315B96]' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.2,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden border-t border-[#F5F5F3]"
                          >
                            <div className="px-4 py-3">
                              <p className="text-[13px] leading-relaxed text-[#63636B]">
                                {item.details}
                              </p>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {item.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-[#E7E7E5] bg-[#FAFAF8] px-2 py-0.5 text-[11px] font-medium text-[#18181B]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Dedicated Internship Group Photograph Area */}
          <div className="lg:col-span-5">
            {hasGroupPhoto ? (
              <figure className="overflow-hidden rounded-2xl border border-[#E7E7E5] bg-white">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F5F3]">
                  <img
                    src={groupPhoto.image}
                    alt={groupPhoto.alt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                {groupPhoto.caption && (
                  <figcaption className="border-t border-[#E7E7E5] px-4 py-3 text-xs text-[#63636B]">
                    {groupPhoto.caption}
                  </figcaption>
                )}
              </figure>
            ) : (
              /* Clean, quiet, blank container until user adds group-photo.webp */
              <div
                aria-label="Reserved area for internship group photograph"
                className="h-44 w-full rounded-2xl border border-[#E7E7E5] bg-[#F5F5F3] sm:h-auto sm:aspect-[4/3]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
