import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileText,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { TechStrip } from './TechStrip';

export function Hero() {
  const { personal } = portfolioData;
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="overview"
      className="border-b border-[#E7E7E5] bg-[#FAFAF8] pt-10 pb-10 sm:pt-14 sm:pb-12"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Side */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-[#315B96] uppercase">
              {personal.introLabel}
            </p>

            <h1 className="heading-hero mt-3 font-extrabold text-[#18181B]">
              {personal.displayName}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-semibold text-[#18181B] sm:text-lg">
              <span>{personal.role}</span>
              <span className="text-[#D4D4D2]">·</span>
              <span className="text-[#63636B] font-medium">
                {personal.companyShort}
              </span>
            </div>

            <p className="mt-4 max-w-xl leading-relaxed text-[#63636B]">
              {personal.summary}
            </p>

            {/* Compact Metadata Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#63636B] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#315B96]" />
                <span>Status: {personal.status}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#315B96]" />
                <span>{personal.location}</span>
              </span>
            </div>

            {/* Primary & Outlined CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#315B96] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#274A7A]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('documents')}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E7E5] bg-white px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#D4D4D2] hover:bg-[#F5F5F3]"
              >
                <FileText className="h-4 w-4 text-[#63636B]" />
                <span>View Documents</span>
              </button>
            </div>
          </motion.div>

          {/* Right Side: Minimal Company Identity Area */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#E7E7E5] bg-white p-6 shadow-[0_2px_12px_rgba(24,24,27,0.03)] sm:p-7">
              <div className="flex flex-col items-center rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-6 py-7 text-center">
                <img
                  src={personal.companyLogoUrl}
                  alt="RS's Two Registers (OPC) Pvt. Ltd. Logo"
                  className="h-16 w-auto object-contain"
                />
                <p className="mt-4 font-display text-base font-bold text-[#18181B]">
                  {personal.organizationFull}
                </p>
                <p className="mt-0.5 text-xs text-[#63636B]">
                  {personal.domain}
                </p>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4 border-b border-[#F5F5F3] pb-2.5">
                  <span className="text-[13px] text-[#63636B]">Scheduled Duration</span>
                  <span className="text-[13px] font-medium text-[#18181B]">
                    1 June – 30 Dec 2026
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 pt-0.5">
                  <span className="text-[13px] text-[#63636B]">Official Website</span>
                  <a
                    href={personal.companyWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#315B96] transition-colors hover:underline"
                  >
                    <span>tworegisters.com</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <TechStrip />
      </div>
    </section>
  );
}
