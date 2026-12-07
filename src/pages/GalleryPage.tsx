import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  X,
  ZoomIn,
} from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const CATEGORIES = [
  'All',
  'Campus',
  'Pharmacy Laboratories',
  'Polytechnic Laboratories',
  'Classrooms',
  'Events',
  'Students',
  'Cultural Activities',
  'Seminars',
  'Celebrations',
] as const;

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setZoomed(false);
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
    setZoomed(false);
  };

  return (
    <div>
      <PageHeader
        sectionLabel="Visual Archive"
        breadcrumbCurrent="Gallery"
        title="Campus & Laboratory Gallery"
        subtitle="Explore campus facilities, laboratories, and academic spaces. Illustrative reference photographs are clearly distinguished from actual college photograph upload slots."
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-xl border border-slate-200 bg-[#F2F7FC] p-4 flex items-start gap-3">
            <Info
              className="w-5 h-5 text-[#102B50] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Each image explicitly labels whether it is an{' '}
              <strong className="text-[#102B50]">
                Illustrative Educational Photography
              </strong>{' '}
              reference or a{' '}
              <strong className="text-[#16845B]">
                Actual College Photograph (Upload Pending)
              </strong>{' '}
              slot ready for verified Birudhur campus photography.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex flex-wrap gap-2 mb-10"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-[#102B50] text-white'
                    : 'bg-[#F2F7FC] text-[#102B50] border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Responsive Image Grid */}
          {filteredItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F2F7FC] p-12 text-center">
              <p className="text-sm text-slate-600">
                No photographs are currently listed in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLightboxIndex(idx);
                    setZoomed(false);
                  }}
                  className="group text-left rounded-xl border border-slate-200 bg-white overflow-hidden hover:shadow-md transition-shadow cursor-pointer flex flex-col"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#F2F7FC]">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      title={item.title}
                      subtitle={item.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      iconType="campus"
                    />
                    <div className="absolute inset-0 bg-[#102B50]/0 group-hover:bg-[#102B50]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#102B50] shadow">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                        Preview
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-[11px] text-slate-500 mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#16845B] font-medium">
                        {item.sourceLabel}
                      </span>
                    </div>
                    <h2 className="font-heading text-lg font-bold text-[#102B50]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal with Prev/Next and Zoom */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setLightboxIndex(null);
            setZoomed(false);
          }}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-[#F2F7FC]">
              <div className="min-w-0">
                <p className="text-xs text-slate-500">
                  {activeItem.category} · {activeItem.sourceLabel}
                </p>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#102B50] truncate">
                  {activeItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {activeItem.image && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#102B50] hover:bg-slate-50 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    {zoomed ? 'Reset Zoom' : 'Zoom'}
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Close preview"
                  onClick={() => {
                    setLightboxIndex(null);
                    setZoomed(false);
                  }}
                  className="p-2 rounded-lg text-slate-600 hover:bg-slate-200/70 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[68vh] overflow-auto">
              <div
                className={`transition-transform duration-300 ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
                onClick={() => activeItem.image && setZoomed((z) => !z)}
              >
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  title={activeItem.title}
                  subtitle={activeItem.caption}
                  className="max-h-[64vh] w-auto object-contain mx-auto"
                />
              </div>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => {
                      setZoomed(false);
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      );
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#102B50] shadow flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => {
                      setZoomed(false);
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length
                      );
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#102B50] shadow flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex items-center justify-between gap-4 text-xs text-slate-600">
              <p>{activeItem.caption}</p>
              <span className="font-mono tabular-nums shrink-0 text-slate-500">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
