/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Corporate Homepage
 */

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES, PROJECTS, ProjectItem, ServiceItem } from '../data/company';
import { PageRoute, ServiceCategory } from '../types/app';
import { CertificatesAwardsSection } from '../components/CertificatesAwardsSection';
import heroImg1 from '@/src/assets/images/ks_hero_render_1793621473732.jpg';
import heroImg2 from '@/src/assets/images/ks_hero_exterior_2_1793621489483.jpg';
import ceoPortraitImg from '@/src/assets/images/ks_ceo_portrait_1796729518030.jpg';
import managerPortraitImg from '@/src/assets/images/ks_manager_portrait_1796734220698.jpg';
import heroImg1Webp from '@/src/assets/optimized/ks_hero_render.webp';
import heroImg2Webp from '@/src/assets/optimized/ks_hero_exterior_2.webp';
import ceoPortraitWebp from '@/src/assets/optimized/ks_ceo_portrait.webp';
import managerPortraitWebp from '@/src/assets/optimized/ks_manager_portrait.webp';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ArrowUpRight,
  UserCheck,
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageRoute, hashSection?: string) => void;
  onOpenProjectModal: (project: ProjectItem) => void;
  onOpenContactModal: (service?: ServiceCategory) => void;
}

const HERO_SLIDES = [
  {
    img: heroImg1,
    webp: heroImg1Webp,
    caption: 'Contemporary tropical modernist residence exterior architecture in Kerala',
  },
  {
    img: heroImg2,
    webp: heroImg2Webp,
    caption: 'Cantilevered residential architectural pavilion exterior elevation in Calicut',
  },
] as const;

const SERVICE_ID_TO_CATEGORY: Record<ServiceItem['id'], ServiceCategory> = {
  construction: 'Construction',
  survey: 'Survey',
};

const ENGINEERING_PILLARS = [
  {
    title: 'Engineering-Focused Approach',
    description:
      'Every proposal is guided by sound civil engineering principles, systematic layout planning, and disciplined technical review.',
  },
  {
    title: 'Detailed Project Planning',
    description:
      'Comprehensive scheduling, material specification, and phase mapping prevent site bottlenecks and reduce rework costs.',
  },
  {
    title: 'Proven Construction Experience',
    description:
      'Documented subcontract structural works on major institutional buildings including RCC foundations, columns, beams, and slabs.',
  },
  {
    title: 'Precision Site Surveying & Mapping',
    description:
      'Total Station and DGPS workflows verify property lines, levels, and corridor baselines prior to excavation and construction.',
  },
  {
    title: 'Attention to Structural Quality',
    description:
      'Strict adherence to engineering drawings, reinforcement details, shuttering tolerances, and concrete curing protocols.',
  },
  {
    title: 'Client-Oriented Coordination',
    description:
      'Transparent communication, direct engineering contact, and proactive site supervision from initial survey to final handover.',
  },
] as const;

