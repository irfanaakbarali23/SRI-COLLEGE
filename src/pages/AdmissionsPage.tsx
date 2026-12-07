import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Cpu,
  FileText,
  FlaskConical,
  Phone,
} from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  INSTITUTION_INFO,
} from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { AdmissionEnquiryForm } from '../components/EnquiryForms';
import { FaqAccordion } from '../components/FaqAccordion';

export const AdmissionsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const defaultCourse = searchParams.get('course') || '';

  return (
    <div>
      <PageHeader
        sectionLabel="Admissions Desk"
        breadcrumbCurrent="Admissions"
        title="Start Your Journey Towards a Successful Career"
        subtitle={`Take the first step towards building your future with quality pharmacy and technical education at ${INSTITUTION_INFO.officialName}.`}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Admissions Information & Process */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#F2F7FC] p-6">
                <h2 className="font-heading text-2xl font-bold text-[#102B50] mb-4">
                  Admission Streams
                </h2>
                <div className="space-y-4">
                  <div className="rounded-lg bg-white border border-slate-200 p-4">
                    <div className="flex items-center gap-2.5 text-[#16845B] font-semibold text-sm mb-1">
                      <FlaskConical className="w-4 h-4" aria-hidden="true" />
                      <span>Pharmacy Admissions</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Enquiries open for Pharmacy programs (D.Pharm, B.Pharm,
                      and other institution-confirmed courses). Confirm seat
                      availability and regulatory schedule with the admission
                      office.
                    </p>
                  </div>

                  <div className="rounded-lg bg-white border border-slate-200 p-4">
                    <div className="flex items-center gap-2.5 text-[#102B50] font-semibold text-sm mb-1">
                      <Cpu className="w-4 h-4" aria-hidden="true" />
                      <span>Polytechnic Admissions</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Enquiries open for technical diploma programs subject to
                      official institutional confirmation and Directorate of
                      Technical Education / board norms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Admission Process */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <ClipboardList
                    className="w-5 h-5 text-[#16845B]"
                    aria-hidden="true"
                  />
                  <h2 className="font-heading text-xl font-bold text-[#102B50]">
                    Admission Process
                  </h2>
                </div>
                <ol className="space-y-3 text-sm text-[#333333]">
                  {[
                    'Submit the online Admission Enquiry Form or contact the admission office directly.',
                    'Verify course availability, eligibility norms, and fee details with our counsellors.',
                    'Visit the Birudhur campus with original academic mark sheets, transfer certificate, and identity proof.',
                    'Complete application verification and confirm enrollment as per statutory admission guidelines.',
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold text-[#16845B] tabular-nums mt-0.5">
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Eligibility Information Placeholder */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex items-center gap-2.5 mb-3">
                  <FileText
                    className="w-5 h-5 text-[#102B50]"
                    aria-hidden="true"
                  />
                  <h2 className="font-heading text-xl font-bold text-[#102B50]">
                    Eligibility &amp; Courses Overview
                  </h2>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Exact qualifying subjects, minimum marks, and age limits
                  follow official statutory council / state board notifications.
                </p>
                <ul className="space-y-2 text-xs text-slate-700">
                  {ACADEMIC_PROGRAMS.slice(0, 4).map((p) => (
                    <li
                      key={p.id}
                      className="flex items-start gap-2 pt-2 border-t border-slate-100"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[#16845B] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold text-[#102B50]">{p.name}</p>
                        <p className="text-slate-500">{p.eligibility}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-[#102B50]">
                  <Phone className="w-4 h-4 text-[#16845B]" aria-hidden="true" />
                  <a
                    href={INSTITUTION_INFO.mobileHref}
                    className="hover:underline tabular-nums"
                  >
                    Direct Helpline: {INSTITUTION_INFO.mobileDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Admission Enquiry Form */}
            <div className="lg:col-span-7 space-y-8">
              <AdmissionEnquiryForm defaultCourse={defaultCourse} />

              <div>
                <h3 className="font-heading text-2xl font-bold text-[#102B50] mb-4">
                  Frequently Asked Admission Questions
                </h3>
                <FaqAccordion />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
