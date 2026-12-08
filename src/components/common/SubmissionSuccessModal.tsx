import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export interface SubmissionSuccessModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  recipientName?: string;
  message?: string;
}

export function SubmissionSuccessModal({
  open,
  onClose,
  title = 'Request Submitted!',
  recipientName,
  message = 'Our team has received your enquiry and will respond within 24 business hours.',
}: SubmissionSuccessModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 p-4 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="submission-success-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[16px] border border-[#e5e7eb] bg-white p-7 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className="absolute right-4 top-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#161b2a]"
            >
              <X size={18} />
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.1 }}
              className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#10b981]"
            >
              <CheckCircle2 size={32} />
            </motion.div>

            <h3
              id="submission-success-title"
              className="mt-4 font-[var(--font-heading)] text-[22px] font-bold text-[#161b2a]"
            >
              {title}
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-[14.5px] leading-[22px] text-[#4b5563]">
              {recipientName ? (
                <>
                  Thank you, <span className="font-semibold text-[#112587]">{recipientName}</span>.{' '}
                </>
              ) : null}
              {message}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-[#112587] px-6 font-[var(--font-heading)] text-[14px] font-semibold text-white transition-colors hover:bg-[#0d1d6b]"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const SUBMISSION_SUCCESS_EVENT = 'aspirel:form-submit-success';

interface SubmissionEventDetail {
  formType?: string;
  recipientName?: string;
}

export function notifySubmissionSuccess(detail: SubmissionEventDetail) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<SubmissionEventDetail>(SUBMISSION_SUCCESS_EVENT, { detail }),
    );
  }
}

export function GlobalSubmissionSuccessModal() {
  const [modalState, setModalState] = useState<{
    open: boolean;
    recipientName?: string;
  }>({ open: false });

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<SubmissionEventDetail>;
      setModalState({
        open: true,
        recipientName: customEvent.detail?.recipientName,
      });
    };

    window.addEventListener(SUBMISSION_SUCCESS_EVENT, handler);
    return () => window.removeEventListener(SUBMISSION_SUCCESS_EVENT, handler);
  }, []);

  return (
    <SubmissionSuccessModal
      open={modalState.open}
      recipientName={modalState.recipientName}
      onClose={() => setModalState({ open: false })}
    />
  );
}
