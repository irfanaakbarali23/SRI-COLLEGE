import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  ACADEMIC_PROGRAMS,
  FACILITIES,
  HERO_CONTENT,
  INSTITUTION_IMAGES,
  INSTITUTION_INFO,
  TRUST_CONTENT,
  VISION_MISSION,
  WHY_CHOOSE_FEATURES,
} from '../data/institutionData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { AdmissionEnquiryForm } from '../components/EnquiryForms';

const PILLAR_ICONS = [GraduationCap, FlaskConical, Briefcase];
const WHY_ICONS = [
  Users,
  BookOpen,
  FlaskConical,
  Briefcase,
  Microscope,
  HeartHandshake,
  ShieldCheck,
  Building2,
];

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. Full-Width Hero Section */}
      <section className="relative overflow-hidden bg-[#102B50] text-white min-h-[580px] lg:min-h-[640px] flex items-center">
        {/* Background Campus Image with Subtle Zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={INSTITUTION_IMAGES.heroCampus}
            alt="SRI College of Pharmacy and Polytechnic illustrative campus view"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover hero-zoom opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#102B50]/95 via-[#102B50]/82 to-[#102B50]/60"
          />
        </div>

        {/* Subtle Floating Academic & Medical Icons */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 max-w-7xl mx-auto"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-12 top-20 p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-[#E5B54A]"
          >
            <FlaskConical className="w-7 h-7" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-44 bottom-24 p-3.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-[#16845B]"
          >
            <Cpu className="w-7 h-7 text-emerald-300" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-16 bottom-36 p-3 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 text-white/85"
          >
            <Microscope className="w-6 h-6" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-medium text-[#E5B54A] tracking-wide mb-3">
              {INSTITUTION_INFO.officialNameUpper} · {INSTITUTION_INFO.locationShort}
            </p>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.14]">
              {HERO_CONTENT.heading}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-100 font-medium leading-relaxed max-w-2xl">
              {HERO_CONTENT.subheading}
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {HERO_CONTENT.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E5B54A] px-6 py-3.5 text-sm font-semibold text-[#102B50] hover:bg-[#d7a538] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Institution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16845B] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#106444] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Apply for Admission</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll-down indicator */}
        <a
          href="#about-institution"
          aria-label="Scroll to About Our Institution"
          className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex-col items-center text-white/75 hover:text-[#E5B54A] transition-colors"
        >
          <span className="text-[11px] tracking-widest uppercase mb-1">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* Operational Institutional Ribbon */}
      <div className="bg-[#F2F7FC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm text-[#102B50]">
          <div className="flex flex-wrap items-center gap-2 font-medium">
            <span>Managed by {INSTITUTION_INFO.trustName}</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="tabular-nums">
              Trust Est. {INSTITUTION_INFO.trustEstablished}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span>Birudhur, Vandavasi, Tamil Nadu</span>
          </div>
          <a
            href={INSTITUTION_INFO.mobileHref}
            className="font-semibold text-[#16845B] hover:underline tabular-nums whitespace-nowrap"
          >
            Admissions Helpline: {INSTITUTION_INFO.mobileDisplay}
          </a>
        </div>
      </div>

      {/* 2. About Our Institution (2-column + 3 Pillar Cards) */}
      <section id="about-institution" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-[#F2F7FC]">
                <SafeImage
                  src={INSTITUTION_IMAGES.pharmacyLab}
                  alt="Students engaged in pharmaceutical laboratory practice"
                  title="Practical Academic Learning"
                  className="w-full h-full object-cover"
                  iconType="lab"
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Illustrative pharmacy laboratory reference · Birudhur Campus
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
                About Our Institution
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                {ABOUT_CONTENT.heading}
              </h2>
              <p className="mt-4 text-base text-[#333333] leading-relaxed">
                {ABOUT_CONTENT.description}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {ABOUT_CONTENT.overviewParagraphs[0]}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A1E3A] transition-colors whitespace-nowrap"
                >
                  Read Institutional Overview
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/management"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#102B50] hover:bg-[#F2F7FC] transition-colors whitespace-nowrap"
                >
                  About the Management Trust
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200 bg-[#F2F7FC]/60 p-6 hover:shadow-md transition-shadow"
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

      {/* 3. Trust & Management + Vision & Mission */}
      <section className="py-16 lg:py-20 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
                Governance & Charitable Heritage · Est. 1998
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                {TRUST_CONTENT.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#333333] leading-relaxed">
                {TRUST_CONTENT.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TRUST_CONTENT.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-white border border-slate-200 p-4"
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

              <div className="mt-6">
                <Link
                  to="/management"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#16845B] hover:text-[#106444]"
                >
                  <span>View All 10 Trust Objectives</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="lg:col-span-6 space-y-6">
              <div className="rounded-xl bg-[#102B50] text-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-white/10 text-[#E5B54A] flex items-center justify-center">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  “{VISION_MISSION.vision}”
                </p>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#16845B]/10 text-[#16845B] flex items-center justify-center">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#102B50]">
                    Our Mission
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {VISION_MISSION.mission.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-[#333333]"
                    >
                      <span className="font-mono text-xs font-semibold text-[#16845B] tabular-nums mt-0.5">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Academic Programs Overview */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
                Academic Offerings
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                Pharmacy &amp; Polytechnic Education
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Program structures are shown with transparent confirmation
                placeholders so official duration, intake, and affiliation codes
                can be verified directly by the college administration.
              </p>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B50] hover:text-[#16845B] whitespace-nowrap shrink-0"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMIC_PROGRAMS.slice(0, 3).map((program) => (
              <div
                key={program.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="h-44 bg-[#F2F7FC] overflow-hidden">
                  <SafeImage
                    src={program.image}
                    alt={program.name}
                    title={program.shortCode}
                    subtitle="Program details subject to institutional confirmation"
                    className="w-full h-full object-cover"
                    iconType="lab"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs text-slate-500 mb-2">
                    <span>
                      {program.category === 'pharmacy'
                        ? 'Pharmacy Education'
                        : 'Polytechnic Education'}
                    </span>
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
                  <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                    <p>
                      <strong className="text-[#102B50]">Duration:</strong>{' '}
                      {program.duration}
                    </p>
                    <p>
                      <strong className="text-[#102B50]">Eligibility:</strong>{' '}
                      {program.eligibility}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      to={`/academics?highlight=${program.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16845B] hover:text-[#106444]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-[#F2F7FC] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl font-bold text-[#102B50]">
                Polytechnic Diploma Disciplines
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Mechanical, Electrical &amp; Electronics, Computer, Civil, and
                Electronics &amp; Communication tracks available for confirmation
                with the Admission Office.
              </p>
            </div>
            <Link
              to="/departments/polytechnic"
              className="inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A1E3A] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Polytechnic Departments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Our Institution (8 Feature Cards) */}
      <section className="py-16 lg:py-20 bg-[#F2F7FC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
              Institutional Values
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
              Why Choose Our Institution?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Focused on meaningful learning, practical competence, ethical
              values, and supportive student development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_FEATURES.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F2F7FC] text-[#102B50] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5 text-[#16845B]" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#102B50]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Facilities Preview */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
                Campus Infrastructure
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                Infrastructure and Facilities
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B50] hover:text-[#16845B] whitespace-nowrap shrink-0"
            >
              <span>View All Facilities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.filter((f) => f.image).slice(0, 4).map((facility) => (
              <div
                key={facility.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="h-44 overflow-hidden bg-[#F2F7FC]">
                  <SafeImage
                    src={facility.image}
                    alt={facility.title}
                    title={facility.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] text-slate-500 mb-1">
                    {facility.imageType}
                  </p>
                  <h3 className="text-base font-bold text-[#102B50]">
                    {facility.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Admissions Enquiry & FAQ */}
      <section className="py-16 lg:py-20 bg-[#F2F7FC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#16845B] mb-2">
                  Admissions &amp; FAQ
                </p>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#102B50]">
                  Start Your Journey Towards a Successful Career
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Take the first step towards building your future with quality
                  pharmacy and technical education at{' '}
                  {INSTITUTION_INFO.officialName}.
                </p>
              </div>

              <FaqAccordion />
            </div>

            <div className="lg:col-span-7">
              <AdmissionEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
