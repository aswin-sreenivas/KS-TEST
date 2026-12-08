/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Client Roster & Project Partnerships Showcase
 */

import React, { useEffect, useMemo, useState } from 'react';
import { CLIENTS, PROJECTS, ClientItem, ProjectItem } from '../data/company';
import { ServiceCategory } from '../types/app';
import clientHandoverImg from '@/src/assets/images/client_site_handover_1796557233076.jpg';
import clientHandoverWebp from '@/src/assets/optimized/client_site_handover.webp';
import { ArrowRight, ArrowUpRight, Building2, Compass, MapPin, UserCheck } from 'lucide-react';

interface ClientsSectionProps {
  onOpenProjectModal?: (project: ProjectItem) => void;
  onOpenContactModal?: (service?: ServiceCategory) => void;
  variant?: 'default' | 'compact';
  bgClass?: string;
}

type SectorFilter = 'all' | ClientItem['sector'];

const SECTOR_TABS: ReadonlyArray<{ id: SectorFilter; label: string }> = [
  { id: 'all', label: 'All Clients' },
  { id: 'EPC & Institutional', label: 'EPC & Institutional' },
  { id: 'Commercial', label: 'Commercial' },
  { id: 'Infrastructure & Survey', label: 'Infrastructure & Survey' },
  { id: 'Residential & Villas', label: 'Residential & Villas' },
];

