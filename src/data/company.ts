/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Official Company Data, Branding & Extracted Project Materials
 */

// Import extracted official PDF architectural renders and drawings
import bcroadRender from '@/src/assets/pdf_extracts/bcroad_3d_render.png';
import bcroadSitePlan from '@/src/assets/pdf_extracts/bcroad_siteplan.png';
import bcroadFloorPlanGf from '@/src/assets/pdf_extracts/bcroad_floorplan_gf.png';
import bcroadFloorPlanFf from '@/src/assets/pdf_extracts/bcroad_floorplan_ff.png';

import chungamRender from '@/src/assets/pdf_extracts/chungam_3d_render.png';
import chungamSitePlan from '@/src/assets/pdf_extracts/chungam_siteplan.png';
import chungamFloorPlan from '@/src/assets/pdf_extracts/chungam_floorplan.png';

import idimuzhikkalRender from '@/src/assets/pdf_extracts/idimuzhikkal_3d_render.png';
import idimuzhikkalSitePlan from '@/src/assets/pdf_extracts/idimuzhikkal_siteplan.png';
import idimuzhikkalFloorPlan from '@/src/assets/pdf_extracts/idimuzhikkal_floorplan.png';

import royalVillaRender from '@/src/assets/pdf_extracts/royalvilla_3d_render.png';
import royalVillaSitePlan from '@/src/assets/pdf_extracts/royalvilla_siteplan.png';
import royalVillaFloorPlan from '@/src/assets/pdf_extracts/royalvilla_floorplan.png';

// High-end supporting engineering & credentials visuals
import constructionRccImg from '@/src/assets/images/ks_construction_rcc_1793621557021.jpg';
import surveyingSiteImg from '@/src/assets/images/ks_surveying_site_1793621570744.jpg';
import genericCadDrawing from '@/src/assets/images/ks_cad_drawing_1793621586595.jpg';
import commercialBcroadImg from '@/src/assets/images/ks_commercial_bcroad_1793621504852.jpg';
import demoExteriorImg from '@/src/assets/images/ks_hero_exterior_2_1793621489483.jpg';
import demoModernVillaImg from '@/src/assets/images/ks_hero_render_1793621473732.jpg';

// Optimized WebP derivatives for card thumbnails and non-lightbox previews
import bcroadThumbWebp from '@/src/assets/optimized/bcroad_3d_thumb.webp';
import chungamThumbWebp from '@/src/assets/optimized/chungam_3d_thumb.webp';
import idimuzhikkalThumbWebp from '@/src/assets/optimized/idimuzhikkal_3d_thumb.webp';
import royalVillaThumbWebp from '@/src/assets/optimized/royalvilla_3d_thumb.webp';
import constructionRccWebp from '@/src/assets/optimized/ks_construction_rcc.webp';
import surveyingSiteWebp from '@/src/assets/optimized/ks_surveying_site.webp';
import commercialBcroadWebp from '@/src/assets/optimized/ks_commercial_bcroad.webp';
import demoExteriorWebp from '@/src/assets/optimized/ks_hero_exterior_2.webp';
import demoModernVillaWebp from '@/src/assets/optimized/ks_hero_render.webp';

