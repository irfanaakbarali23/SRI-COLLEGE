import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Info, X } from 'lucide-react';
import { EVENTS_LIST, type EventItem } from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const EventsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  const categories = [
    'All',
    ...Array.from(new Set(EVENTS_LIST.map((e) => e.category))),
  ];

  const filteredEvents =
    selectedCategory === 'All'
      ? EVENTS_LIST
      : EVENTS_LIST.filter((e) => e.category === selectedCategory);

  return (
    <div>
      <PageHeader
        sectionLabel="Campus Calendar"
        breadcrumbCurrent="Events & Activities"
        title="Events and Academic Activities"
        subtitle="Institutional event categories prepared for verified college seminars, pharmacy awareness drives, technical workshops, and community health programs."
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-xl border border-slate-200 bg-[#F2F7FC] p-4 flex items-start gap-3">
            <Info
              className="w-5 h-5 text-[#102B50] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              To ensure institutional accuracy, no fictional past events are
              displayed. Entries below serve as structured academic calendar
              slots ready for confirmed dates and circulars.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#102B50] text-white'
                    : 'bg-[#F2F7FC] text-[#102B50] border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="h-44 overflow-hidden bg-[#F2F7FC]">
                  <SafeImage
                    src={evt.image}
                    alt={evt.title}
                    title={evt.category}
                    subtitle="Editable institutional event slot"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    iconType="campus"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500 mb-2">
                    <span>{evt.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[#16845B] font-medium">
                      {evt.status}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-[#102B50]">
                    {evt.title}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar className="w-3.5 h-3.5 text-[#E5B54A]" aria-hidden="true" />
                    <span>{evt.dateLabel}</span>
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">
                    {evt.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveEvent(evt)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16845B] hover:text-[#106444] cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveEvent(null)}
        >
          <div
            className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#16845B] font-semibold">
                  {activeEvent.category} · {activeEvent.status}
                </p>
                <h3
                  id="event-modal-title"
                  className="font-heading text-2xl font-bold text-[#102B50] mt-1"
                >
                  {activeEvent.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close event details"
                onClick={() => setActiveEvent(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <Calendar className="w-4 h-4 text-[#E5B54A]" aria-hidden="true" />
              <span>{activeEvent.dateLabel}</span>
            </p>

            <p className="mt-4 text-sm text-[#333333] leading-relaxed">
              {activeEvent.fullDetails}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <Link
                to="/contact"
                className="rounded-lg bg-[#102B50] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0A1E3A]"
              >
                Contact Event Desk
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