export const Home: React.FC<HomeProps> = ({
  onNavigate,
  onOpenProjectModal,
  onOpenContactModal,
}) => {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  // Primary 4 actual architectural projects from verified documents
  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <div className="w-full">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-[90vh] sm:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#242918]">
        {/* Full-Screen Architectural Background Slider */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.caption}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              activeHeroSlide === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <picture className="block w-full h-full">
              <source srcSet={slide.webp} type="image/webp" />
              <img
                src={slide.img}
                alt={slide.caption}
                width={1376}
                height={768}
                loading="eager"
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover object-center brightness-[0.75] contrast-[1.04]"
              />
            </picture>
          </div>
        ))}

        {/* Architectural Restrained Dark Tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#242918] via-[#242918]/50 to-black/55 pointer-events-none" />

        {/* Hero Content Container */}
        <div className="relative z-10 corporate-container py-28 sm:py-36 flex flex-col justify-center min-h-[90vh] sm:min-h-[92vh]">
          <div className="max-w-4xl space-y-3 sm:space-y-4">
            {/* Main Heading */}
            <h1 className="font-fancy-entry font-bold text-3xl sm:text-5xl lg:text-[64px] text-white tracking-[0.02em] leading-[1.05] sm:leading-[1.02] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              KS ASSOCIATES
              <span className="block mt-0.5 font-heading font-medium text-xs sm:text-base lg:text-lg text-[#DECA8D] tracking-normal leading-tight">
                CIVIL ENGINEERING AND SURVEY WORKS
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-sm sm:text-base text-white/90 font-normal max-w-xl leading-snug sm:leading-relaxed">
              10+ years of industry experience in civil construction &amp; land surveying.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="min-h-[44px] w-full sm:w-auto px-5 py-3 bg-[#C6A65B] hover:bg-[#DECA8D] text-[#292B27] font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenContactModal()}
                className="min-h-[44px] w-full sm:w-auto px-5 py-3 bg-[#343A24]/90 hover:bg-[#343A24] text-white border border-[#C6A65B]/45 hover:border-[#C6A65B] font-medium text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A65B]"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A65B]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== VISION, MISSION & CORE VALUES ===================== */}
      <section id="intro-section" className="py-16 sm:py-24 bg-[#F5F4EF] border-b border-[#292B27]/10">
        <div className="corporate-container space-y-10">
          {/* Clean Horizontal Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
                Engineering Purpose · Feroke, Calicut
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24] leading-tight">
                Vision, Mission &amp; Core Values
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#343A24] hover:text-[#9B7E38] transition-colors duration-150 group self-start md:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
            >
              <span>About Leadership &amp; Practice</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Horizontal 3-Column Layout: Vision, Mission & Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* 01 · VISION */}
            <div className="bg-white p-6 sm:p-7 rounded-[2px] border border-[#292B27]/10 border-t-2 border-t-[#C6A65B] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7E38]">
                    Our Vision
                  </span>
                  <span className="font-numeric text-xs text-[#343A24]">01</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  To be among Kerala&apos;s most trusted civil engineering and land surveying practices—recognized for structural reliability, clear planning, and enduring landmarks built on strong foundations.
                </p>
              </div>
              <div className="text-[11px] font-medium text-[#595B53]">
                Enduring Landmarks &amp; Trust
              </div>
            </div>

            {/* 02 · MISSION */}
            <div className="bg-white p-6 sm:p-7 rounded-[2px] border border-[#292B27]/10 border-t-2 border-t-[#343A24] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7E38]">
                    Our Mission
                  </span>
                  <span className="font-numeric text-xs text-[#343A24]">02</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  Excel in building construction and land surveying by applying practical engineering solutions, verified ground-truth measurements, and skilled workmanship across every phase.
                </p>
              </div>
              <div className="text-[11px] font-medium text-[#595B53]">
                Construction &amp; Precision Survey
              </div>
            </div>

            {/* 03 · CORE VALUES */}
            <div className="bg-white p-6 sm:p-7 rounded-[2px] border border-[#292B27]/10 border-t-2 border-t-[#C6A65B] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9B7E38]">
                    Core Values
                  </span>
                  <span className="font-numeric text-xs text-[#343A24]">03</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" />
                    <span>Structural quality, material discipline, and lasting client value.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" />
                    <span>Transparent, ethical coordination from survey to handover.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" />
                    <span>Strict compliance with approved drawings and site safety.</span>
                  </li>
                </ul>
              </div>
              <div className="text-[11px] font-medium text-[#595B53]">
                Quality, Ethics &amp; Compliance
              </div>
            </div>
          </div>

          {/* Executive Leadership Row: CEO & Manager */}
          <div className="pt-8 border-t border-[#292B27]/12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* CEO Card */}
            <div className="bg-[#242918] text-white rounded-[2px] border border-[#C6A65B]/30 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-24 sm:w-28 aspect-[3/4] shrink-0 rounded-[2px] overflow-hidden border border-[#C6A65B]/45 bg-[#343A24]">
                <picture className="block w-full h-full">
                  <source srcSet={ceoPortraitWebp} type="image/webp" />
                  <img
                    src={ceoPortraitImg}
                    alt="Chief Executive Officer and Managing Director at K S Associates architectural studio in Feroke"
                    width={640}
                    height={853}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>

              <div className="flex-1 space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6A65B]">
                  Chief Executive Officer
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-white leading-snug">
                  From the CEO&apos;s Desk
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  Steered from our Feroke headquarters for over a decade, delivering direct accountability across residential, commercial, and institutional RCC projects.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#DECA8D]">
                  <span>Managing Director</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="font-numeric text-white/85">10+ Years</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Feroke, Kozhikode</span>
                </div>
              </div>
            </div>

            {/* Manager Card */}
            <div className="bg-[#242918] text-white rounded-[2px] border border-[#C6A65B]/30 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-24 sm:w-28 aspect-[3/4] shrink-0 rounded-[2px] overflow-hidden border border-[#C6A65B]/45 bg-[#343A24]">
                <picture className="block w-full h-full">
                  <source srcSet={managerPortraitWebp} type="image/webp" />
                  <img
                    src={managerPortraitImg}
                    alt="Operations and Engineering Manager at K S Associates reviewing architectural floor blueprints"
                    width={640}
                    height={853}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>

              <div className="flex-1 space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6A65B]">
                  Operations &amp; Site Lead
                </div>
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-white leading-snug">
                  Engineering Manager
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  Directs daily field execution, Total Station &amp; DGPS land survey coordination, CAD working-drawing checks, and timely client handovers.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#DECA8D]">
                  <span>Site &amp; Survey Operations</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Kozhikode &amp; Malappuram</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES OVERVIEW ===================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#292B27]/10">
        <div className="corporate-container">
          <div className="max-w-3xl mb-14 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
              Core Practice Areas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24]">
              What We Do
            </h2>
            <p className="text-sm sm:text-base text-[#4A4D46] leading-relaxed">
              We offer two integrated disciplines that ensure complete engineering control from initial site survey to structural civil execution.
            </p>
          </div>

          {/* Primary Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col bg-[#F5F4EF] rounded-[2px] overflow-hidden border border-[#292B27]/10 hover:border-[#343A24] transition-colors duration-150"
              >
                {/* Service Image with 16/10 aspect ratio */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                  <picture className="block w-full h-full">
                    {service.thumbnailWebp && (
                      <source srcSet={service.thumbnailWebp} type="image/webp" />
                    )}
                    <img
                      src={service.image}
                      alt={`${service.title} service in Feroke, Calicut — ${service.highlightText}`}
                      width={1280}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </picture>
                  <div className="absolute top-3 left-3 bg-[#343A24] text-[#C6A65B] font-numeric text-xs font-bold px-2 py-0.5 rounded-[2px]">
                    {service.number}
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-heading font-semibold text-[#343A24]">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#292B27]/10 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="min-h-[44px] uppercase tracking-wider font-semibold text-[#343A24] hover:text-[#9B7E38] transition-colors duration-150 flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenContactModal(SERVICE_ID_TO_CATEGORY[service.id])}
                      className="min-h-[44px] px-2 text-[#9B7E38] hover:text-[#292B27] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FEATURED PROJECTS ===================== */}
      <section className="py-20 sm:py-28 bg-[#F5F4EF] border-b border-[#292B27]/10">
        <div className="corporate-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
                Selected Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24]">
                Our Projects
              </h2>
              <p className="text-sm sm:text-base text-[#4A4D46] leading-relaxed">
                Actual architectural proposals, commercial developments, residential villas, and verified civil subcontract works.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#343A24] text-[#C6A65B] hover:bg-[#242918] text-xs font-semibold uppercase tracking-wider rounded-[3px] transition-colors duration-150 self-start md:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect drawings and details for ${project.title}`}
                onClick={() => onOpenProjectModal(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenProjectModal(project);
                  }
                }}
                className="group cursor-pointer bg-white rounded-[2px] overflow-hidden border border-[#292B27]/12 hover:border-[#343A24] transition-colors duration-150 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#343A24]"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                    <picture className="block w-full h-full">
                      {project.thumbnailWebp && (
                        <source srcSet={project.thumbnailWebp} type="image/webp" />
                      )}
                      <img
                        src={project.image}
                        alt={`${project.title} in ${project.location} — ${project.projectType} elevation and site plans`}
                        width={1280}
                        height={778}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </picture>

                    {/* Clean unboxed status tag */}
                    <div className="absolute top-3 left-3 bg-[#343A24] text-white text-[11px] px-2.5 py-1 rounded-[2px] flex items-center gap-1.5 font-medium">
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

                    {project.isDemoImage && (
                      <div className="absolute top-3 right-3 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded-[2px] font-medium tracking-wide border border-white/20">
                        Demo Pic (Representative)
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#595B53]">
                      <span className="font-semibold text-[#9B7E38] uppercase tracking-wider">
                        {project.projectType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" />
                        {project.location}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#343A24] group-hover:text-[#9B7E38] transition-colors duration-150 leading-snug">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-[#343A24] font-medium">
                      <UserCheck className="w-3.5 h-3.5 text-[#9B7E38] shrink-0" />
                      <span>Client: {project.client.name}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#4A4D46] line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-[#F5F4EF] border-t border-[#292B27]/10 flex items-center justify-between text-xs text-[#292B27]">
                  <span className="font-medium group-hover:text-[#9B7E38] transition-colors flex items-center gap-1">
                    <span>View Drawings & Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  {project.totalArea && (
                    <span className="font-numeric text-[#595B53] text-[11px]">{project.totalArea}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== WHY K S ASSOCIATES ===================== */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#292B27]/10">
        <div className="corporate-container">
          <div className="max-w-3xl mb-14 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B7E38]">
              Engineering Discipline
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-heading font-semibold text-[#343A24]">
              Built on Planning. Driven by Precision.
            </h2>
            <p className="text-sm sm:text-base text-[#4A4D46] leading-relaxed">
              Our approach is defined by engineering integrity, systematic documentation, and transparent coordination across every phase of your project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGINEERING_PILLARS.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 bg-[#F5F4EF] rounded-[2px] border border-[#292B27]/10 space-y-2.5"
              >
                <div className="w-7 h-7 bg-[#343A24] text-[#C6A65B] flex items-center justify-center font-numeric text-xs font-bold rounded-[2px]">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-heading font-semibold text-[#343A24]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CERTIFICATES & AWARDS ===================== */}
      <CertificatesAwardsSection
        onOpenContactModal={onOpenContactModal}
        bgClass="bg-[#F5F4EF]"
      />

      {/* ===================== CALL TO ACTION ===================== */}
      <section className="py-20 sm:py-24 bg-[#343A24] text-white">
        <div className="corporate-container text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A65B]">
            Start Your Next Project
          </span>
          <h2 className="text-3xl sm:text-5xl font-heading font-semibold text-white leading-tight">
            Have a Project in Mind?
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            Let's discuss your next construction or land surveying requirement with our engineering team in Feroke, Calicut.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => onOpenContactModal()}
              className="min-h-[44px] w-full sm:w-auto px-7 py-3 bg-[#C6A65B] text-[#292B27] hover:bg-[#DECA8D] font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Contact Us
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                COMPANY_INFO.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full sm:w-auto px-7 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs uppercase tracking-wider rounded-[3px] transition-colors duration-150 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A65B]"
            >
              WhatsApp: {COMPANY_INFO.displayWhatsApp}
            </a>
          </div>

          <div className="pt-6 text-xs text-white/75 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#C6A65B] transition-colors">
              Call / WhatsApp: <strong className="text-white font-numeric">{COMPANY_INFO.displayPhone}</strong>
            </a>
            <span aria-hidden="true">·</span>
            <span>Office: Farook Hospital Complex, Feroke</span>
            <span aria-hidden="true">·</span>
            <span>
              GSTIN: <strong className="font-numeric">{COMPANY_INFO.gstin}</strong>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
