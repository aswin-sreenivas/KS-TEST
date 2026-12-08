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
      <section aria-label="Company Overview" className="relative min-h-[90vh] sm:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#242918]">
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

        <div className="absolute inset-0 bg-gradient-to-t from-[#242918] via-[#242918]/50 to-black/55 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 corporate-container py-28 sm:py-36 flex flex-col justify-center min-h-[90vh] sm:min-h-[92vh]">
          <div className="max-w-4xl space-y-3 sm:space-y-4">
            <h1 className="font-fancy-entry font-bold text-3xl sm:text-5xl lg:text-[64px] text-white leading-[1.05] sm:leading-[1.02] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              KS ASSOCIATES
              <span className="block mt-0.5 font-heading font-medium text-xs sm:text-base lg:text-lg text-[#DECA8D] tracking-normal leading-tight">
                CIVIL ENGINEERING AND SURVEY WORKS
              </span>
            </h1>

            <p className="text-sm sm:text-base text-white/90 font-normal max-w-xl leading-snug sm:leading-relaxed">
              10+ years of industry experience in civil construction &amp; land surveying.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button type="button" onClick={() => onNavigate('projects')} className="ks-btn ks-btn--gold w-full sm:w-auto">
                <span>Explore Our Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button type="button" onClick={() => onOpenContactModal()} className="ks-btn ks-btn--hero-outline w-full sm:w-auto">
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A65B]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== VISION, MISSION & CORE VALUES ===================== */}
      <section id="intro-section" aria-labelledby="vision-mission-home-heading" className="ks-section ks-section--ivory">
        <div className="corporate-container space-y-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="ks-kicker">Engineering Purpose · Feroke, Calicut</span>
              <h2 id="vision-mission-home-heading" className="ks-heading-lg">
                Vision, Mission &amp; Core Values
              </h2>
            </div>

            <button type="button" onClick={() => onNavigate('about')} className="ks-link-action group self-start md:self-auto">
              <span>About Leadership &amp; Practice</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
          </header>

          {/* Horizontal 3-Column Layout: Vision, Mission & Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="ks-card ks-card--accent-gold p-6 sm:p-7 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <h3 className="ks-kicker">Our Vision</h3>
                  <span className="font-numeric text-xs text-[#343A24]">01</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  To be among Kerala&apos;s most trusted civil engineering and land surveying practices—recognized for structural reliability, clear planning, and enduring landmarks built on strong foundations.
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#595B53]">Enduring Landmarks &amp; Trust</p>
            </article>

            <article className="ks-card ks-card--accent-olive p-6 sm:p-7 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <h3 className="ks-kicker">Our Mission</h3>
                  <span className="font-numeric text-xs text-[#343A24]">02</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  Excel in building construction and land surveying by applying practical engineering solutions, verified ground-truth measurements, and skilled workmanship across every phase.
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#595B53]">Construction &amp; Precision Survey</p>
            </article>

            <article className="ks-card ks-card--accent-gold p-6 sm:p-7 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#292B27]/10">
                  <h3 className="ks-kicker">Core Values</h3>
                  <span className="font-numeric text-xs text-[#343A24]">03</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A4D46] leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Structural quality, material discipline, and lasting client value.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Transparent, ethical coordination from survey to handover.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9B7E38] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Strict compliance with approved drawings and site safety.</span>
                  </li>
                </ul>
              </div>
              <p className="text-[11px] font-medium text-[#595B53]">Quality, Ethics &amp; Compliance</p>
            </article>
          </div>

          {/* Executive Leadership Row: CEO & Manager */}
          <div className="pt-8 border-t border-[#292B27]/12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="ks-leader-card">
              <figure className="ks-leader-portrait">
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
              </figure>

              <div className="flex-1 space-y-2">
                <span className="ks-kicker ks-kicker--light text-[11px]">Chief Executive Officer</span>
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-white leading-snug">
                  From the CEO&apos;s Desk
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  Steered from our Feroke headquarters for over a decade, delivering direct accountability across residential, commercial, and institutional RCC projects.
                </p>
                <p className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#DECA8D]">
                  <span>Managing Director</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="font-numeric text-white/85">10+ Years</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Feroke, Kozhikode</span>
                </p>
              </div>
            </article>

            <article className="ks-leader-card">
              <figure className="ks-leader-portrait">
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
              </figure>

              <div className="flex-1 space-y-2">
                <span className="ks-kicker ks-kicker--light text-[11px]">Operations &amp; Site Lead</span>
                <h3 className="text-lg sm:text-xl font-heading font-semibold text-white leading-snug">
                  Engineering Manager
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  Directs daily field execution, Total Station &amp; DGPS land survey coordination, CAD working-drawing checks, and timely client handovers.
                </p>
                <p className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#DECA8D]">
                  <span>Site &amp; Survey Operations</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>Kozhikode &amp; Malappuram</span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES OVERVIEW ===================== */}
      <section aria-labelledby="services-overview-heading" className="ks-section ks-section--white">
        <div className="corporate-container">
          <header className="max-w-3xl mb-14 space-y-2">
            <span className="ks-kicker">Core Practice Areas</span>
            <h2 id="services-overview-heading" className="ks-heading-lg">What We Do</h2>
            <p className="ks-lead">
              We offer two integrated disciplines that ensure complete engineering control from initial site survey to structural civil execution.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <article key={service.id} className="ks-card ks-card--ivory group">
                <figure className="relative aspect-[16/10] overflow-hidden bg-black/5">
                  <picture className="block w-full h-full">
                    {service.thumbnailWebp && <source srcSet={service.thumbnailWebp} type="image/webp" />}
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
                  <figcaption className="absolute top-3 left-3 bg-[#343A24] text-[#C6A65B] font-numeric text-xs font-bold px-2 py-0.5 rounded-[2px]">
                    {service.number}
                  </figcaption>
                </figure>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-heading font-semibold text-[#343A24]">{service.title}</h3>
                    <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">{service.shortDescription}</p>
                  </div>

                  <div className="pt-3 border-t border-[#292B27]/10 flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="ks-link-action"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenContactModal(SERVICE_ID_TO_CATEGORY[service.id])}
                      className="min-h-[44px] px-2 text-[#9B7E38] hover:text-[#292B27] font-semibold transition-colors"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FEATURED PROJECTS ===================== */}
      <section aria-labelledby="featured-projects-heading" className="ks-section ks-section--ivory">
        <div className="corporate-container">
          <header className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="ks-kicker">Selected Portfolio</span>
              <h2 id="featured-projects-heading" className="ks-heading-lg">Our Projects</h2>
              <p className="ks-lead">
                Actual architectural proposals, commercial developments, residential villas, and verified civil subcontract works.
              </p>
            </div>

            <button type="button" onClick={() => onNavigate('projects')} className="ks-btn ks-btn--olive self-start md:self-auto">
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article key={project.id} className="ks-card ks-interactive-card group">
                <div>
                  <figure className="relative aspect-[16/10] overflow-hidden bg-black/5">
                    <picture className="block w-full h-full">
                      {project.thumbnailWebp && <source srcSet={project.thumbnailWebp} type="image/webp" />}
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
                    <figcaption className="absolute top-3 left-3 bg-[#343A24] text-white text-[11px] px-2.5 py-1 rounded-[2px] flex items-center gap-1.5 font-medium">
                      <span
                        aria-hidden="true"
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
                    </figcaption>
                  </figure>

                  <div className="p-6 space-y-2.5">
                    <p className="flex flex-wrap items-center gap-2 text-xs text-[#595B53]">
                      <span className="font-semibold text-[#9B7E38] uppercase tracking-wider">{project.projectType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#C6A65B] shrink-0" aria-hidden="true" />
                        <span>{project.location}</span>
                      </span>
                    </p>

                    <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#343A24] group-hover:text-[#9B7E38] transition-colors duration-150 leading-snug">
                      {project.title}
                    </h3>

                    <p className="flex items-center gap-1.5 text-xs text-[#343A24] font-medium">
                      <UserCheck className="w-3.5 h-3.5 text-[#9B7E38] shrink-0" aria-hidden="true" />
                      <span>Client: {project.client.name}</span>
                    </p>

                    <p className="text-xs sm:text-sm text-[#4A4D46] line-clamp-2 leading-relaxed">{project.description}</p>
                  </div>
                </div>

                <div className="px-6 py-3.5 bg-[#F5F4EF] border-t border-[#292B27]/10 flex items-center justify-between text-xs text-[#292B27]">
                  <button
                    type="button"
                    onClick={() => onOpenProjectModal(project)}
                    className="ks-link-action ks-stretched-trigger"
                    aria-label={`View drawings and details for ${project.title}`}
                  >
                    <span>View Drawings &amp; Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {project.totalArea && (
                    <span className="font-numeric text-[#595B53] text-[11px]">{project.totalArea}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== WHY K S ASSOCIATES ===================== */}
      <section aria-labelledby="engineering-discipline-heading" className="ks-section ks-section--white">
        <div className="corporate-container">
          <header className="max-w-3xl mb-14 space-y-2">
            <span className="ks-kicker">Engineering Discipline</span>
            <h2 id="engineering-discipline-heading" className="ks-heading-lg">
              Built on Planning. Driven by Precision.
            </h2>
            <p className="ks-lead">
              Our approach is defined by engineering integrity, systematic documentation, and transparent coordination across every phase of your project.
            </p>
          </header>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGINEERING_PILLARS.map((item, idx) => (
              <li key={item.title}>
                <article className="ks-pillar-card h-full space-y-2.5">
                  <span className="ks-index-badge">0{idx + 1}</span>
                  <h3 className="text-lg font-heading font-semibold text-[#343A24]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#4A4D46] leading-relaxed">{item.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===================== CERTIFICATES, AWARDS & TESTIMONIALS ===================== */}
      <CertificatesAwardsSection
        onOpenContactModal={onOpenContactModal}
        bgClass="bg-[#F5F4EF]"
      />

      {/* ===================== CALL TO ACTION ===================== */}
      <section aria-labelledby="home-cta-heading" className="ks-section ks-section--olive">
        <div className="corporate-container text-center space-y-6">
          <span className="ks-kicker ks-kicker--light">Start Your Next Project</span>
          <h2 id="home-cta-heading" className="text-3xl sm:text-5xl font-heading font-semibold text-white leading-tight">
            Have a Project in Mind?
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s discuss your next construction or land surveying requirement with our engineering team in Feroke, Calicut.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
            <button type="button" onClick={() => onOpenContactModal()} className="ks-btn ks-btn--gold w-full sm:w-auto px-7">
              Contact Us
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                COMPANY_INFO.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ks-btn ks-btn--ghost-light w-full sm:w-auto px-7"
            >
              WhatsApp: {COMPANY_INFO.displayWhatsApp}
            </a>
          </div>

          <address className="not-italic pt-6 text-xs text-white/75 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#C6A65B] transition-colors">
              Call / WhatsApp: <strong className="text-white font-numeric">{COMPANY_INFO.displayPhone}</strong>
            </a>
            <span aria-hidden="true">·</span>
            <span>Office: Farook Hospital Complex, Feroke</span>
            <span aria-hidden="true">·</span>
            <span>
              GSTIN: <strong className="font-numeric">{COMPANY_INFO.gstin}</strong>
            </span>
          </address>
        </div>
      </section>
    </div>
  );
};
