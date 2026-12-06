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
} from 'lucide-react';

interface CertificatesAwardsSectionProps {
  onOpenContactModal?: (service?: ServiceCategory) => void;
  bgClass?: string;
}

type CredentialFilter = 'all' | 'certificate' | 'award';

export const CertificatesAwardsSection: React.FC<CertificatesAwardsSectionProps> = ({
  onOpenContactModal,
  bgClass = 'bg-[#F5F4EF]',
}) => {
  const [activeTab, setActiveTab] = useState<CredentialFilter>('all');
  const [selectedRecord, setSelectedRecord] = useState<AwardCertificateItem | null>(null);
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

  const filteredItems = useMemo(() => {
    if (activeTab === 'all') return CERTIFICATES_AND_AWARDS;
    return CERTIFICATES_AND_AWARDS.filter((item) => item.category === activeTab);
  }, [activeTab]);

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
              Credentials, Accreditations &amp; Honors · Demo Showcase
            </span>
            <h2
              id="certificates-awards-heading"
              className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24] leading-tight text-balance"
            >
              Certificates &amp; Awards (Demo Preview)
            </h2>
            <p className="text-sm sm:text-base text-[#4A4D46] leading-relaxed">
              Representative demo showcase of certificates, commercial registrations, and regional engineering honors for {COMPANY_INFO.name}. All entries below are sample placeholders for visual demonstration.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter certificates and awards"
            className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 p-1 bg-white rounded-[3px] border border-[#292B27]/12 self-start lg:self-auto overflow-x-auto max-w-full"
          >
            {[
              { id: 'all' as const, label: 'All Records', count: CERTIFICATES_AND_AWARDS.length },
              { id: 'certificate' as const, label: 'Certificates', count: certificateCount },
              { id: 'award' as const, label: 'Awards & Honors', count: awardCount },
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

        {/* Explicit Demo Disclaimer Notice */}
        <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4A4D46]">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#292B27]">Demo Content Notice:</strong> Every certificate, award title, reference code, and citation displayed in this section is a representative demo showcase until official scanned certificates are published.
            </span>
          </div>
          <span className="font-semibold text-[#9B7E38] whitespace-nowrap shrink-0">
            All Items: Demo Sample
          </span>
        </div>

        {/* Highlighted Formal Record Banner (Demo Showcase Preview) */}
        <div className="bg-[#343A24] text-white rounded-[2px] border border-[#C6A65B]/30 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#DECA8D]">
              <ShieldCheck className="w-4 h-4 text-[#C6A65B] shrink-0" />
              <span className="font-semibold uppercase tracking-wider">
                Demo Sample Record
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

        {/* Certificates & Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isAward = item.category === 'award';
            return (
              <article
                key={item.id}
                className="bg-white rounded-[2px] border border-[#292B27]/12 p-6 flex flex-col justify-between space-y-5 hover:border-[#343A24] transition-colors duration-150"
              >
                <div className="space-y-4">
                  {/* Top Credential Emblem + Unboxed Metadata */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#292B27]/10">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#595B53]">
                        <span className="font-semibold text-[#9B7E38]">
                          {isAward ? 'Award & Honor' : 'Certificate'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#292B27]">Demo Sample</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-numeric text-[#343A24] text-[11px]">
                          {item.date}
                        </span>
                      </div>
                      <div className="font-numeric text-[11px] text-[#77786F]">
                        Demo Ref: {item.referenceCode}
                      </div>
                    </div>

                    {/* Architectural Crest / Seal Graphic */}
                    <div
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-[2px] flex items-center justify-center shrink-0 border ${
                        isAward
                          ? 'bg-[#343A24] text-[#C6A65B] border-[#C6A65B]/40'
                          : 'bg-[#F5F4EF] text-[#343A24] border-[#292B27]/15'
                      }`}
                    >
                      {isAward ? (
                        <Award className="w-5 h-5" />
                      ) : (
                        <FileCheck className="w-5 h-5 text-[#9B7E38]" />
                      )}
                    </div>
                  </div>

                  {/* Credential Title & Issuing Body */}
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-heading font-semibold text-[#343A24] leading-snug">
                      {item.title}
                    </h3>
                    <div className="text-xs font-medium text-[#292B27]">
                      Issued by {item.issuer}
                    </div>
                    <div className="text-xs text-[#595B53] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Concise Summary */}
                  <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-[#292B27]/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-[#595B53] truncate">{item.domain}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedRecord(item)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#343A24] hover:text-[#9B7E38] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
                  >
                    <span>View Citation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Certificate & Award Inspection Modal */}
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
                {selectedRecord.category === 'award' ? (
                  <Award className="w-4 h-4 text-[#C6A65B]" />
                ) : (
                  <ShieldCheck className="w-4 h-4 text-[#C6A65B]" />
                )}
                <span className="font-semibold uppercase tracking-wider text-[#DECA8D]">
                  {selectedRecord.category === 'award'
                    ? 'Demo Award & Citation'
                    : 'Demo Certificate Record'}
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
                aria-label="Close credential preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Formal Framed Certificate Plate */}
            <div className="p-5 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
              <div className="bg-white border border-[#292B27]/15 p-6 sm:p-8 rounded-[2px] space-y-6">
                {/* Outer Engraved Rule */}
                <div className="border border-[#C6A65B]/50 p-5 sm:p-7 rounded-[2px] space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#292B27]/10 pb-5">
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
                        {selectedRecord.category === 'award'
                          ? 'Demo Preview · Recognition & Award'
                          : 'Demo Preview · Certificate Record'}
                      </div>
                      <h3
                        id={modalTitleId}
                        className="text-2xl sm:text-3xl font-heading font-semibold text-[#343A24] leading-tight"
                      >
                        {selectedRecord.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A4D46]">
                        Awarded to <strong className="text-[#292B27]">{selectedRecord.recipient}</strong>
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

                  {/* Key Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[#77786F] block">Issuing Authority</span>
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
                      <strong className="text-[#292B27] text-sm block mt-0.5">
                        {selectedRecord.location}
                      </strong>
                    </div>
                  </div>

                  {/* Citation Body */}
                  <div className="space-y-3 pt-2 border-t border-[#292B27]/10">
                    <div className="text-xs font-semibold text-[#343A24]">
                      Scope / Domain: {selectedRecord.domain}
                    </div>
                    <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                      {selectedRecord.summary}
                    </p>
                  </div>

                  {/* Verified Highlights */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#343A24]">
                      Key Certified Scope &amp; Highlights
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
                  Demo sample layout — original verified documents are available upon request at our Feroke office.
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
                      Request Verification Copy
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