export interface CompanyInfo {
  name: string;
  fullName: string;
  tagline: string;
  industry: string;
  description: string;
  phone: string;
  displayPhone: string;
  email: string;
  address: {
    line1: string;
    landmark: string;
    postOffice: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
    full: string;
  };
  gstin: string;
  whatsappNumber: string;
  displayWhatsApp: string;
  whatsappMessage: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    youtube?: string;
  };
  coordinates: {
    lat: number;
    lng: number;
  };
  mapUrl: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: 'K S Associates',
  fullName: 'KS ASSOCIATES ENGINEERING CONSTRUCTION AND SURVEY',
  tagline: 'Building Trust. Creating Landmarks.',
  industry: 'Civil Engineering',
  description:
    "We are a civil engineering and construction company committed to delivering high-quality construction solutions with excellence, reliability and professionalism. Our services focus on planning, designing and executing construction projects with attention to quality, safety and customer satisfaction. We aim to turn our clients' visions into reality through innovative ideas, skilled workmanship and strong foundations.",
  phone: '+919207446666',
  displayPhone: '+91 92074 46666',
  email: 'ksassociatesferoke@gmail.com',
  address: {
    line1: 'FM 5/995, 1st Floor',
    landmark: 'Farook Hospital Complex',
    postOffice: 'P.O. Feroke',
    city: 'Calicut (Kozhikode)',
    district: 'Kozhikode',
    state: 'Kerala',
    pincode: '673631',
    country: 'India',
    full: 'FM 5/995, 1st Floor, Farook Hospital Complex, P.O. Feroke, Calicut (Kozhikode) – 673631, Kerala',
  },
  gstin: '32GDMPS7866H2ZR',
  whatsappNumber: '919947333150',
  displayWhatsApp: '+91 99473 33150',
  whatsappMessage:
    'Hello K S Associates, I would like to enquire about your civil engineering and construction services.',
  socialLinks: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
  },
  coordinates: {
    lat: 11.1773509,
    lng: 75.8306698,
  },
  mapUrl: 'https://www.google.com/maps?q=11.1773509,75.8306698&z=17&hl=en',
};

export const BRAND_COLORS = {
  deepOliveGreen: '#343A24',
  mutedGoldenBeige: '#C6A65B',
  pureWhite: '#FFFFFF',
  warmIvory: '#F5F4EF',
  darkCharcoal: '#292B27',
};

export interface ServiceItem {
  id: 'construction' | 'survey' | '3d-design';
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  scopePoints: string[];
  image: string;
  thumbnailWebp?: string;
  highlightText: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction',
    number: '01',
    title: 'Construction',
    shortDescription:
      'From structural execution to building construction, K S Associates focuses on planned execution, engineering standards and quality-oriented construction work.',
    fullDescription:
      'Our construction capabilities emphasize disciplined engineering execution, rigorous site supervision, and structural adherence to approved working drawings. We undertake comprehensive building construction and subcontract structural works spanning reinforced cement concrete (RCC) foundations, robust column placement, beam layout, and solid slab casting.',
    scopePoints: [
      'Subcontract Structural Civil Works',
      'RCC Foundations, Footings & Grade Beams',
      'Engineered Columns, Beams & Floor Slabs',
      'Strict Adherence to Structural Drawings & Schedules',
      'Quality Materials Management & Concrete Quality Control',
      'On-site Engineering Coordination & Supervision',
    ],
    image: constructionRccImg,
    thumbnailWebp: constructionRccWebp,
    highlightText: 'Engineered Structural Execution & RCC Works',
  },
  {
    id: 'survey',
    number: '02',
    title: 'Survey',
    shortDescription:
      'Digital land surveying, route & road surveys, setting-out, earthwork quantity calculations, and satellite mapping for informed planning.',
    fullDescription:
      'Every dependable architectural, civil, and infrastructure project begins with uncompromising ground truth. Our surveying division provides Digital Land Surveys (topographical and contour mapping), Road & Route Surveys (DPR preparation, feasibility studies, canal/pipeline alignments, and quantity estimation), Satellite & Aerial Surveys (GPS control points and MoEF clearance documentation), Setting-Out Surveys, As-Built Building Documentation, Earth Cutting & Filling Quantity Calculations, and Land Development layout design.',
    scopePoints: [
      'Digital Land Survey (Topographical, Contour & Boundary)',
      'Road & Route Survey (DPR, Feasibility, Canal & Pipeline)',
      'Setting-Out Survey (Pile, Column, Plot & Vertical Checking)',
      'Satellite & Aerial Survey (GPS Control & MoEF Documentation)',
      'Earth Cutting, Filling & Quantity Calculation',
      'As-Built Building Documentation & Bathymetric Surveys',
      'Land Development Layout Design, Estimation & PMC',
      'Survey Training (Total Station & DGPS Instruments)',
    ],
    image: surveyingSiteImg,
    thumbnailWebp: surveyingSiteWebp,
    highlightText: 'Digital Land Survey, Setting-Out & Route Mapping',
  },
  {
    id: '3d-design',
    number: '03',
    title: '3D Design',
    shortDescription:
      'Visualize your building before construction begins through detailed architectural 3D designs and realistic exterior visualizations.',
    fullDescription:
      'Bridging technical drawings and spatial reality, our architectural 3D design service transforms 2D floor plans and site blueprints into photorealistic exterior perspectives, volumetric studies, and elevation models. This empowers clients and engineers to validate aesthetics, materials, and proportions before ground is broken.',
    scopePoints: [
      'Photorealistic Architectural Exterior 3D Renders',
      'Commercial & Residential Building Facade Visualization',
      'Daylight, Twilight & Ambient Lighting Studies',
      'Material & Texture Integration (Teak, Glass, Stone, Terracotta, Stucco)',
      'Elevation Analysis & Volumetric Articulation',
      'Conversion of 2D CAD Plans into 3D Architectural Perspectives',
    ],
    image: commercialBcroadImg,
    thumbnailWebp: commercialBcroadWebp,
    highlightText: 'Photorealistic Exterior Visualization & Volumetric Studies',
  },
];

