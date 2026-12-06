/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Direct WhatsApp Engineering Dispatch Desk (No-Form Instant Connect)
 */

import React, { useEffect, useMemo, useState } from 'react';
import { COMPANY_INFO } from '../data/company';
import { ServiceCategory } from '../types/app';
import {
  ArrowUpRight,
  Box,
  Building2,
  Check,
  Compass,
  Copy,
  Layers,
  Phone,
} from 'lucide-react';

interface WhatsAppDirectDeskProps {
  defaultService?: ServiceCategory | '';
  variant?: 'page' | 'modal';
}

type DisciplineId = 'Construction' | 'Survey' | '3D Design' | 'General';

interface DisciplineOption {
  id: DisciplineId;
  code: string;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DISCIPLINES: ReadonlyArray<DisciplineOption> = [
  {
    id: 'Construction',
    code: '01',
    label: 'Construction & RCC',
    subtitle: 'Structural civil works, slabs & buildings',
    icon: Building2,
  },
  {
    id: 'Survey',
    code: '02',
    label: 'Land & Route Survey',
    subtitle: 'Total Station, DGPS, boundary & DPR',
    icon: Compass,
  },
  {
    id: '3D Design',
    code: '03',
    label: '3D Design & CAD',
    subtitle: 'Exterior renders, plans & elevations',
    icon: Box,
  },
  {
    id: 'General',
    code: '04',
    label: 'Full Consultation',
    subtitle: 'Combined survey, design & execution',
    icon: Layers,
  },
];

const PROJECT_STAGES = [
  'New Project Planning',
  'Site Survey Needed',
  'Drawings Ready',
  'Ongoing Site',
] as const;

const REGIONS = [
  'Feroke · Calicut',
  'Kozhikode District',
  'Malappuram',
  'Other Kerala / Outstation',
] as const;

export const WhatsAppDirectDesk: React.FC<WhatsAppDirectDeskProps> = ({
  defaultService = '',
  variant = 'page',
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineId>(
    defaultService || 'Construction'
  );
  const [selectedStage, setSelectedStage] = useState<(typeof PROJECT_STAGES)[number]>(
    PROJECT_STAGES[0]
  );
  const [selectedRegion, setSelectedRegion] = useState<(typeof REGIONS)[number]>(
    REGIONS[0]
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setSelectedDiscipline(defaultService);
    }
  }, [defaultService]);

  const activeDisciplineObj = useMemo(
    () => DISCIPLINES.find((d) => d.id === selectedDiscipline) || DISCIPLINES[0],
    [selectedDiscipline]
  );

  const formattedMessage = useMemo(() => {
    return [
      'Hello K S Associates,',
      '',
      `Discipline: ${activeDisciplineObj.label}`,
      `Project Stage: ${selectedStage}`,
      `Site Location: ${selectedRegion}`,
      '',
      'Please share availability for an engineering discussion / quote.',
    ].join('\n');
  }, [activeDisciplineObj.label, selectedStage, selectedRegion]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div className="space-y-5">
      {/* Step 1: Select Discipline (1-tap architectural cards) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#343A24]">
            1. Select Engineering Discipline
          </span>
          <span className="text-[#77786F] text-[11px]">Tap to tailor message</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {DISCIPLINES.map((item) => {
            const Icon = item.icon;
            const isActive = selectedDiscipline === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedDiscipline(item.id)}
                className={`text-left p-3.5 rounded-[2px] border transition-colors duration-150 flex items-start gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24] ${
                  isActive
                    ? 'bg-[#343A24] text-white border-[#343A24]'
                    : 'bg-[#F5F4EF] text-[#292B27] border-[#292B27]/12 hover:border-[#343A24]'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-[2px] flex items-center justify-center shrink-0 border ${
                    isActive
                      ? 'bg-[#C6A65B] text-[#292B27] border-[#C6A65B]'
                      : 'bg-white text-[#343A24] border-[#292B27]/12'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-numeric text-[10px] ${
                        isActive ? 'text-[#C6A65B]' : 'text-[#9B7E38]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="text-xs sm:text-sm font-heading font-semibold truncate">
                      {item.label}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] leading-snug mt-0.5 ${
                      isActive ? 'text-white/80' : 'text-[#595B53]'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Project Stage & Location Quick Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#343A24]">
            2. Project Stage
          </span>
          <div role="group" aria-label="Select project stage" className="grid grid-cols-1 gap-1.5">
            {PROJECT_STAGES.map((stage) => {
              const isActive = selectedStage === stage;
              return (
                <button
                  key={stage}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedStage(stage)}
                  className={`min-h-[40px] px-3 py-2 text-left text-xs rounded-[2px] border transition-colors duration-150 whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24] ${
                    isActive
                      ? 'bg-[#343A24] text-[#DECA8D] border-[#343A24] font-semibold'
                      : 'bg-white text-[#4A4D46] border-[#292B27]/12 hover:border-[#343A24] hover:text-[#292B27]'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-[#343A24]">
            3. Site Region
          </span>
          <div role="group" aria-label="Select site region" className="grid grid-cols-1 gap-1.5">
            {REGIONS.map((region) => {
              const isActive = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedRegion(region)}
                  className={`min-h-[40px] px-3 py-2 text-left text-xs rounded-[2px] border transition-colors duration-150 whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24] ${
                    isActive
                      ? 'bg-[#343A24] text-[#DECA8D] border-[#343A24] font-semibold'
                      : 'bg-white text-[#4A4D46] border-[#292B27]/12 hover:border-[#343A24] hover:text-[#292B27]'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Executive WhatsApp Brief Card */}
      <div className="bg-[#242918] text-white rounded-[2px] border border-[#C6A65B]/35 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5 text-xs">
          <div className="flex items-center gap-2 text-[#DECA8D] font-semibold uppercase tracking-wider">
            <span>Direct WhatsApp Brief Preview</span>
          </div>
          <button
            type="button"
            onClick={handleCopyBrief}
            className="min-h-[36px] px-2.5 py-1 bg-white/10 hover:bg-white/15 text-white/90 rounded-[2px] text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A65B]"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#C6A65B]" />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>

        <pre className="font-sans text-xs sm:text-[13px] text-white/90 whitespace-pre-wrap leading-relaxed">
          {formattedMessage}
        </pre>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/70 border-t border-white/10">
          <span>
            Recipient: <strong className="text-white">{COMPANY_INFO.name} Official Desk</strong>
          </span>
          <span className="font-numeric text-[#25D366]">{COMPANY_INFO.displayWhatsApp}</span>
        </div>
      </div>

      {/* Primary WhatsApp Launch + Direct Call */}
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
          <span>Open WhatsApp Chat Now</span>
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
    </div>
  );
};
