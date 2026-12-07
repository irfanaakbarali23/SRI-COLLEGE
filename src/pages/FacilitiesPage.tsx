import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FACILITIES } from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const FacilitiesPage: React.FC = () => {
  const [category, setCategory] = useState<
    'all' | 'laboratories' | 'academic' | 'campus'
  >('all');

  const filtered =
    category === 'all'
      ? FACILITIES
      : FACILITIES.filter((item) => item.category === category);

  return (
    <div>
      <PageHeader
        sectionLabel="Campus Infrastructure"
        breadcrumbCurrent="Facilities"
        title="Infrastructure and Facilities"
        subtitle="Academic, laboratory, and student support facilities structured for practical pharmacy and polytechnic learning. Unconfirmed facility specifics are marked as editable placeholders."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#F2F7FC] border border-slate-200 rounded-xl w-fit mb-10">
            {[
              { id: 'all', label: 'All Facilities (11)' },
              { id: 'laboratories', label: 'Laboratories & Research' },
              { id: 'academic', label: 'Library & Classrooms' },
              { id: 'campus', label: 'Campus & Student Support' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setCategory(
                    tab.id as 'all' | 'laboratories' | 'academic' | 'campus'
                  )
                }
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  category === tab.id
                    ? 'bg-[#102B50] text-white shadow-xs'
                    : 'text-[#102B50] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((facility, idx) => (
              <div
                key={facility.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="h-48 overflow-hidden bg-[#F2F7FC]">
                  <SafeImage
                    src={facility.image}
                    alt={facility.title}
                    title={facility.title}
                    subtitle={facility.confirmationNote}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    iconType={
                      facility.category === 'laboratories' ? 'lab' : 'campus'
                    }
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500 mb-2">
                    <span className="font-mono tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[#16845B] font-medium">
                      {facility.imageType}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-[#102B50]">
                    {facility.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {facility.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    {facility.confirmationNote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-[#F2F7FC] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#102B50]">
                Schedule a Campus Visit
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Prospective students and parents are welcome to visit our campus
                at Birudhur, Vandavasi to inspect facilities in person.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#16845B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#106444] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Arrange a Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
