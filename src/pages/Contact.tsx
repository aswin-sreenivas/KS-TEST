/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Contact & Consultation Desk
 */

import React from 'react';
import { COMPANY_INFO } from '../data/company';
import { WhatsAppDirectDesk } from '../components/WhatsAppDirectDesk';
import {
  Phone,
  Mail,
  MapPin,
  FileText,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';

export const Contact: React.FC = () => {
  const mapEmbedUrl = `https://www.google.com/maps?q=${COMPANY_INFO.coordinates.lat},${COMPANY_INFO.coordinates.lng}&z=17&hl=en&output=embed`;

  return (
    <div className="w-full pt-28 pb-24 sm:pb-20">
      {/* Header Banner */}
      <section className="bg-[#343A24] text-white py-16 sm:py-20 mb-14 border-b border-[#C6A65B]/20">
        <div className="corporate-container">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A65B]">
              Engineering Consultation & Desk
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-heading font-semibold text-white tracking-tight">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg text-white/85 font-normal leading-relaxed">
              Reach our engineering office in Feroke, Calicut to discuss construction works, land surveying, or 3D architectural visualizations.
            </p>
          </div>
        </div>
      </section>

      <div className="corporate-container space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Official Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9B7E38]">
                Official Registered Office
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#343A24] mt-1">
                {COMPANY_INFO.fullName}
              </h2>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#9B7E38] mt-1">
                {COMPANY_INFO.tagline}
              </p>
            </div>

            {/* Contact Details List */}
            <div className="space-y-3.5">
              {/* Direct Telephone */}
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#343A24] text-[#C6A65B] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#595B53]">
                    Call (Primary Contact Number)
                  </div>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="min-h-[44px] inline-flex items-center text-base font-numeric font-bold text-[#292B27] hover:text-[#9B7E38] transition-colors"
                  >
                    {COMPANY_INFO.displayPhone}
                  </a>
                  <p className="text-xs text-[#595B53]">
                    Available for consultations, site visits, and project enquiries.
                  </p>
                </div>
              </div>

              {/* WhatsApp Hotline */}
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#595B53]">
                    WhatsApp (Official Desk)
                  </div>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                      COMPANY_INFO.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center text-base font-numeric font-bold text-[#292B27] hover:text-[#15803D] transition-colors"
                  >
                    {COMPANY_INFO.displayWhatsApp}
                  </a>
                  <p className="text-xs text-[#595B53]">
                    Instant messaging for drawings, site surveys, and quotes.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#343A24] text-[#C6A65B] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 overflow-hidden">
                  <div className="text-[11px] uppercase tracking-wider text-[#595B53]">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[#292B27] hover:text-[#9B7E38] transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  <p className="text-xs text-[#595B53]">
                    Send tender documents, architectural CAD files, and enquiries.
                  </p>
                </div>
              </div>

              {/* Office Address */}
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#343A24] text-[#C6A65B] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#595B53]">
                    Office Location
                  </div>
                  <p className="text-sm text-[#292B27] leading-relaxed font-medium mt-1">
                    {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.landmark}
                    <br />
                    {COMPANY_INFO.address.postOffice}, {COMPANY_INFO.address.city} – {COMPANY_INFO.address.pincode}
                    <br />
                    <span className="text-[#595B53] font-normal">
                      {COMPANY_INFO.address.state}, {COMPANY_INFO.address.country}
                    </span>
                  </p>
                </div>
              </div>

              {/* GSTIN */}
              <div className="p-4 bg-white rounded-[2px] border border-[#292B27]/10 flex items-start gap-4">
                <div className="w-9 h-9 rounded-[2px] bg-[#343A24] text-[#C6A65B] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#595B53]">
                    Tax Registration
                  </div>
                  <p className="text-sm font-numeric font-bold text-[#292B27] mt-1">
                    GSTIN: {COMPANY_INFO.gstin}
                  </p>
                  <p className="text-xs text-[#595B53] mt-0.5">
                    Official Goods & Services Tax identification number.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Engineering Dispatch Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-[2px] border border-[#292B27]/12 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9B7E38]">
                Direct WhatsApp Dispatch · Zero Forms
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-semibold text-[#343A24] mt-1">
                Start a Project Chat on WhatsApp
              </h2>
              <p className="text-xs sm:text-sm text-[#595B53] mt-1">
                Tap your service, project stage, and location below to generate an instant structured brief and open WhatsApp directly with our engineering desk.
              </p>
            </div>

            <WhatsAppDirectDesk variant="page" />
          </div>
        </div>

        {/* Map Section */}
        <section className="bg-white rounded-[2px] overflow-hidden border border-[#292B27]/10 space-y-4 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#292B27]/8">
            <div>
              <h2 className="font-heading font-semibold text-xl text-[#343A24]">
                Office Location Map
              </h2>
              <p className="text-xs text-[#595B53]">
                {COMPANY_INFO.address.landmark}, Feroke, Calicut, {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}
              </p>
            </div>
            <a
              href={COMPANY_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs text-[#9B7E38] hover:text-[#292B27] font-semibold transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 rounded-[2px] overflow-hidden bg-black/5 relative">
            <iframe
              title="K S Associates Office Location Map"
              src={mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