const SERVICE_MAP: Record<ClientItem['serviceLine'], ServiceCategory | undefined> = {
  Construction: 'Construction',
  Survey: 'Survey',
  Integrated: undefined,
};

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  onOpenProjectModal,
  onOpenContactModal,
  variant = 'default',
  bgClass = 'bg-white',
}) => {
  const [activeSector, setActiveSector] = useState<SectorFilter>('all');
  const [imageFailed, setImageFailed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const filteredClients = useMemo(() => {
    if (activeSector === 'all') return CLIENTS;
    return CLIENTS.filter((client) => client.sector === activeSector);
  }, [activeSector]);

  const trackClients = useMemo(() => {
    if (filteredClients.length === 0) return [];
    if (filteredClients.length === 1) {
      return [...filteredClients, ...filteredClients, ...filteredClients, ...filteredClients];
    }
    return filteredClients.length <= 3
      ? [...filteredClients, ...filteredClients]
      : filteredClients;
  }, [filteredClients]);

  const findLinkedProject = (projectId?: string): ProjectItem | undefined => {
    if (!projectId) return undefined;
    return PROJECTS.find((p) => p.id === projectId);
  };

  const renderPasses = isHydrated ? [0, 1] : [0];
  const isWhiteSection = bgClass === 'bg-white';

  return (
    <section
      id="clients-section"
      aria-labelledby="clients-heading"
      className={`ks-section ${bgClass} scroll-mt-24`}
    >
      <div className="corporate-container space-y-12">
        {/* Top Header & Site Collaboration Visual */}
        {variant === 'default' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <header className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="ks-kicker">
                  Client Roster &amp; Engagements
                </span>
                <h2 id="clients-heading" className="ks-heading-lg">
                  Trusted by Institutional, Commercial &amp; Residential Clients
                </h2>
                <p className="ks-lead">
                  From EPC structural subcontracts on public infrastructure and 350 km highway route surveys to custom villas and commercial complexes across Kerala, our engineering desk partners directly with clients from ground survey to handover.
                </p>
              </div>

              {/* Clean Quantitative Summary Grid (Tabular Numerals) */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#292B27]/10">
                <div>
                  <div className="font-numeric text-2xl sm:text-3xl text-[#343A24]">
                    {CLIENTS.length}+
                  </div>
                  <div className="text-xs text-[#595B53] mt-0.5">Featured Client Records</div>
                </div>
                <div>
                  <div className="font-numeric text-2xl sm:text-3xl text-[#343A24]">
                    350 km
                  </div>
                  <div className="text-xs text-[#595B53] mt-0.5">Survey Corridor Scope</div>
                </div>
                <div>
                  <div className="font-numeric text-2xl sm:text-3xl text-[#343A24]">
                    10+ yrs
                  </div>
                  <div className="text-xs text-[#595B53] mt-0.5">Engineering Practice</div>
                </div>
              </div>
            </header>

            <div className="lg:col-span-6">
              <figure className="relative h-full min-h-[260px] rounded-[2px] overflow-hidden border border-[#292B27]/12 bg-[#242918]">
                {imageFailed ? (
                  <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center text-white bg-gradient-to-br from-[#343A24] to-[#242918] space-y-3">
                    <Compass className="w-8 h-8 text-[#C6A65B]" aria-hidden="true" />
                    <p className="text-sm font-heading font-semibold">
                      Direct Client &amp; Engineering Coordination
                    </p>
                    <p className="text-xs text-white/75 max-w-sm">
                      Site review, floor plan validation, and RCC execution oversight across Kozhikode and Malappuram.
                    </p>
                  </div>
                ) : (
                  <picture className="block w-full h-full">
                    <source srcSet={clientHandoverWebp} type="image/webp" />
                    <img
                      src={clientHandoverImg}
                      alt="K S Associates civil engineers reviewing architectural floor plans and structural layouts with building clients on site"
                      width={1376}
                      height={768}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                )}
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 text-white">
                  <div className="text-xs text-[#DECA8D] font-medium">
                    On-Site Client Consultation · Feroke, Kozhikode &amp; Malappuram
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 mt-0.5">
                    Transparent CAD drawing reviews, site plan sign-offs, and scheduled field inspections.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        ) : (
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="ks-kicker">
                Client Roster &amp; Engagements
              </span>
              <h2
                id="clients-heading"
                className="text-2xl sm:text-3xl font-heading font-semibold text-[#343A24] text-balance"
              >
                Client Names &amp; Project Details
              </h2>
              <p className="ks-lead">
                Verified institutional contractors, commercial developers, infrastructure partners, and residential clients served by K S Associates.
              </p>
            </div>
          </header>
        )}

        {/* Interactive Sector Filter Bar */}
        <div
          role="group"
          aria-label="Filter clients by sector"
          className="ks-tab-bar"
        >
          {SECTOR_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? CLIENTS.length
                : CLIENTS.filter((c) => c.sector === tab.id).length;
            const isActive = activeSector === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSector(tab.id)}
                className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
              >
                <span>{tab.label}</span>
                <span className={`font-numeric text-[11px] ${isActive ? 'text-white/90' : 'text-[#77786F]'}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Smooth Horizontal Auto-Scrolling Client Roster Track */}
        <div
          className="marquee-viewport py-1"
          aria-label="Client roster continuous showcase"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 z-10 bg-gradient-to-r ${
              isWhiteSection ? 'from-white' : 'from-[#F5F4EF]'
            } to-transparent`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 z-10 bg-gradient-to-l ${
              isWhiteSection ? 'from-white' : 'from-[#F5F4EF]'
            } to-transparent`}
          />

          <div key={activeSector} className={`flex w-max ${isHydrated ? 'marquee-track-slow' : ''}`}>
            {renderPasses.map((passIndex) => {
              const isDuplicatePass = passIndex === 1;
              return (
                <div
                  key={passIndex}
                  aria-hidden={isDuplicatePass}
                  className="flex shrink-0 items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6"
                >
                  {trackClients.map((client, itemIdx) => {
                    const linkedProject = findLinkedProject(client.linkedProjectId);
                    const isHiddenFromTab = isDuplicatePass || itemIdx >= filteredClients.length;
                    const displayIndex = (itemIdx % filteredClients.length) + 1;
                    return (
                      <article
                        key={`${passIndex}-${itemIdx}-${client.id}`}
                        aria-hidden={isHiddenFromTab}
                        className={`marquee-card ks-card ${
                          isWhiteSection ? 'ks-card--ivory' : ''
                        } w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 p-5 sm:p-6 space-y-4`}
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#595B53] pb-3 border-b border-[#292B27]/10">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-numeric text-[#343A24] font-bold">
                                {String(displayIndex).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#9B7E38]">
                                {client.sector}
                              </span>
                            </div>
                            <span className="font-medium text-[#343A24]">
                              {client.status}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h3 className="text-lg font-heading font-semibold text-[#343A24] leading-snug line-clamp-1">
                              {client.clientName}
                            </h3>
                            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4A4D46]">
                              <span className="inline-flex items-center gap-1.5 truncate max-w-full">
                                <UserCheck className="w-3.5 h-3.5 text-[#9B7E38] shrink-0" aria-hidden="true" />
                                <span className="truncate">{client.contactPerson}</span>
                              </span>
                              <span className="inline-flex items-center gap-1.5 truncate max-w-full">
                                <MapPin className="w-3.5 h-3.5 text-[#9B7E38] shrink-0" aria-hidden="true" />
                                <span className="truncate">{client.location}</span>
                              </span>
                            </p>
                          </div>

                          <div className="p-3 bg-[#F5F4EF]/70 rounded-[2px] border border-[#292B27]/10 space-y-1 text-xs">
                            <div className="flex items-center gap-1.5 font-semibold text-[#343A24]">
                              <Building2 className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" aria-hidden="true" />
                              <span className="truncate">{client.projectTitle}</span>
                            </div>
                            <div className="font-numeric text-[#9B7E38] text-[11px] truncate">
                              {client.deliverableMetric}
                            </div>
                          </div>

                          <p className="text-xs text-[#4A4D46] leading-relaxed line-clamp-2">
                            {client.details}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#292B27]/10 flex items-center justify-between gap-2 text-xs">
                          {linkedProject && onOpenProjectModal ? (
                            <button
                              type="button"
                              tabIndex={isHiddenFromTab ? -1 : undefined}
                              onClick={() => onOpenProjectModal(linkedProject)}
                              className="ks-link-action"
                            >
                              <span>Inspect Drawings</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          ) : (
                            <span className="text-[#595B53] text-xs">Client Record</span>
                          )}

                          {onOpenContactModal && (
                            <button
                              type="button"
                              tabIndex={isHiddenFromTab ? -1 : undefined}
                              onClick={() => onOpenContactModal(SERVICE_MAP[client.serviceLine])}
                              className="ks-link-action text-[#9B7E38]"
                            >
                              <span>Enquire</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