export interface DrawingItem {
  label: string;
  type: 'render' | 'floorplan' | 'siteplan';
  image: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  projectType:
    | 'Commercial Building'
    | 'Apartment Building'
    | 'Residential Building'
    | 'Villa Project'
    | 'Structural Works'
    | 'Road Survey & Works'
    | 'Architectural Visualization';
  category: 'construction' | 'survey' | '3d-design';
  status: 'Ongoing' | 'Upcoming' | 'Completed' | 'Proposed';
  location: string;
  verified: boolean;
  isDemoImage?: boolean;
  image: string;
  thumbnailWebp?: string;
  cadDrawing?: string;
  drawings?: DrawingItem[];
  areaDetails?: {
    label: string;
    area: string;
  }[];
  totalArea?: string;
  availableMaterials: string[];
  description: string;
  hasBlueprintPlaceholder?: boolean;
  subcontractDetails?: {
    certifyingAuthority: string;
    certificationDate: string;
    mainContractorNotes: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bc-road-building',
    title: 'Illikkal Buildings at Beypore',
    projectType: 'Commercial Building',
    category: '3d-design',
    status: 'Ongoing',
    location: 'BC Road Junction, Beypore – Feroke, Kerala',
    verified: true,
    image: bcroadRender,
    thumbnailWebp: bcroadThumbWebp,
    cadDrawing: bcroadFloorPlanGf,
    drawings: [
      {
        label: '3D Exterior Visualization',
        type: 'render',
        image: bcroadRender,
        caption: 'Illikkal Building commercial storefront with glass facade and illuminated interior',
      },
      {
        label: 'Ground Floor Plan (76.91 sqm)',
        type: 'floorplan',
        image: bcroadFloorPlanGf,
        caption: 'Shop 1 (3.00x6.00m), Shop 2 (3.00x4.40m), Shop 3 (3.00x6.00m), Twin Toilets',
      },
      {
        label: 'First Floor Plan (100.68 sqm)',
        type: 'floorplan',
        image: bcroadFloorPlanFf,
        caption: 'First Floor commercial layout, front passage and toilet',
      },
      {
        label: 'Site Plan & Road Network',
        type: 'siteplan',
        image: bcroadSitePlan,
        caption: 'Access from Military Road, to Beypore Beach, Cheruvannur Road & 4 car parks',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor', area: '76.91 sqm' },
      { label: 'First Floor', area: '100.68 sqm' },
      { label: 'Second Floor', area: '17.36 sqm' },
    ],
    totalArea: '194.95 sqm',
    availableMaterials: [
      'Site Plan (Military Rd / Beypore Beach Rd)',
      'Ground Floor Plan (76.91 sqm)',
      'First Floor Plan (100.68 sqm)',
      'Second Floor Plan (17.36 sqm)',
      'Official 3D Architectural Exterior Visualization',
    ],
    description:
      'Ongoing multi-level contemporary commercial development (Illikkal Buildings) near Beypore and BC Road Junction, Feroke. Features expansive street-level boutique display glass, terracotta jaali accents, upper balcony with glass railings, and paved vehicle parking.',
  },
  {
    id: 'chungam-flat-feroke',
    title: 'Apartment Building at Chungam',
    projectType: 'Apartment Building',
    category: '3d-design',
    status: 'Proposed',
    location: 'Chungam, Feroke, Kerala',
    verified: true,
    image: chungamRender,
    thumbnailWebp: chungamThumbWebp,
    cadDrawing: chungamFloorPlan,
    drawings: [
      {
        label: '3D Exterior Render',
        type: 'render',
        image: chungamRender,
        caption: 'Night lighting architectural visualization with balanced balconies and entrance stairway',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: chungamFloorPlan,
        caption: 'Dual living units per floor with living, dining, kitchen, and attached bedrooms',
      },
      {
        label: 'Site Plan & Boundaries',
        type: 'siteplan',
        image: chungamSitePlan,
        caption: 'Municipality Road & Private Road boundaries, 490.16 m2 total plot calculation',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Area', area: '1,555.25 sqft (144.54 m²)' },
      { label: 'First Floor Area', area: '1,781.10 sqft (165.53 m²)' },
      { label: 'Second Floor Area', area: '1,781.10 sqft (165.53 m²)' },
      { label: 'Terrace Floor Area', area: '156.66 sqft (14.56 m²)' },
    ],
    totalArea: '5,274.12 sqft (490.16 m²)',
    availableMaterials: [
      'Site Plan with Municipality & Private Roads',
      'Ground Floor Working Plan',
      'First & Second Floor Working Plans',
      'Terrace Floor Working Plan',
      '3D Night Architectural Visualization',
    ],
    description:
      'A multi-family residential building proposal at Chungam, Feroke. The verified plans provide a generous 5,274.12 sqft layout featuring symmetrical 2-unit-per-floor apartments, private balconies, central open staircase, and perimeter boundary lighting.',
  },
  {
    id: 'idimuzhikkal-residence',
    title: 'Residential Building at Idimuzhikkal',
    projectType: 'Residential Building',
    category: '3d-design',
    status: 'Proposed',
    location: 'Idimuzhikkal, Kerala',
    verified: true,
    image: idimuzhikkalRender,
    thumbnailWebp: idimuzhikkalThumbWebp,
    cadDrawing: idimuzhikkalFloorPlan,
    drawings: [
      {
        label: '3D Exterior Visualization',
        type: 'render',
        image: idimuzhikkalRender,
        caption: 'Modern Kerala fusion home with terracotta tiled pitch roof and double-height arched window',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: idimuzhikkalFloorPlan,
        caption: 'Sitout, living, courtyard, dining, kitchen, attached bedrooms & upper open terrace',
      },
      {
        label: 'Site Plan & Setback Lines',
        type: 'siteplan',
        image: idimuzhikkalSitePlan,
        caption: 'Road and drain boundary offsets with angular plot layout',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Area', area: '1,084.00 sqft' },
      { label: 'First Floor Area', area: '946.23 sqft' },
    ],
    totalArea: '2,030.23 sqft',
    availableMaterials: [
      'Site Plan with Boundary & Drainage Lines',
      'Ground Floor Plan (1,084.00 sqft)',
      'First Floor Plan (946.23 sqft)',
      '3D Architectural Visualization (Twilight Render)',
    ],
    description:
      'A contemporary residential building proposal in Idimuzhikkal. The design unites traditional Kerala roof pitch forms with modern architectural detailing: warm terracotta roof tiles, an iconic double-height arched window illuminating the interior staircase and living hall, rustic brick cladding accents, and an open terrace.',
  },
  {
    id: 'royal-villa-feroke',
    title: 'Royal Villa at Feroke',
    projectType: 'Villa Project',
    category: '3d-design',
    status: 'Ongoing',
    location: 'Feroke, Calicut, Kerala',
    verified: true,
    image: royalVillaRender,
    thumbnailWebp: royalVillaThumbWebp,
    cadDrawing: royalVillaFloorPlan,
    drawings: [
      {
        label: '3D Exterior Visualization',
        type: 'render',
        image: royalVillaRender,
        caption: 'Grand contemporary facade with vertical hanging gardens, timber eaves, and Royal Villa gate',
      },
      {
        label: 'Ground & 1st Floor Plan',
        type: 'floorplan',
        image: royalVillaFloorPlan,
        caption: 'Foyer, living, dining, open kitchen, sitout, and master bedrooms',
      },
      {
        label: 'Site Plan & Master Layout',
        type: 'siteplan',
        image: royalVillaSitePlan,
        caption: 'Municipality road (3.0M and 2.8M wide) frontage and access',
      },
    ],
    areaDetails: [
      { label: 'Ground Floor Plan', area: '945.69 sqft' },
      { label: 'First Floor Plan', area: '988.73 sqft' },
      { label: 'Alternative Upper Level', area: '784.29 sqft' },
    ],
    totalArea: '1,934.42 sqft (Option 1)',
    availableMaterials: [
      'Site Plan with 3M Wide Municipal Access',
      'Ground Floor Plan (945.69 sqft)',
      'First Floor Plan (988.73 sqft / 784.29 sqft)',
      '3D Architectural Exterior Visualization',
    ],
    description:
      'Ongoing contemporary villa project at Feroke, Calicut. The architectural render showcases the Royal Villa entrance pillar, cantilevered timber soffits, vertical planters along the upper balcony, and a double-height glass stair volume.',
  },
  {
    id: 'ponnani-residential-archival',
    title: 'Residential Project at Ponnani',
    projectType: 'Residential Building',
    category: '3d-design',
    status: 'Ongoing',
    location: 'Ponnani, Malappuram District, Kerala',
    verified: true,
    isDemoImage: true,
    image: demoModernVillaImg,
    thumbnailWebp: demoModernVillaWebp,
    cadDrawing: genericCadDrawing,
    drawings: [
      {
        label: 'Demo Image (Representative Visual)',
        type: 'render',
        image: demoModernVillaImg,
        caption: 'Demo Pic: Representative architectural exterior image for the ongoing Ponnani residential project',
      },
      {
        label: 'Representative CAD Drafting Preview',
        type: 'floorplan',
        image: genericCadDrawing,
        caption: 'Demo Pic: Sample architectural floor layout study (actual project plans available via our office)',
      },
    ],
    availableMaterials: [
      'Ground Floor & First Floor Layouts',
      'Room Layouts & Structural Dimensions',
      'Representative Demo Visual Shown',
    ],
    description:
      'Ongoing residential building project at Ponnani, Malappuram District. Note: The preview visual shown is a demo image for representation; detailed project drawings are available through our office.',
  },
  {
    id: 'kottakkal-residential',
    title: 'Residential Project at Kottakkal',
    projectType: 'Residential Building',
    category: 'construction',
    status: 'Ongoing',
    location: 'Kottakkal, Malappuram District, Kerala',
    verified: true,
    isDemoImage: true,
    image: demoExteriorImg,
    thumbnailWebp: demoExteriorWebp,
    drawings: [
      {
        label: 'Demo Image (Representative Visual)',
        type: 'render',
        image: demoExteriorImg,
        caption: 'Demo Pic: Representative architectural exterior image shown while site photography is in progress',
      },
    ],
    availableMaterials: [
      'Residential Site Layout & Survey Coordination',
      'Structural & Execution Supervision',
      'Site Progress Documentation (Demo Image Shown)',
    ],
    description:
      'Ongoing residential construction project at Kottakkal, Malappuram District. Note: The preview image shown is a demo image for visual representation while on-site photography is in progress.',
  },
  {
    id: 'hyderabad-road-survey',
    title: 'Hyderabad 350 km Road Survey and Works',
    projectType: 'Road Survey & Works',
    category: 'survey',
    status: 'Upcoming',
    location: 'Hyderabad, Telangana',
    verified: true,
    isDemoImage: true,
    image: surveyingSiteImg,
    thumbnailWebp: surveyingSiteWebp,
    totalArea: '350 km Corridor',
    drawings: [
      {
        label: 'Demo Image (Representative Visual)',
        type: 'render',
        image: surveyingSiteImg,
        caption: 'Demo Pic: Representative field surveying image for the upcoming 350 km Hyderabad road survey & works',
      },
    ],
    availableMaterials: [
      '350 km Road Route & Topographical Survey Scope',
      'Alignment & Corridor Feasibility Documentation',
      'Road Quantity Estimation & Setting-Out Works',
    ],
    description:
      'Upcoming large-scale 350 km road survey and civil corridor works in Hyderabad. Note: The visual shown is a demo image representing field surveying operations prior to mobilization.',
  },
  {
    id: 'govt-iti-tuneri',
    title: 'EPC Contractor – Selmec (Govt. ITI Building, Tuneri)',
    projectType: 'Structural Works',
    category: 'construction',
    status: 'Completed',
    location: 'Tuneri, Kozhikode, Kerala',
    verified: true,
    isDemoImage: true,
    image: constructionRccImg,
    thumbnailWebp: constructionRccWebp,
    drawings: [
      {
        label: 'Demo Image (Representative Visual)',
        type: 'render',
        image: constructionRccImg,
        caption: 'Demo Pic: Representative RCC structural work visual for completed EPC Contractor Selmec subcontract works',
      },
    ],
    availableMaterials: [
      'EPC Contractor: Selmec Engineering Construction',
      'RCC Foundations & Substructure Works',
      'Structural Columns & Load-Bearing Frame',
      'Floor & Roof Beams & Suspended RCC Slabs',
    ],
    subcontractDetails: {
      certifyingAuthority: 'Selmec Engineering Construction (EPC Contractor)',
      certificationDate: '30 April 2026',
      mainContractorNotes:
        'Completed subcontract structural works under EPC Contractor Selmec Engineering Construction in accordance with approved engineering drawings, technical specifications, and scheduled coordination.',
    },
    description:
      'Completed structural civil works executed under EPC Contractor Selmec Engineering Construction for the Govt. ITI Building for SC Development at Tuneri, Kerala (RCC foundations, columns, beams, and slabs certified 30 April 2026). Note: Image shown is a representative demo picture.',
  },
];

export const CREDENTIALS_DATA = {
  title: 'Documented Construction Experience',
  subtitle: 'Verified Subcontract Engineering Credentials',
  certificate: {
    issuer: 'Selmec Engineering Construction',
    issuerCredentials: 'ISO 9001:2015 Certified Engineering Firm',
    issueDate: '30 April 2026',
    project: 'Construction of Govt. ITI Building for SC Development at Tuneri, Kerala',
    recipient: 'K S Associates',
    role: 'Subcontractor for Structural Works',
    scopeSummary: [
      'Reinforced Cement Concrete (RCC) Foundations & Substructure',
      'Structural Columns & Vertical Load-Bearing Elements',
      'Engineered Floor & Roof Beams',
      'Suspended Structural RCC Slabs',
    ],
    verificationStatement:
      'The certificate attests that K S Associates performed the specified structural execution in accordance with approved engineering drawings, civil specifications, and scheduled coordination.',
    noteOnISO:
      'ISO 9001:2015 certification belongs to the issuing authority, Selmec Engineering Construction, not K S Associates.',
  },
};
