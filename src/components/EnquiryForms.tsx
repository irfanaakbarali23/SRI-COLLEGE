import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  PhoneCall,
  Send,
} from 'lucide-react';
import { ACADEMIC_PROGRAMS, INSTITUTION_INFO } from '../data/institutionData';
import { useToast } from './ToastContext';

interface AdmissionFormProps {
  defaultCourse?: string;
}

export const AdmissionEnquiryForm: React.FC<AdmissionFormProps> = ({
  defaultCourse = '',
}) => {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    email: '',
    mobile: '',
    courseInterested: defaultCourse || ACADEMIC_PROGRAMS[0].name,
    qualification: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{
    referenceCode: string;
    submittedAt: string;
  } | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setForm((prev) => ({ ...prev, courseInterested: defaultCourse }));
    }
  }, [defaultCourse]);

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student full name.';
    }
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.mobile.replace(/[\s\-()]/g, '');
    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(digits) && !/^\+?\d{10,14}$/.test(digits)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.courseInterested.trim()) {
      nextErrors.courseInterested = 'Please select a course.';
    }
    if (form.qualification.trim().length < 2) {
      nextErrors.qualification = 'Please enter educational qualification (e.g., 10th / 12th).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setReceipt(null);

    if (!validateClient()) {
      showToast({
        type: 'error',
        title: 'Validation Required',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries/admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        const message =
          data.error || 'Unable to submit your enquiry. Please try again.';
        setSubmitError(message);
        showToast({
          type: 'error',
          title: 'Submission Failed',
          message,
        });
        return;
      }

      setReceipt({
        referenceCode: data.referenceCode,
        submittedAt: data.submittedAt,
      });
      setForm({
        studentName: '',
        parentName: '',
        email: '',
        mobile: '',
        courseInterested: defaultCourse || ACADEMIC_PROGRAMS[0].name,
        qualification: '',
        message: '',
      });
      setErrors({});
      showToast({
        type: 'success',
        title: 'Admission Enquiry Submitted',
        message: `Reference ${data.referenceCode} has been saved.`,
      });
    } catch {
      const fallbackError =
        'Network error while connecting to the admission server. Please try again or call +91 99 623 623 99.';
      setSubmitError(fallbackError);
      showToast({
        type: 'error',
        title: 'Connection Error',
        message: fallbackError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-[#102B50]">
          Admission Enquiry Form
        </h3>
        <p className="text-sm text-slate-600 mt-1">
          Submit your details to receive course guidance and admission schedule updates from{' '}
          {INSTITUTION_INFO.officialName}.
        </p>
      </div>

      {receipt && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-[#16845B]/30 bg-[#16845B]/5 p-4 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#16845B] mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#102B50]">
              Enquiry Recorded Successfully · Reference{' '}
              <span className="font-mono tabular-nums">{receipt.referenceCode}</span>
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Our admission office will review your enquiry. For immediate assistance, call{' '}
              <a
                href={INSTITUTION_INFO.mobileHref}
                className="font-medium text-[#16845B] underline"
              >
                {INSTITUTION_INFO.mobileDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
          <p className="text-sm text-red-800">{submitError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="adm-student-name"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Student Name <span className="text-red-600">*</span>
            </label>
            <input
              id="adm-student-name"
              type="text"
              required
              value={form.studentName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, studentName: e.target.value }))
              }
              placeholder="Enter student full name"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.studentName ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.studentName && (
              <p className="text-xs text-red-600 mt-1">{errors.studentName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="adm-parent-name"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Parent / Guardian Name <span className="text-red-600">*</span>
            </label>
            <input
              id="adm-parent-name"
              type="text"
              required
              value={form.parentName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, parentName: e.target.value }))
              }
              placeholder="Enter parent or guardian name"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.parentName ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.parentName && (
              <p className="text-xs text-red-600 mt-1">{errors.parentName}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="adm-email"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="adm-email"
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="example@email.com"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.email ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="adm-mobile"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id="adm-mobile"
              type="tel"
              required
              value={form.mobile}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, mobile: e.target.value }))
              }
              placeholder="+91 98765 43210"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.mobile ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.mobile && (
              <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="adm-course"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Course Interested In <span className="text-red-600">*</span>
            </label>
            <select
              id="adm-course"
              value={form.courseInterested}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, courseInterested: e.target.value }))
              }
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.courseInterested ? 'border-red-500' : 'border-slate-300'
              }`}
            >
              <optgroup label="Pharmacy Education">
                {ACADEMIC_PROGRAMS.filter((p) => p.category === 'pharmacy').map(
                  (p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  )
                )}
              </optgroup>
              <optgroup label="Polytechnic Education">
                {ACADEMIC_PROGRAMS.filter((p) => p.category === 'polytechnic').map(
                  (p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  )
                )}
              </optgroup>
            </select>
            {errors.courseInterested && (
              <p className="text-xs text-red-600 mt-1">
                {errors.courseInterested}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="adm-qualification"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Educational Qualification <span className="text-red-600">*</span>
            </label>
            <input
              id="adm-qualification"
              type="text"
              required
              value={form.qualification}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, qualification: e.target.value }))
              }
              placeholder="e.g., 12th Standard (PCB/PCM) or 10th SSLC"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.qualification ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.qualification && (
              <p className="text-xs text-red-600 mt-1">{errors.qualification}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="adm-message"
            className="block text-xs font-semibold text-[#102B50] mb-1.5"
          >
            Message / Questions
          </label>
          <textarea
            id="adm-message"
            rows={3}
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Share any questions regarding eligibility, scholarships, or campus visit..."
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16845B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#106444] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" aria-hidden="true" />
                Submit Enquiry
              </>
            )}
          </button>

          <a
            href={INSTITUTION_INFO.mobileHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#102B50] px-5 py-3 text-sm font-semibold text-[#102B50] hover:bg-[#102B50] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-4 h-4" aria-hidden="true" />
            Contact Admissions
          </a>
        </div>
      </form>
    </div>
  );
};

export const ContactEnquiryForm: React.FC = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{ referenceCode: string } | null>(null);

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.mobile.replace(/[\s\-()]/g, '');
    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(digits) && !/^\+?\d{10,14}$/.test(digits)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = 'Please enter a message (at least 5 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setReceipt(null);

    if (!validateClient()) {
      showToast({
        type: 'error',
        title: 'Check Form Fields',
        message: 'Please complete all required fields accurately.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        const msg = data.error || 'Unable to send your message.';
        setSubmitError(msg);
        showToast({ type: 'error', title: 'Submission Failed', message: msg });
        return;
      }

      setReceipt({ referenceCode: data.referenceCode });
      setForm({ fullName: '', email: '', mobile: '', subject: '', message: '' });
      setErrors({});
      showToast({
        type: 'success',
        title: 'Message Recorded',
        message: `Reference ${data.referenceCode} saved successfully.`,
      });
    } catch {
      const msg =
        'Unable to reach the server. Please call +91 99 623 623 99 or write to sricollegeofpharmacy@gmail.com.';
      setSubmitError(msg);
      showToast({ type: 'error', title: 'Network Error', message: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
      <h3 className="text-2xl font-bold text-[#102B50]">Send Us a Message</h3>
      <p className="text-sm text-slate-600 mt-1 mb-6">
        Questions about academics, trust initiatives, or campus visits? Reach our administrative desk below.
      </p>

      {receipt && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-[#16845B]/30 bg-[#16845B]/5 p-4 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#16845B] mt-0.5 shrink-0" />
          <p className="text-sm text-[#102B50]">
            Thank you. Your contact enquiry was saved with reference{' '}
            <strong className="font-mono tabular-nums">{receipt.referenceCode}</strong>.
          </p>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-300 bg-red-50 p-4 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
          <p className="text-sm text-red-800">{submitError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cnt-name"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Your Name <span className="text-red-600">*</span>
            </label>
            <input
              id="cnt-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder="Full name"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.fullName ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cnt-mobile"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              id="cnt-mobile"
              type="tel"
              required
              value={form.mobile}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, mobile: e.target.value }))
              }
              placeholder="+91 98765 43210"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.mobile ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.mobile && (
              <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="cnt-email"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="cnt-email"
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              placeholder="you@example.com"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.email ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="cnt-subject"
              className="block text-xs font-semibold text-[#102B50] mb-1.5"
            >
              Subject <span className="text-red-600">*</span>
            </label>
            <input
              id="cnt-subject"
              type="text"
              required
              value={form.subject}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, subject: e.target.value }))
              }
              placeholder="Subject of enquiry"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
                errors.subject ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.subject && (
              <p className="text-xs text-red-600 mt-1">{errors.subject}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="cnt-message"
            className="block text-xs font-semibold text-[#102B50] mb-1.5"
          >
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="cnt-message"
            rows={4}
            required
            value={form.message}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, message: e.target.value }))
            }
            placeholder="Write your message here..."
            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#333333] bg-white focus:border-[#102B50] focus:outline-none ${
              errors.message ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.message && (
            <p className="text-xs text-red-600 mt-1">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B50] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A1E3A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
};
