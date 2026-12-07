import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/institutionData';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  sectionLabel: string;
  breadcrumbCurrent: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  sectionLabel,
  breadcrumbCurrent,
}) => {
  return (
    <section className="bg-[#102B50] text-white border-b border-[#1A3F73]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-slate-300 mb-4"
        >
          <Link to="/" className="hover:text-[#E5B54A] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-[#E5B54A] font-medium">{breadcrumbCurrent}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-2">
          <span>{sectionLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{INSTITUTION_INFO.officialName}</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};
