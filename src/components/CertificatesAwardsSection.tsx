/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Certificates & Awards Showcase with Detail Inspector
 */

import React, { useMemo, useRef, useState, useId } from 'react';
import {
  CERTIFICATES_AND_AWARDS,
  COMPANY_INFO,
  AwardCertificateItem,
} from '../data/company';
import { ServiceCategory } from '../types/app';
import { useDialogBehavior } from '../hooks/useDialogBehavior';
import {
  Award,
  CheckCircle2,
  FileCheck,
  MapPin,
  ShieldCheck,
  X,
  ArrowRight,
  Calendar,
  Quote,
} from 'lucide-react';

interface CertificatesAwardsSectionProps {
  onOpenContactModal?: (service?: ServiceCategory) => void;
  bgClass?: string;
}

type CredentialFilter = 'all' | 'testimonial' | 'certificate' | 'award';

export const CertificatesAwardsSection: React.FC<CertificatesAwardsSectionProps> = ({
  onOpenContactModal,
  bgClass = 'bg-[#F5F4EF]',
}) => {
  const [activeTab, setActiveTab] = useState<CredentialFilter>('all');
  const [selectedRecord, setSelectedRecord] = useState<AwardCertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const modalRef = useRef<HTMLDivElement>(null);
  const modalTitleId = useId();

  useDialogBehavior(Boolean(selectedRecord), () => setSelectedRecord(null), modalRef);

  const certificateCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'certificate').length,
    []
  );
  const awardCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'award').length,
    []
  );
  const testimonialCount = useMemo(
    () => CERTIFICATES_AND_AWARDS.filter((item) => item.category === 'testimonial').length,
    []
  );

  const filteredItems = useMemo(() => {
    if (activeTab === 'all') return CERTIFICATES_AND_AWARDS;
    return CERTIFICATES_AND_AWARDS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const trackItems = useMemo(() => {
    return filteredItems.length <= 3 ? [...filteredItems, ...filteredItems] : filteredItems;
  }, [filteredItems]);

  const marqueeDurationSeconds = Math.max(28, trackItems.length * 5.2);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      id="certificates-awards-section"
      aria-labelledby="certificates-awards-heading"
      className={`py-20 sm:py-28 ${bgClass} border-b border-[#292B27]/10 scroll-mt-24`}
    >
      <div className="corporate-container space-y-12">
        {/* Section Heading & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38] block">
              Credentials, Honors &amp; Client Reviews
            </span>
            <h2
              id="certificates-awards-heading"
              className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24] leading-tight text-balance"
            >
              Certificates, Awards &amp; Client Testimonials
            </h2>
            <p className="text-sm sm:text-base text-[#4A4D46] leading-relaxed">
              Verified structural credentials, regional honors, and client testimonials across commercial, residential, and civil surveying projects by {COMPANY_INFO.name}.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certificates, awards, and client testimonials"
            className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-white rounded-[3px] border border-[#292B27]/12 self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {[
              { id: 'all' as const, label: 'All Records', count: CERTIFICATES_AND_AWARDS.length },
              { id: 'testimonial' as const, label: 'Testimonials', count: testimonialCount },
              { id: 'certificate' as const, label: 'Certificates', count: certificateCount },
              { id: 'award' as const, label: 'Awards', count: awardCount },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24] ${
                    isActive
                      ? 'bg-[#343A24] text-[#C6A65B] font-semibold'
                      : 'text-[#4A4D46] hover:text-[#292B27]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`font-numeric text-[11px] ${isActive ? 'text-white/90' : 'text-[#77786F]'}`}>
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Highlighted Formal Record Banner */}
        <div className="bg-[#343A24] text-white rounded-[2px] border border-[#C6A65B]/30 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#DECA8D]">
              <ShieldCheck className="w-4 h-4 text-[#C6A65B] shrink-0" />
              <span className="font-semibold uppercase tracking-wider">
                Featured EPC Certificate
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-numeric text-white/90">30 April 2026</span>
              <span aria-hidden="true">·</span>
              <span>Tuneri, Kozhikode</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-semibold text-white leading-snug">
              Govt. ITI Building Structural Completion Certificate
            </h3>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-2xl">
              Issued by <strong className="text-white">Selmec Engineering Construction</strong> (ISO 9001:2015 Certified EPC Engineering Firm), certifying K S Associates&apos; subcontract structural execution of RCC foundations, columns, floor beams, and suspended slabs in strict conformance with engineering drawings.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
            <button
              type="button"
              onClick={() => setSelectedRecord(CERTIFICATES_AND_AWARDS[0])}
              className="min-h-[44px] px-5 py-3 bg-[#C6A65B] hover:bg-[#DECA8D] text-[#292B27] font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Inspect Official Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Auto-Scrolling Certificates, Awards & Client Testimonials Track */}
        <div
          className="marquee-viewport py-1"
          aria-label="Certificates, awards, and client testimonials showcase"
        >
          {/* Lightweight static gradient fades matching section background (zero mask recompositing) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 z-10 bg-gradient-to-r ${
              bgClass === 'bg-white' ? 'from-white' : 'from-[#F5F4EF]'
            } to-transparent`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 z-10 bg-gradient-to-l ${
              bgClass === 'bg-white' ? 'from-white' : 'from-[#F5F4EF]'
            } to-transparent`}
          />

          <div
            key={activeTab}
            style={{ animationDuration: `${marqueeDurationSeconds}s` }}
            className={`flex w-max marquee-track-slow ${
              selectedRecord ? 'marquee-paused' : ''
            }`}
          >
            {[0, 1].map((passIndex) => {
              const isDuplicatePass = passIndex === 1;
              return (
                <div
                  key={passIndex}
                  aria-hidden={isDuplicatePass}
                  className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
                >
                  {trackItems.map((item, itemIdx) => {
                    const isAward = item.category === 'award';
                    const isTestimonial = item.category === 'testimonial';
                    const isHiddenFromTab = isDuplicatePass || itemIdx >= filteredItems.length;
                    const categoryLabel = isTestimonial
                      ? 'Client Testimonial'
                      : isAward
                        ? 'Award'
                        : 'Certificate';
                    return (
                      <article
                        key={`${passIndex}-${itemIdx}-${item.id}`}
                        aria-hidden={isHiddenFromTab}
                        className="marquee-card w-[295px] sm:w-[345px] lg:w-[380px] shrink-0 bg-white rounded-[2px] border border-[#292B27]/12 overflow-hidden hover:border-[#343A24] transition-colors duration-150"
                      >
                        <button
                          type="button"
                          tabIndex={isHiddenFromTab ? -1 : undefined}
                          onClick={() => setSelectedRecord(item)}
                          className="group w-full h-full text-left flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#343A24]"
                        >
                          {/* Full-Bleed Architectural / Engineering Image Frame */}
                          <div className="relative w-full aspect-[16/10] bg-[#242918] overflow-hidden border-b border-[#292B27]/10">
                            {failedImages[item.id] ? (
                              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#343A24] to-[#242918] space-y-2">
                                {isTestimonial ? (
                                  <Quote className="w-7 h-7 text-[#C6A65B]" />
                                ) : isAward ? (
                                  <Award className="w-7 h-7 text-[#C6A65B]" />
                                ) : (
                                  <FileCheck className="w-7 h-7 text-[#C6A65B]" />
                                )}
                                <span className="text-xs font-medium text-[#DECA8D]">
                                  {item.domain}
                                </span>
                              </div>
                            ) : (
                              <picture className="block w-full h-full">
                                {item.thumbnailWebp && (
                                  <source srcSet={item.thumbnailWebp} type="image/webp" />
                                )}
                                <img
                                  src={item.image}
                                  alt={item.imageAlt}
                                  width={880}
                                  height={550}
                                  loading="eager"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  onError={() => markImageFailed(item.id)}
                                  className="w-full h-full object-cover object-center"
                                />
                              </picture>
                            )}

                            {/* Subtle bottom gradient for clean edge legibility */}
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#242918]/88 via-[#242918]/35 to-transparent pointer-events-none"
                            />

                            {/* Bottom Image Caption Strip */}
                            <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between gap-2 text-[11px] text-white">
                              <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider uppercase text-[#DECA8D]">
                                {isTestimonial ? (
                                  <Quote className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                                ) : isAward ? (
                                  <Award className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                                ) : (
                                  <FileCheck className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                                )}
                                <span>{categoryLabel}</span>
                              </span>
                              <span className="font-numeric text-white/90 shrink-0">
                                {item.date}
                              </span>
                            </div>
                          </div>

                          {/* Card Editorial Body */}
                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                            {isTestimonial ? (
                              <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2 text-[11px] text-[#77786F]">
                                  <span className="truncate font-medium text-[#9B7E38]">
                                    {item.location}
                                  </span>
                                  <span className="font-numeric shrink-0">
                                    {item.referenceCode}
                                  </span>
                                </div>
                                <p className="text-xs sm:text-sm text-[#292B27] leading-relaxed line-clamp-3 font-medium">
                                  &ldquo;{item.quote || item.summary}&rdquo;
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between gap-2 text-[11px] text-[#77786F]">
                                  <span className="font-numeric truncate">
                                    {item.referenceCode}
                                  </span>
                                  <span className="font-medium text-[#9B7E38] shrink-0">
                                    {categoryLabel}
                                  </span>
                                </div>
                                <h3 className="text-base sm:text-lg font-heading font-semibold text-[#343A24] leading-snug line-clamp-2 group-hover:text-[#242918]">
                                  {item.title}
                                </h3>
                              </div>
                            )}

                            <div className="pt-2.5 border-t border-[#292B27]/10 flex items-center justify-between gap-3 text-xs">
                              <div className="min-w-0">
                                <span className="text-[#343A24] font-semibold block truncate">
                                  {item.issuer}
                                </span>
                                {isTestimonial && item.issuerNote && (
                                  <span className="text-[11px] text-[#595B53] block truncate">
                                    {item.issuerNote}
                                  </span>
                                )}
                              </div>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#343A24] group-hover:text-[#9B7E38] transition-colors shrink-0 whitespace-nowrap">
                                <span>{isTestimonial ? 'Read Review' : 'Inspect'}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Certificate, Award & Client Testimonial Inspection Modal */}
      {selectedRecord && (
        <div
          onClick={() => setSelectedRecord(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-start justify-center p-3 sm:p-6"
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl bg-[#F5F4EF] rounded-[3px] border border-[#292B27]/20 shadow-2xl overflow-hidden focus:outline-none"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-[#343A24] text-white border-b border-[#C6A65B]/25">
              <div className="flex items-center gap-2.5 text-xs">
                {selectedRecord.category === 'testimonial' ? (
                  <Quote className="w-4 h-4 text-[#C6A65B]" />
                ) : selectedRecord.category === 'award' ? (
                  <Award className="w-4 h-4 text-[#C6A65B]" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-[#C6A65B]" />
                )}
                <span className="font-semibold uppercase tracking-wider text-[#DECA8D]">
                  {selectedRecord.category === 'testimonial'
                    ? 'Client Testimonial & Project Record'
                    : selectedRecord.category === 'award'
                      ? 'Award & Citation Record'
                      : 'Official Certificate Record'}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="font-numeric text-white/85">
                  {selectedRecord.referenceCode}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="min-w-[44px] min-h-[44px] p-2 text-white/80 hover:text-white rounded-[2px] hover:bg-white/10 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A65B]"
                aria-label="Close inspection dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formal Framed Record / Testimonial Plate */}
            <div className="p-5 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
              <div className="bg-white border border-[#292B27]/15 p-6 sm:p-8 rounded-[2px] space-y-6">
                {/* Outer Engraved Rule */}
                <div className="border border-[#C6A65B]/50 p-5 sm:p-7 rounded-[2px] space-y-5">
                  {/* Visual Plate Image */}
                  <div className="relative aspect-[16/9] max-h-64 w-full overflow-hidden rounded-[2px] border border-[#292B27]/12 bg-[#242918]">
                    {failedImages[selectedRecord.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#343A24] to-[#242918] space-y-2">
                        {selectedRecord.category === 'testimonial' ? (
                          <Quote className="w-8 h-8 text-[#C6A65B]" />
                        ) : (
                          <Award className="w-8 h-8 text-[#C6A65B]" />
                        )}
                        <span className="text-xs text-[#DECA8D]">{selectedRecord.domain}</span>
                      </div>
                    ) : (
                      <picture className="block w-full h-full">
                        {selectedRecord.thumbnailWebp && (
                          <source srcSet={selectedRecord.thumbnailWebp} type="image/webp" />
                        )}
                        <img
                          src={selectedRecord.image}
                          alt={selectedRecord.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(selectedRecord.id)}
                          className="w-full h-full object-cover object-center"
                        />
                      </picture>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#292B27]/10 pb-5">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
                        {selectedRecord.category === 'testimonial'
                          ? `${selectedRecord.clientRole || 'Client'} Review · Verified Project`
                          : selectedRecord.category === 'award'
                            ? 'Recognition & Engineering Award'
                            : 'Certificate & Registration Record'}
                      </div>
                      <h3
                        id={modalTitleId}
                        className="text-2xl sm:text-3xl font-heading font-semibold text-[#343A24] leading-tight"
                      >
                        {selectedRecord.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A4D46]">
                        {selectedRecord.category === 'testimonial' ? (
                          <>
                            Endorsed by <strong className="text-[#292B27]">{selectedRecord.issuer}</strong>
                          </>
                        ) : (
                          <>
                            Awarded to <strong className="text-[#292B27]">{selectedRecord.recipient}</strong>
                          </>
                        )}
                      </p>
                    </div>

                    {/* Architectural Seal SVG */}
                    <svg
                      width="68"
                      height="68"
                      viewBox="0 0 68 68"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <circle cx="34" cy="34" r="31" fill="#343A24" stroke="#C6A65B" strokeWidth="2" />
                      <circle cx="34" cy="34" r="24" fill="none" stroke="#C6A65B" strokeWidth="0.9" strokeDasharray="3 2" />
                      <path d="M34 15L38.5 29.5L53 34L38.5 38.5L34 53L29.5 38.5L15 34L29.5 29.5Z" fill="#C6A65B" opacity="0.25" />
                      <text
                        x="34"
                        y="38"
                        textAnchor="middle"
                        fill="#DECA8D"
                        fontSize="13"
                        fontWeight="700"
                        fontFamily="Georgia, serif"
                      >
                        KS
                      </text>
                    </svg>
                  </div>

                  {/* Attributable Client Quote (when inspecting a testimonial) */}
                  {selectedRecord.category === 'testimonial' && selectedRecord.quote && (
                    <blockquote className="p-4 sm:p-5 bg-[#F5F4EF] rounded-[2px] border border-[#292B27]/12 space-y-2">
                      <Quote className="w-5 h-5 text-[#9B7E38]" />
                      <p className="text-sm sm:text-base text-[#292B27] leading-relaxed font-medium">
                        &ldquo;{selectedRecord.quote}&rdquo;
                      </p>
                      <footer className="text-xs text-[#595B53] pt-1">
                        &mdash; <strong className="text-[#343A24]">{selectedRecord.issuer}</strong>
                        {selectedRecord.issuerNote && ` · ${selectedRecord.issuerNote}`}
                      </footer>
                    </blockquote>
                  )}

                  {/* Key Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[#77786F] block">
                        {selectedRecord.category === 'testimonial' ? 'Client / Signatory' : 'Issuing Authority'}
                      </span>
                      <strong className="text-[#292B27] text-sm block mt-0.5">
                        {selectedRecord.issuer}
                      </strong>
                      {selectedRecord.issuerNote && (
                        <span className="text-[11px] text-[#9B7E38] block mt-0.5">
                          {selectedRecord.issuerNote}
                        </span>
                      )}
                    </div>
                    <div>
                      <span className="text-[#77786F] block">Date / Period</span>
                      <strong className="font-numeric text-[#292B27] text-sm inline-flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C6A65B]" />
                        {selectedRecord.date}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#77786F] block">Location</span>
                      <strong className="text-[#292B27] text-sm inline-flex items-center gap-1.5 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C6A65B]" />
                        <span>{selectedRecord.location}</span>
                      </strong>
                    </div>
                  </div>

                  {/* Scope & Summary */}
                  <div className="space-y-3 pt-2 border-t border-[#292B27]/10">
                    <div className="text-xs font-semibold text-[#343A24]">
                      Scope / Project: {selectedRecord.domain}
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                      {selectedRecord.summary}
                    </p>
                  </div>

                  {/* Verified Highlights */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#343A24]">
                      {selectedRecord.category === 'testimonial'
                        ? 'Delivered Project Outcomes'
                        : 'Key Certified Scope & Highlights'}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#292B27]">
                      {selectedRecord.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 p-2.5 bg-[#F5F4EF] rounded-[2px] border border-[#292B27]/10"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9B7E38] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedRecord.disclaimer && (
                    <p className="text-xs text-[#595B53] bg-[#F5F4EF] p-3 rounded-[2px] border border-[#292B27]/10">
                      Note: {selectedRecord.disclaimer}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <span className="text-xs text-[#595B53]">
                  Project records and client verification contacts are available on request at our Feroke office.
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  {onOpenContactModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecord(null);
                        onOpenContactModal();
                      }}
                      className="min-h-[44px] px-5 py-2.5 bg-[#343A24] hover:bg-[#242918] text-[#C6A65B] font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors whitespace-nowrap"
                    >
                      {selectedRecord.category === 'testimonial'
                        ? 'Discuss Similar Project'
                        : 'Request Verification Copy'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedRecord(null)}
                    className="min-h-[44px] px-4 py-2.5 bg-white hover:bg-[#ECEAE2] text-[#292B27] border border-[#292B27]/15 font-medium text-xs uppercase tracking-wider rounded-[3px] transition-colors whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
