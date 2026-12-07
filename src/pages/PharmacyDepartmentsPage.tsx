import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';
import {
  PHARMACY_DEPARTMENTS,
  type DepartmentItem,
} from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const PharmacyDepartmentsPage: React.FC = () => {
  const [activeDept, setActiveDept] = useState<DepartmentItem | null>(null);

  return (
    <div>
      <PageHeader
        sectionLabel="Academic Departments"
        breadcrumbCurrent="Pharmacy Departments"
        title="Pharmacy Departments"
        subtitle="Core pharmaceutical science departments structured for theoretical mastery, laboratory competence, and patient-oriented pharmacy practice."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50]">
                Pharmaceutical Sciences Divisions
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Department listings and laboratory/faculty rosters include
                editable placeholders subject to official confirmation.
              </p>
            </div>
            <Link
              to="/departments/polytechnic"
              className="inline-flex items-center gap-2 rounded-lg border border-[#102B50] px-4 py-2 text-xs sm:text-sm font-semibold text-[#102B50] hover:bg-[#102B50] hover:text-white transition-colors"
            >
              Switch to Polytechnic Departments
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PHARMACY_DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="h-44 overflow-hidden bg-[#F2F7FC]">
                  <SafeImage
                    src={dept.image}
                    alt={dept.name}
                    title={dept.name}
                    subtitle="Pharmacy Department visual placeholder"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    iconType="lab"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-[#16845B] font-medium mb-1.5">
                    Pharmacy Stream · {dept.confirmationStatus}
                  </p>
                  <h3 className="font-heading text-xl font-bold text-[#102B50]">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {dept.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveDept(dept)}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A1E3A] transition-colors cursor-pointer"
                    >
                      <span>Explore Department</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeDept && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pharm-dept-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveDept(null)}
        >
          <div
            className="bg-white rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs text-[#16845B] font-semibold mb-2">
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>{activeDept.confirmationStatus}</span>
            </div>
            <h3
              id="pharm-dept-modal-title"
              className="font-heading text-2xl font-bold text-[#102B50]"
            >
              {activeDept.name}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {activeDept.shortDescription}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#102B50] mb-2">
                Core Academic Focus Areas
              </h4>
              <ul className="space-y-1.5 text-sm text-[#333333]">
                {activeDept.focusAreas.map((area, i) => (
                  <li key={area} className="flex items-start gap-2">
                    <span className="font-mono text-xs font-semibold text-[#16845B] tabular-nums mt-0.5">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-lg bg-[#F2F7FC] border border-slate-200 p-4 space-y-2 text-xs text-slate-700">
              <p>
                <strong className="text-[#102B50]">Laboratory Setup:</strong>{' '}
                {activeDept.labPlaceholder}
              </p>
              <p>
                <strong className="text-[#102B50]">Faculty Roster:</strong>{' '}
                {activeDept.facultyPlaceholder}
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveDept(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/admissions"
                className="rounded-lg bg-[#16845B] px-5 py-2 text-sm font-semibold text-white hover:bg-[#106444]"
              >
                Admission Enquiry
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
