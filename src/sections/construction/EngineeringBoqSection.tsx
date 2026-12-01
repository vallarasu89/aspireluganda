import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  CloudUpload,
  FileSpreadsheet,
  SendHorizontal,
  ShieldCheck,
  Timer,
  Truck,
  X,
} from 'lucide-react';
import { FadeInView } from '../../components/common/MotionPrimitives';
import {
  boqFastTrackSchema,
  type BoqFastTrackFormValues,
} from '../../schemas/boqFastTrack';

const SCOPE_OPTIONS = [
  'Complete BOQ (Multiple Categories)',
  'Autodesk & BIM Software Licensing',
  'Topcon Surveying Equipment & Drones',
  'Road & Civil Construction Supplies',
  'PPE & Site Safety Compliance Gear',
];

const HIGHLIGHTS = [
  {
    id: 'sla',
    icon: Timer,
    title: '24-Hour SLA for Tender Submissions',
    description: 'Fast turnarounds to help contractors meet pressing PPDA deadlines.',
  },
  {
    id: 'mobilization',
    icon: Truck,
    title: 'Upcountry Mobilization',
    description: 'Delivery networks covering Gulu, Mbarara, Fort Portal, Jinja, Mbale, and Arua.',
  },
  {
    id: 'guarantee',
    icon: ShieldCheck,
    title: 'Authorized Guarantee',
    description: 'Official warranty cards and genuine manufacturer software licensing keys.',
  },
];

const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;

