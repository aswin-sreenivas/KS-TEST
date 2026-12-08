/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Architectural Project Archive & Portfolio
 */

import React, { useState, useMemo } from 'react';
import { PROJECTS, CREDENTIALS_DATA, ProjectItem } from '../data/company';
import { PageRoute } from '../types/app';
import {
  MapPin,
  ArrowRight,
  ShieldCheck,
  Eye,
  Compass,
  UserCheck,
} from 'lucide-react';

interface ProjectsProps {
  onOpenProjectModal: (project: ProjectItem) => void;
  onOpenContactModal: () => void;
  onNavigate?: (page: PageRoute, hashSection?: string) => void;
}

type CategoryFilter = 'all' | 'commercial' | 'residential' | 'construction' | 'survey';
type StatusFilter = 'all' | 'Ongoing' | 'Upcoming' | 'Completed' | 'Proposed';

const CATEGORY_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All Projects' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'residential', label: 'Residential & Villas' },
  { id: 'construction', label: 'EPC & Construction' },
  { id: 'survey', label: 'Road & Site Surveys' },
];

export const Projects: React.FC<ProjectsProps> = ({
  onOpenProjectModal,
  onOpenContactModal,
  onNavigate,
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      let matchesCategory = true;
      if (activeFilter === 'commercial') {
        matchesCategory = proj.projectType === 'Commercial Building';
      } else if (activeFilter === 'residential') {
        matchesCategory =
          proj.projectType === 'Residential Building' ||
          proj.projectType === 'Apartment Building' ||
          proj.projectType === 'Villa Project';
      } else if (activeFilter === 'construction') {
        matchesCategory = proj.category === 'construction';
      } else if (activeFilter === 'survey') {
        matchesCategory = proj.category === 'survey';
      }

      const matchesStatus = statusFilter === 'all' || proj.status === statusFilter;
      return matchesCategory && matchesStatus;
    });
  }, [activeFilter, statusFilter]);

  return (
    <div className="w-full pt-28 pb-20">
      {/* Header Banner */}
      <header className="ks-page-header mb-12">
        <div className="corporate-container">
          <div className="max-w-3xl space-y-3">
            <span className="ks-kicker ks-kicker--light">
              Architectural Drawings &amp; Civil Works
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-heading font-semibold text-white tracking-tight">
              Projects &amp; Portfolio
            </h1>
            <p className="text-base sm:text-lg text-white/85 font-normal leading-relaxed">
              Explore our commercial developments, residential villas, land surveying assignments, and documented civil subcontract works.
            </p>
          </div>
        </div>
      </header>

      <div className="corporate-container space-y-12">
        {/* Interactive Filter Bars — Horizontally scrollable on narrow viewports */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#292B27]/10">
          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="ks-tab-bar"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`ks-tab-btn ${isActive ? 'ks-tab-btn--active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 text-xs shrink-0">
            <span className="text-[#595B53] uppercase font-semibold tracking-wider text-[11px]">
              Status:
            </span>
            <div
              role="group"
              aria-label="Filter projects by status"
              className="flex items-center gap-1 bg-[#ECEAE2] p-1 rounded-[3px] border border-[#292B27]/8 overflow-x-auto"
            >
              {(['all', 'Ongoing', 'Upcoming', 'Completed', 'Proposed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className={`shrink-0 min-h-[44px] px-3 py-2 rounded-[2px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24] ${
                    statusFilter === status
                      ? 'bg-white text-[#292B27] font-semibold shadow-xs'
                      : 'text-[#595B53] hover:text-[#292B27]'
                  }`}
                >
                  {status === 'all' ? (
                    <>
                      All (<span className="font-numeric font-bold">{PROJECTS.length}</span>)
                    </>
                  ) : (
                    status
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Portfolio Grid or Empty Filter State */}
        {filteredProjects.length === 0 ? (
          <div className="p-10 bg-white rounded-[2px] border border-[#292B27]/10 text-center space-y-3">
            <p className="text-sm font-medium text-[#343A24]">
              No projects match the selected category and status combination.
            </p>
            <p className="text-xs text-[#595B53]">
              Reset filters to inspect all architectural proposals and documented projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setStatusFilter('all');
              }}
              className="ks-btn ks-btn--olive mt-1"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="ks-card ks-interactive-card group"
              >
                <div>
                  {/* Image Showcase or Clean Blueprint Placeholder */}
                  {project.hasBlueprintPlaceholder ? (
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#242918] flex flex-col items-center justify-center text-center p-5 text-white">
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          <pattern
                            id={`card-blueprint-${project.id}`}
                            width="24"
                            height="24"
                            patternUnits="userSpaceOnUse"
                          >
                            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#C6A65B" strokeWidth="0.7" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill={`url(#card-blueprint-${project.id})`} />
                      </svg>
                      <div className="relative z-10 flex flex-col items-center space-y-2">
                        <div className="w-10 h-10 rounded-[2px] bg-[#343A24] border border-[#C6A65B]/45 flex items-center justify-center text-[#C6A65B]">
                          <Compass className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-semibold text-white tracking-wide">
                          Plans available on request
                        </span>
                      </div>

                      <div className="absolute top-3 left-3 bg-[#343A24] text-white text-[11px] px-2 py-0.5 rounded-[2px] flex items-center gap-1.5 font-medium border border-[#C6A65B]/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C6A65B]" />
                        <span>{project.status}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                      <picture className="block w-full h-full">
                        {project.thumbnailWebp && (
                          <source srcSet={project.thumbnailWebp} type="image/webp" />
                        )}
                        <img
                          src={project.image}
                          alt={`${project.title} in ${project.location} — ${project.projectType} exterior elevation`}
                          width={1280}
                          height={778}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </picture>

                      <div className="absolute top-3 left-3 bg-[#343A24] text-white text-[11px] px-2 py-0.5 rounded-[2px] flex items-center gap-1.5 font-medium">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            project.status === 'Completed'
                              ? 'bg-emerald-400'
                              : project.status === 'Ongoing'
                                ? 'bg-amber-400'
                                : project.status === 'Upcoming'
                                  ? 'bg-sky-400'
                                  : 'bg-[#C6A65B]'
                          }`}
                        />
                        <span>{project.status}</span>
                      </div>

                      <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center">
                        <span className="px-3.5 py-1.5 bg-[#343A24] text-[#C6A65B] rounded-[2px] text-xs font-semibold uppercase tracking-wider flex items-center gap-2 border border-[#C6A65B]/40">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Inspect Details</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#595B53]">
                      <span className="font-semibold text-[#9B7E38] uppercase tracking-wider">
                        {project.projectType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                        {project.location}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-semibold text-[#343A24] group-hover:text-[#9B7E38] transition-colors duration-150 leading-snug">
                      {project.title}
                    </h2>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#343A24] font-medium">
                      <UserCheck className="w-3.5 h-3.5 text-[#9B7E38] shrink-0" />
                      <span>{project.client.name}</span>
                      <span aria-hidden="true" className="text-[#595B53]">·</span>
                      <span className="text-[#595B53] font-normal">{project.client.sector}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A4D46] line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-3.5 bg-[#F5F4EF] border-t border-[#292B27]/10 flex items-center justify-between text-xs text-[#292B27]">
                  {project.hasBlueprintPlaceholder ? (
                    <span className="text-[11px] font-medium text-[#595B53]">
                      Plans available on request
                    </span>
                  ) : project.totalArea ? (
                    <span className="font-numeric text-[#4A4D46] text-[11px]">
                      Built-up: <strong className="text-[#292B27] font-bold">{project.totalArea}</strong>
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#595B53]">
                      {project.category === 'construction'
                        ? 'EPC / Structural Subcontract'
                        : project.category === 'survey'
                          ? 'Road Survey & Works'
                          : 'Architectural Study'}
                    </span>
                  )}

                  {project.hasBlueprintPlaceholder ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(project)}
                        className="sr-only ks-stretched-trigger"
                      >
                        Inspect drawings for {project.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (onNavigate) {
                            onNavigate('contact');
                          } else {
                            onOpenContactModal();
                          }
                        }}
                        className="ks-link-action relative z-10"
                      >
                        <span>Request Plans</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenProjectModal(project)}
                      className="ks-link-action ks-stretched-trigger"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Subcontract Credential Callout */}
        <section className="p-6 sm:p-8 bg-white rounded-[2px] border border-[#292B27]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 ks-kicker">
              <ShieldCheck className="w-4 h-4 text-[#C6A65B]" aria-hidden="true" />
              <span>Documented Subcontract Certification</span>
            </div>
            <h2 className="text-2xl font-heading font-semibold text-[#343A24]">
              Government ITI Building SC Development, Tuneri
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
              Certificate dated {CREDENTIALS_DATA.certificate.issueDate} issued by {CREDENTIALS_DATA.certificate.issuer} records K S Associates' subcontract execution of RCC foundations, columns, beams, and slabs in compliance with approved drawings.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContactModal}
            className="ks-btn ks-btn--olive"
          >
            Enquire for Subcontracts
          </button>
        </section>
      </div>
    </div>
  );
};
