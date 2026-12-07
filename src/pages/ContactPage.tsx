import React from 'react';
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { INSTITUTION_INFO } from '../data/institutionData';
import { PageHeader } from '../components/PageHeader';
import { ContactEnquiryForm } from '../components/EnquiryForms';
import { FaqAccordion } from '../components/FaqAccordion';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        sectionLabel="Reach Our Campus"
        breadcrumbCurrent="Contact Us"
        title="Get in Touch With Us"
        subtitle="Connect with SRI College of Pharmacy and Polytechnic for admissions, academic enquiries, and campus visit directions."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Official Contact Information & Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 bg-[#F2F7FC] p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#16845B]">
                    Official Address &amp; Helpline
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-[#102B50] mt-1">
                    {INSTITUTION_INFO.officialName}
                  </h2>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#102B50] text-[#E5B54A] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B50]">
                      Address
                    </h3>
                    <address className="not-italic text-sm text-[#333333] mt-1 leading-relaxed">
                      {INSTITUTION_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                {/* Mobile */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#16845B] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B50]">
                      Mobile
                    </h3>
                    <a
                      href={INSTITUTION_INFO.mobileHref}
                      className="inline-block mt-1 text-base font-semibold text-[#102B50] hover:text-[#16845B] tabular-nums"
                    >
                      {INSTITUTION_INFO.mobileDisplay}
                    </a>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Tap to call our admission &amp; general enquiry helpline
                    </p>
                  </div>
                </div>

                {/* Emails */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-[#102B50] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B50]">
                      Email
                    </h3>
                    <div className="mt-1 space-y-1 text-sm">
                      <a
                        href={`mailto:${INSTITUTION_INFO.primaryEmail}`}
                        className="block font-medium text-[#102B50] hover:text-[#16845B] underline break-all"
                      >
                        {INSTITUTION_INFO.primaryEmail}
                      </a>
                      <p className="text-xs font-semibold text-slate-500 pt-1">
                        Additional Email:
                      </p>
                      <a
                        href={`mailto:${INSTITUTION_INFO.secondaryEmail}`}
                        className="block font-medium text-[#102B50] hover:text-[#16845B] underline break-all"
                      >
                        {INSTITUTION_INFO.secondaryEmail}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={INSTITUTION_INFO.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#102B50] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0A1E3A] transition-colors"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    Get Directions
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={INSTITUTION_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#16845B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#106444] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    WhatsApp Contact
                  </a>
                </div>
              </div>

              {/* Embedded Google Maps by Supplied Address */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#F2F7FC]">
                <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#102B50]">
                    Campus Location Map (Address Search)
                  </span>
                  <a
                    href={INSTITUTION_INFO.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#16845B] hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
                <iframe
                  title="SRI College of Pharmacy and Polytechnic Location Map"
                  src={INSTITUTION_INFO.googleMapsEmbedUrl}
                  className="w-full h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column: Contact Form & FAQ */}
            <div className="lg:col-span-7 space-y-8">
              <ContactEnquiryForm />

              <div>
                <h3 className="font-heading text-2xl font-bold text-[#102B50] mb-4">
                  Frequently Asked Questions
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
