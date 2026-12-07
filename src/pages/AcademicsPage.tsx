import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Cpu,
  FlaskConical,
  GraduationCap,
} from 'lucide-react';
import { ACADEMIC_PROGRAMS, type AcademicProgram } from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const AcademicsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialTrack = searchParams.get('track');
  const [filter, setFilter] = useState<'all' | 'pharmacy' | 'polytechnic'>(
    initialTrack === 'pharmacy' || initialTrack === 'polytechnic'
      ? initialTrack
      : 'all'
  );
  const [selectedProgram, setSelectedProgram] = useState<AcademicProgram | null>(
    null
  );

  useEffect(() => {
    const t = searchParams.get('track');
    if (t === 'pharmacy' || t === 'polytechnic') {
      setFilter(t);
    }
    const highlightId = searchParams.get('highlight');
    if (highlightId) {
      const found = ACADEMIC_PROGRAMS.find((p) => p.id === highlightId);
      if (found) setSelectedProgram(found);
    }
  }, [searchParams]);

  const pharmacyPrograms = ACADEMIC_PROGRAMS.filter(
    (p) => p.category === 'pharmacy'
  );
  const polytechnicPrograms = ACADEMIC_PROGRAMS.filter(
    (p) => p.category === 'polytechnic'
  );

  const renderProgramCard = (program: AcademicProgram) => (
    <div
      key={program.id}
      className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow"
    >
      <div className="h-44 bg-[#F2F7FC] overflow-hidden">
        <SafeImage
          src={program.image}
          alt={program.name}
          title={program.shortCode}
          subtitle="Editable institutional program visual slot"
          className="w-full h-full object-cover"
          iconType={program.category === 'pharmacy' ? 'lab' : 'campus'}
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="text-xs text-slate-500 mb-2">
          <span>{program.shortCode}</span>
          <span aria-hidden="true"> · </span>
          <span className="text-[#16845B] font-medium">
            {program.confirmationStatus}
          </span>
        </div>

        <h3 className="font-heading text-xl font-bold text-[#102B50]">
          {program.name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
          {program.description}
        </p>

        <dl className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
          <div>
            <dt className="inline font-semibold text-[#102B50]">Duration: </dt>
            <dd className="inline">{program.duration}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#102B50]">
              Eligibility:{' '}
            </dt>
            <dd className="inline">{program.eligibility}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#102B50]">Approval: </dt>
            <dd className="inline">{program.approvalPlaceholder}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedProgram(program)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#102B50] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A1E3A] transition-colors cursor-pointer whitespace-nowrap"
          >
            Learn More
          </button>
          <Link
            to={`/admissions?course=${encodeURIComponent(program.name)}`}
            className="text-xs font-semibold text-[#16845B] hover:underline whitespace-nowrap"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <PageHeader
        sectionLabel="Academic Programs"
        breadcrumbCurrent="Academics"
        title="Pharmacy & Polytechnic Academic Programs"
        subtitle="Structured academic pathways across Pharmaceutical Sciences and Polytechnic Engineering. Unconfirmed durations, eligibility norms, and regulatory codes are clearly marked as editable placeholders."
      />

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Truthfulness Notice */}
          <div className="mb-8 rounded-xl border border-[#E5B54A]/60 bg-[#E5B54A]/10 p-4 flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 text-[#102B50] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
              <strong className="text-[#102B50]">Institutional Verification Notice:</strong>{' '}
              Fields marked <code className="font-mono text-xs">[Editable: ...]</code>{' '}
              are intentional placeholders awaiting official confirmation of
              intake, course duration, regulatory approval numbers, and
              affiliation details from SRI College of Pharmacy and Polytechnic.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F2F7FC] border border-slate-200 rounded-xl w-fit mb-10">
            {[
              { id: 'all', label: 'All Programs' },
              { id: 'pharmacy', label: 'A. Pharmacy Education' },
              { id: 'polytechnic', label: 'B. Polytechnic Education' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setFilter(tab.id as 'all' | 'pharmacy' | 'polytechnic')
                }
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#102B50] text-white shadow-xs'
                    : 'text-[#102B50] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Category A: Pharmacy Education */}
          {(filter === 'all' || filter === 'pharmacy') && (
            <div className="mb-14">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#16845B]/10 text-[#16845B] flex items-center justify-center">
                    <FlaskConical className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50]">
                      A. Pharmacy Education
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Pharmaceutical sciences and healthcare education tracks
                    </p>
                  </div>
                </div>
                <Link
                  to="/departments/pharmacy"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16845B] hover:underline"
                >
                  Pharmacy Departments
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pharmacyPrograms.map(renderProgramCard)}
              </div>
            </div>
          )}

          {/* Category B: Polytechnic Education */}
          {(filter === 'all' || filter === 'polytechnic') && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#102B50]/10 text-[#102B50] flex items-center justify-center">
                    <Cpu className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50]">
                      B. Polytechnic Education
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Technical diploma disciplines (display subject to
                      institutional confirmation)
                    </p>
                  </div>
                </div>
                <Link
                  to="/departments/polytechnic"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B50] hover:underline"
                >
                  Polytechnic Departments
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {polytechnicPrograms.map(renderProgramCard)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <GraduationCap className="w-4 h-4 text-[#16845B]" aria-hidden="true" />
              <span>{selectedProgram.shortCode}</span>
              <span>·</span>
              <span className="text-[#16845B] font-medium">
                {selectedProgram.confirmationStatus}
              </span>
            </div>

            <h3
              id="program-modal-title"
              className="font-heading text-2xl font-bold text-[#102B50]"
            >
              {selectedProgram.name}
            </h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              {selectedProgram.description}
            </p>

            <div className="mt-5 rounded-lg bg-[#F2F7FC] border border-slate-200 p-4 space-y-2 text-xs text-[#333333]">
              <p>
                <strong className="text-[#102B50]">Duration:</strong>{' '}
                {selectedProgram.duration}
              </p>
              <p>
                <strong className="text-[#102B50]">Eligibility:</strong>{' '}
                {selectedProgram.eligibility}
              </p>
              <p>
                <strong className="text-[#102B50]">Annual Intake:</strong>{' '}
                {selectedProgram.intake}
              </p>
              <p>
                <strong className="text-[#102B50]">
                  Approval / Affiliation:
                </strong>{' '}
                {selectedProgram.approvalPlaceholder}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <Link
                to={`/admissions?course=${encodeURIComponent(selectedProgram.name)}`}
                className="rounded-lg bg-[#16845B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#106444] transition-colors"
              >
                Enquire for This Course
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
