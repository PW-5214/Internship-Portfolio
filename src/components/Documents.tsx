import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from 'lucide-react';
import { documents, type DocumentRecord } from '../data/documents';

export function Documents() {
  const [previewDoc, setPreviewDoc] = useState<DocumentRecord | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!previewDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [previewDoc]);

  return (
    <section
      id="documents"
      className="border-b border-[#E7E7E5] bg-[#F5F5F3]/60 py-14 sm:py-[68px]"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <h2 className="heading-section font-bold text-[#18181B]">
            Internship Documents
          </h2>
          <p className="mt-2 text-[15px] text-[#63636B] sm:text-base">
            Official offer and completion records from RS’s Two Registers (OPC) Pvt. Ltd.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {documents.map((doc) => {
            const isAvailable = Boolean(doc.fileUrl && doc.fileUrl.trim().length > 0);
            const displayStatus = isAvailable ? 'Available' : doc.status;

            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E7E7E5] bg-white p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E7E7E5] bg-[#EEF3FA] text-[#315B96]">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#18181B] sm:text-lg">
                        {doc.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#63636B]">
                        {doc.organization}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      isAvailable
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'border-[#E7E7E5] bg-[#F5F5F3] text-[#63636B]'
                    }`}
                  >
                    {isAvailable ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {displayStatus}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#F5F5F3] pt-4">
                  {isAvailable ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#315B96] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#274A7A]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                      <a
                        href={doc.fileUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:bg-[#F5F5F3]"
                      >
                        <Download className="h-3.5 w-3.5 text-[#63636B]" />
                        <span>Download</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-4 py-2 text-xs font-medium text-[#63636B]/55"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-4 py-2 text-xs font-medium text-[#63636B]/55"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* PDF Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-preview-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              onClick={() => setPreviewDoc(null)}
              className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-xs"
            />

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E7E7E5] bg-white shadow-xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#E7E7E5] px-5 py-4">
                <div>
                  <h3 id="doc-preview-title" className="text-base font-bold text-[#18181B]">
                    {previewDoc.title}
                  </h3>
                  <p className="text-xs text-[#63636B]">{previewDoc.organization}</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] px-3 py-1.5 text-xs font-medium text-[#18181B] hover:bg-[#F5F5F3]"
                  >
                    <span>Open Tab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="Close document preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E7E7E5] bg-[#FAFAF8] text-[#63636B] hover:text-[#18181B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#F5F5F3] p-2">
                <iframe
                  src={previewDoc.fileUrl}
                  title={previewDoc.title}
                  className="h-[68vh] w-full rounded-xl border border-[#E7E7E5] bg-white"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
