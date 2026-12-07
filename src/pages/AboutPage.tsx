import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  INSTITUTION_IMAGES,
  INSTITUTION_INFO,
  VISION_MISSION,
} from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const pillarIcons = [GraduationCap, FlaskConical, Briefcase];

  return (
    <div>
      <PageHeader
        sectionLabel="Institutional Profile"
        breadcrumbCurrent="About Us"
        title={ABOUT_CONTENT.heading}
        subtitle={ABOUT_CONTENT.description}
      />

      {/* Two-Column Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
                <SafeImage
                  src={INSTITUTION_IMAGES.heroCampus}
                  alt="SRI College of Pharmacy and Polytechnic Campus View"
                  title={INSTITUTION_INFO.officialName}
                  className="w-full h-full object-cover"
                  iconType="campus"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Illustrative campus image · Official Birudhur campus photos may be updated here
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#102B50]">
                Academic Excellence &amp; Social Responsibility in Vandavasi
              </h2>
              {ABOUT_CONTENT.overviewParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-base text-[#333333] leading-relaxed"
                >
                  {para}
                </p>
              ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: BookOpen,
                    title: 'Academic Development',
                    text: 'Systematic instruction aligned with statutory pharmaceutical and polytechnic curricula.',
                  },
                  {
                    icon: FlaskConical,
                    title: 'Practical Education',
                    text: 'Dedicated laboratory sessions emphasizing precision, safety, and technical methodology.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Professional Training',
                    text: 'Communication, ethical standards, and workplace discipline integrated into student life.',
                  },
                  {
                    icon: HeartHandshake,
                    title: 'Social Responsibility',
                    text: 'Community health awareness and outreach rooted in the charitable mission of the Trust.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#F2F7FC]/60 p-4"
                  >
                    <item.icon
                      className="w-5 h-5 text-[#16845B] mb-2"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-bold text-[#102B50]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Core Cards */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#102B50] text-[#E5B54A] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-[#102B50]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#F2F7FC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl bg-[#102B50] text-white p-8">
            <div className="flex items-center gap-3 mb-4">
              <Compass className="w-6 h-6 text-[#E5B54A]" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-base text-slate-200 leading-relaxed">
              “{VISION_MISSION.vision}”
            </p>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-8">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-[#16845B]" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-[#102B50]">
                Our Mission
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#333333]">
              {VISION_MISSION.mission.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#16845B] tabular-nums mt-0.5">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Editable Institutional Verification Note */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-[#F2F7FC] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#102B50]">
                Institutional Records &amp; Approvals (Editable Placeholders)
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
                Official regulatory approval numbers, university/board
                affiliation codes, and principal/faculty leadership details can
                be updated here once verified documents are supplied by the
                institution office.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/management"
                className="inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A1E3A] transition-colors"
              >
                Trust &amp; Management
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-lg bg-[#16845B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#106444] transition-colors"
              >
                Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
