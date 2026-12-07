import React, { useState } from 'react';
import {
  BookOpen,
  Building,
  ChevronDown,
  FlaskConical,
  Gift,
  HeartHandshake,
  Scale,
  School,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  INSTITUTION_IMAGES,
  INSTITUTION_INFO,
  TRUST_CONTENT,
} from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const OBJECTIVE_ICONS = [
  Users,
  School,
  Stethoscope,
  BookOpen,
  Building,
  FlaskConical,
  Gift,
  HeartHandshake,
  ShieldCheck,
  Scale,
];

export const ManagementPage: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [expandAll, setExpandAll] = useState(false);

  const toggleAll = () => {
    setExpandAll((prev) => !prev);
    setExpandedIndex(null);
  };

  return (
    <div>
      <PageHeader
        sectionLabel={`Established ${TRUST_CONTENT.establishedYear}`}
        breadcrumbCurrent="Trust & Management"
        title={TRUST_CONTENT.heading}
        subtitle={TRUST_CONTENT.description}
      />

      {/* Trust Overview & Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
                <SafeImage
                  src={INSTITUTION_IMAGES.digitalLibrary}
                  alt="Educational library and student study facility"
                  title={INSTITUTION_INFO.trustName}
                  className="w-full h-full object-cover"
                  iconType="campus"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Illustrative academic facility · Managed under {INSTITUTION_INFO.trustName}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#16845B] mb-2">
                  Educational &amp; Charitable Foundation
                </p>
                <h2 className="font-heading text-3xl font-bold text-[#102B50]">
                  Serving Students and Society Since 1998
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#333333] leading-relaxed">
                  {TRUST_CONTENT.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {TRUST_CONTENT.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#F2F7FC]/70 p-4"
                  >
                    <h3 className="text-sm font-bold text-[#102B50]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 10 Official Trust Objectives */}
      <section className="py-16 bg-[#F2F7FC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#16845B] mb-2">
                Founding Charter
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                Objectives of Vandavasi Sambuvarayar Educational Trust
              </h2>
            </div>

            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center justify-center rounded-lg border border-[#102B50] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#102B50] hover:bg-[#102B50] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {expandAll ? 'Compact View' : 'Expand All Details'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TRUST_CONTENT.objectives.map((objective, idx) => {
              const Icon = OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length];
              const isExpanded = expandAll || expandedIndex === idx;
              return (
                <div
                  key={objective}
                  className="rounded-xl border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#102B50] text-[#E5B54A] font-mono text-sm font-bold tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          Trust Objective {idx + 1} of 10
                        </span>
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-[#F2F7FC] text-[#16845B] flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                      {objective}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIndex(expandedIndex === idx ? null : idx)
                      }
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16845B] hover:text-[#106444] cursor-pointer"
                    >
                      <span>
                        {isExpanded ? 'Hide Institutional Note' : 'Institutional Alignment'}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <p className="mt-2 text-xs text-slate-600 leading-relaxed bg-[#F2F7FC] p-3 rounded-lg">
                        Guided by this charter mandate, {INSTITUTION_INFO.officialName}{' '}
                        upholds inclusive access, academic integrity, and public
                        welfare across its pharmacy and technical education
                        initiatives.
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
