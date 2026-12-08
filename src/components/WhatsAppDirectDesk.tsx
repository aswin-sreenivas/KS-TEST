/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Direct WhatsApp Consultation Form
 */

import React, { useEffect, useId, useMemo, useState } from 'react';
import { COMPANY_INFO } from '../data/company';
import { ServiceCategory } from '../types/app';
import { ArrowUpRight, Phone } from 'lucide-react';

interface WhatsAppDirectDeskProps {
  defaultService?: ServiceCategory | '';
  variant?: 'page' | 'modal';
}

type ServiceOption = ServiceCategory | 'General Consultation';

export const WhatsAppDirectDesk: React.FC<WhatsAppDirectDeskProps> = ({
  defaultService = '',
  variant = 'page',
}) => {
  const formId = useId();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceOption>(defaultService || 'Construction');
  const [projectStage, setProjectStage] = useState('New Project Planning');
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello K S Associates,',
      '',
      fullName.trim() ? `Name: ${fullName.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service: ${service}`,
      `Project Stage: ${projectStage}`,
      location.trim() ? `Site Location: ${location.trim()}` : 'Site Location: Feroke / Calicut',
      details.trim() ? `Project Details: ${details.trim()}` : null,
      '',
      'Please share availability for an engineering consultation / quote.',
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  }, [fullName, phone, service, projectStage, location, details]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const nameId = `${formId}-name`;
  const phoneId = `${formId}-phone`;
  const serviceId = `${formId}-service`;
  const stageId = `${formId}-stage`;
  const locationId = `${formId}-location`;
  const detailsId = `${formId}-details`;

  const inputClassName =
    'w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-[#292B27]/18 rounded-[3px] text-base sm:text-sm text-[#292B27] placeholder:text-black/35 focus:outline-none focus:ring-1 focus:ring-[#343A24] focus:border-[#343A24] transition-colors';

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
      {/* Row 1: Full Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={nameId}
            className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
          >
            Full Name
          </label>
          <input
            id={nameId}
            name="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your name"
            className={inputClassName}
          />
        </div>

        <div>
          <label
            htmlFor={phoneId}
            className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={COMPANY_INFO.displayPhone}
            className={inputClassName}
          />
        </div>
      </div>

      {/* Row 2: Service Required & Project Stage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={serviceId}
            className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
          >
            Service Required
          </label>
          <select
            id={serviceId}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceOption)}
            className={inputClassName}
          >
            <option value="Construction">Construction &amp; RCC Works</option>
            <option value="Survey">Land &amp; Route Survey</option>
            <option value="General Consultation">Full Consultation</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={stageId}
            className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
          >
            Project Stage
          </label>
          <select
            id={stageId}
            name="projectStage"
            value={projectStage}
            onChange={(e) => setProjectStage(e.target.value)}
            className={inputClassName}
          >
            <option value="New Project Planning">New Project Planning</option>
            <option value="Site Survey Needed">Site Survey Needed</option>
            <option value="Drawings Ready">Drawings Ready</option>
            <option value="Ongoing Site">Ongoing Site</option>
          </select>
        </div>
      </div>

      {/* Row 3: Site Location */}
      <div>
        <label
          htmlFor={locationId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
        >
          Site Location
        </label>
        <input
          id={locationId}
          name="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Feroke, Kozhikode / Malappuram"
          className={inputClassName}
        />
      </div>

      {/* Row 4: Project Details */}
      <div>
        <label
          htmlFor={detailsId}
          className="block text-xs font-semibold uppercase tracking-wider text-[#343A24] mb-1.5"
        >
          Project Brief / Requirements
        </label>
        <textarea
          id={detailsId}
          name="details"
          rows={variant === 'modal' ? 3 : 4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Share plot extent, proposed built-up area, survey scope, or construction requirements..."
          className="w-full px-3.5 py-2.5 bg-white border border-[#292B27]/18 rounded-[3px] text-base sm:text-sm text-[#292B27] placeholder:text-black/35 focus:outline-none focus:ring-1 focus:ring-[#343A24] focus:border-[#343A24] transition-colors resize-y"
        />
      </div>

      {/* Primary WhatsApp Send + Direct Call */}
      <div className={`flex flex-col ${variant === 'page' ? 'sm:flex-row' : ''} gap-3 pt-1`}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[48px] px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-[#17211B] font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center justify-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <span>Send via WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>

        <a
          href={`tel:${COMPANY_INFO.phone}`}
          className="min-h-[48px] px-5 py-3 bg-[#F5F4EF] hover:bg-[#ECEAE2] text-[#343A24] border border-[#292B27]/18 font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
        >
          <Phone className="w-4 h-4 text-[#9B7E38]" />
          <span>
            Call <span className="font-numeric">{COMPANY_INFO.displayPhone}</span>
          </span>
        </a>
      </div>
    </form>
  );
};