export function EngineeringBoqSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState<BoqFastTrackFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BoqFastTrackFormValues>({
    resolver: zodResolver(boqFastTrackSchema),
    defaultValues: {
      contactName: '',
      organization: '',
      email: '',
      phone: '',
      procurementScope: SCOPE_OPTIONS[0],
      deliveryLocation: '',
      notes: '',
    },
  });

  const validateAndAttachFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError('File size exceeds the 25MB limit.');
      return;
    }
    setFileError(null);
    setSelectedFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateAndAttachFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setIsDragging(false);
    validateAndAttachFile(e.dataTransfer.files?.[0]);
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const onSubmit = (data: BoqFastTrackFormValues) => {
    setSubmitted(data);
    reset();
    setSelectedFile(null);
    setFileError(null);
  };

  return (
    <section
      id="boq-fast-track"
      aria-labelledby="boq-fast-track-heading"
      className="bg-[#f4f4fc] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-3.5 sm:px-6 lg:px-8">
        <FadeInView className="rounded-[16px] border border-[#e2e8f5] bg-white p-5 shadow-[0_8px_32px_rgba(17,37,135,0.06)] sm:p-8 lg:p-11">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Info Column (5 cols) */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                {/* Top Pill Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e8ebf5] px-3 py-1 font-[var(--font-body)] text-[11px] font-semibold text-[#112587]">
                  <FileSpreadsheet className="size-3.5 shrink-0 text-[#112587]" />
                  <span>Fast Project Quotation Engine</span>
                </div>

                {/* Main Heading */}
                <h2
                  id="boq-fast-track-heading"
                  className="mt-4 font-[var(--font-heading)] text-[26px] font-bold leading-tight tracking-[-0.4px] text-[#0f172a] xs:text-[28px] sm:text-[32px]"
                >
                  BOQ &amp; RFP Fast Track
                </h2>

                {/* Description */}
                <p className="mt-3 font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e] sm:text-[14px] sm:leading-[23px]">
                  Upload your Bill of Quantities (Excel, PDF, or CAD schedules). Our civil
                  procurement engineers will itemize costs, verify technical compliance, and return a
                  comprehensive quotation.
                </p>

                {/* 3 Key Highlights */}
                <div className="mt-7 space-y-5">
                  {HIGHLIGHTS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="flex items-start gap-3">
                        <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-[#112587]">
                          <Icon className="size-4.5" strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="font-[var(--font-heading)] text-[13.5px] font-bold leading-[19px] text-[#0f172a] sm:text-[14px]">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 font-[var(--font-body)] text-[12px] leading-[18px] text-[#555b6e] sm:text-[12.5px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Partner Strip */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#eef1f8] bg-[#f8f9ff] px-3.5 py-2.5">
                <div className="flex items-center gap-2 font-[var(--font-body)] text-[12px] font-semibold text-[#1e293b]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#059669]" />
                  <span>Official Partner: Autodesk &amp; Topcon</span>
                </div>
                <span className="font-[var(--font-body)] text-[11.5px] font-medium text-[#64748b]">
                  Kampala HQ
                </span>
              </div>
            </div>

            {/* Right Form Container (7 cols) */}
            <div className="rounded-[12px] border border-[#e7ebf6] bg-[#f4f5fc] p-4.5 sm:p-6 lg:col-span-7 lg:p-7">
              {submitted ? (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center py-8 text-center">
                  <div className="flex size-14 items-center justify-center rounded-full bg-[#ecfdf5] text-[#059669]">
                    <CheckCircle2 className="size-8" />
                  </div>
                  <h3 className="mt-4 font-[var(--font-heading)] text-[20px] font-bold text-[#0f2482]">
                    BOQ &amp; Specifications Received
                  </h3>
                  <p className="mt-2 max-w-[440px] font-[var(--font-body)] text-[13.5px] leading-[22px] text-[#555b6e]">
                    Thank you, <strong className="text-[#0f2482]">{submitted.contactName}</strong>.
                    Our civil engineering desk is reviewing the submission for{' '}
                    <strong className="text-[#0f2482]">{submitted.organization}</strong> and will
                    respond within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-6 rounded-[8px] bg-[#17227c] px-5 py-2.5 font-[var(--font-body)] text-[13px] font-bold text-white transition-colors hover:bg-[#111b63] cursor-pointer"
                  >
                    Submit Another BOQ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3.5" noValidate>
                  {/* Row 1: Contact Name & Organization */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="boq-contactName"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Contact Name <span className="text-[#0f2482]">*</span>
                      </label>
                      <input
                        id="boq-contactName"
                        type="text"
                        {...register('contactName')}
                        placeholder="Eng. Robert Mukasa"
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                      />
                      {errors.contactName && (
                        <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                          {errors.contactName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="boq-organization"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Organization / Contractor <span className="text-[#0f2482]">*</span>
                      </label>
                      <input
                        id="boq-organization"
                        type="text"
                        {...register('organization')}
                        placeholder="e.g. Dott Services Ltd"
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                      />
                      {errors.organization && (
                        <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                          {errors.organization.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Corporate Email & Phone */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="boq-email"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Official Corporate Email <span className="text-[#0f2482]">*</span>
                      </label>
                      <input
                        id="boq-email"
                        type="email"
                        {...register('email')}
                        placeholder="rmukasa@company.ug"
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="boq-phone"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Phone Number / WhatsApp <span className="text-[#0f2482]">*</span>
                      </label>
                      <input
                        id="boq-phone"
                        type="tel"
                        {...register('phone')}
                        placeholder="+256 700 000 000"
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Procurement Scope & Project Delivery Location */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="boq-scope"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Procurement Scope <span className="text-[#0f2482]">*</span>
                      </label>
                      <select
                        id="boq-scope"
                        {...register('procurementScope')}
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-2.5 font-[var(--font-body)] text-[12.5px] font-medium text-[#1e293b] focus:border-[#17227c] focus:outline-none"
                      >
                        {SCOPE_OPTIONS.map((scope) => (
                          <option key={scope} value={scope}>
                            {scope}
                          </option>
                        ))}
                      </select>
                      {errors.procurementScope && (
                        <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                          {errors.procurementScope.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="boq-location"
                        className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                      >
                        Project Delivery Location
                      </label>
                      <input
                        id="boq-location"
                        type="text"
                        {...register('deliveryLocation')}
                        placeholder="e.g. Kampala / Jinja Expressway"
                        className="mt-1 h-[38px] w-full rounded-[6px] border border-[#e2e8f5] bg-white px-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 4: Dashed BOQ File Upload Dropzone */}
                  <div>
                    <label
                      htmlFor="boq-file-input"
                      className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                    >
                      Attach BOQ File, Drawings, or Equipment Spec (.xlsx, .pdf, .dwg)
                    </label>
                    <input
                      ref={fileInputRef}
                      id="boq-file-input"
                      type="file"
                      accept=".pdf,.xlsx,.xls,.doc,.docx,.dwg,.dxf,.zip"
                      onChange={handleFileChange}
                      className="sr-only"
                    />

                    {selectedFile ? (
                      <div className="mt-1.5 flex items-center justify-between rounded-[8px] border border-[#cbd5e1] bg-white px-3.5 py-3">
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          <FileSpreadsheet className="size-5 shrink-0 text-[#17227c]" />
                          <div className="truncate font-[var(--font-body)]">
                            <p className="truncate text-[12.5px] font-semibold text-[#0f172a]">
                              {selectedFile.name}
                            </p>
                            <p className="text-[11px] text-[#64748b]">
                              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          aria-label="Remove attached file"
                          className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-red-600 cursor-pointer"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={`mt-1.5 flex w-full flex-col items-center justify-center rounded-[8px] border-2 border-dashed px-4 py-5 text-center transition-colors cursor-pointer ${
                          isDragging
                            ? 'border-[#17227c] bg-[#edf2fc]'
                            : 'border-[#cbd5e1] bg-white hover:border-[#17227c]'
                        }`}
                      >
                        <CloudUpload className="size-6 text-[#17227c]" strokeWidth={2} />
                        <span className="mt-1.5 font-[var(--font-body)] text-[12.5px] font-semibold text-[#0f172a]">
                          Click to browse or drop your document here
                        </span>
                        <span className="mt-0.5 font-[var(--font-body)] text-[11px] text-[#64748b]">
                          PDF, Excel, Word, or CAD zip up to 25MB
                        </span>
                      </button>
                    )}

                    {fileError && (
                      <p className="mt-1 font-[var(--font-body)] text-[11px] text-red-600">
                        {fileError}
                      </p>
                    )}
                  </div>

                  {/* Row 5: Additional Notes */}
                  <div>
                    <label
                      htmlFor="boq-notes"
                      className="block font-[var(--font-body)] text-[11.5px] font-semibold text-[#1e293b]"
                    >
                      Additional Notes or Tender Specifications
                    </label>
                    <textarea
                      id="boq-notes"
                      rows={3}
                      {...register('notes')}
                      placeholder="Specify required license seats, bitumen volume grades, or tender deadline..."
                      className="mt-1 w-full resize-none rounded-[6px] border border-[#e2e8f5] bg-white p-3 font-[var(--font-body)] text-[12.5px] text-[#1e293b] placeholder:text-[#94a3b8] focus:border-[#17227c] focus:outline-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[8px] bg-[#17227c] px-5 font-[var(--font-body)] text-[13.5px] font-bold text-white shadow-xs transition-colors hover:bg-[#111b63] active:scale-[0.99] disabled:opacity-70 cursor-pointer"
                  >
                    <SendHorizontal className="size-4" />
                    <span>Submit Specifications for Quotation</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
