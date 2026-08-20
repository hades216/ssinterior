import { ServiceItem, ProjectItem, IslamabadBranch } from '../types';

import imgInteriorDesign from '../assets/images/interior_design_1787243403575.jpg';
import imgWindowBlinds from '../assets/images/window_blinds_1787243423205.jpg';
import imgFalseCeilings from '../assets/images/false_ceilings_1787243439105.jpg';
import imgWallPaneling from '../assets/images/wall_paneling_1787243454400.jpg';
import imgWoodenFlooring from '../assets/images/wooden_flooring_1787243472002.jpg';
import imgGlassPartitions from '../assets/images/glass_partitions_1787243489521.jpg';
import imgPaintWork from '../assets/images/paint_work_1787243505163.jpg';
import imgWaterproofing from '../assets/images/waterproofing_1787243518923.jpg';

export const BUSINESS_INFO = {
  name: "SS Interior / SHARIF SON’S INTERIOR Pvt (Ltd)",
  shortName: "SS Interior",
  legalName: "SHARIF SON’S INTERIOR Pvt (Ltd)",
  taglines: {
    primary: "DESIGNING SPACES, DEFINING LIFESTYLES",
    secondary: "We Design. We Execute. You Enjoy.",
  },
  contact: {
    phone: "+92 371 5056904",
    phoneClean: "+923715056904",
    whatsappClean: "923715056904",
    email: "sharifsonsinterior@gmail.com",
    hours: "Monday – Saturday: 10:00 AM – 8:30 PM (Sunday by Appointment)",
  },
  locations: [
    {
      id: "blue-area",
      name: "Blue Area Flagship Studio",
      address: "FAZAL E HAQ ROAD, BLUE AREA, ISLAMABAD",
      landmark: "Near Beverly Centre & Stock Exchange Tower, Islamabad",
      phone: "+92 371 5056904",
      email: "sharifsonsinterior@gmail.com",
      hours: "10:00 AM – 8:30 PM",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      isFlagship: true,
      mapCoords: {
        lat: 33.7126,
        lng: 73.0658,
      }
    },
    {
      id: "pakistan-town",
      name: "Pakistan Town Design Centre",
      address: "ISLAM GHAR PLAZA, PAKISTAN TOWN, ISLAMABAD",
      landmark: "Islam Ghar Plaza, Main Boulevard, Pakistan Town Phase 1, Islamabad",
      phone: "+92 371 5056904",
      email: "sharifsonsinterior@gmail.com",
      hours: "10:00 AM – 8:00 PM",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
      isFlagship: false,
      mapCoords: {
        lat: 33.6012,
        lng: 73.1365,
      }
    }
  ] as IslamabadBranch[],
};

// Hero Slides for the Ken Burns multi-background cinematic shuffle
export const HERO_SLIDES = [
  {
    id: "hero-1",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    subtitle: "SS INTERIOR | SHARIF SON’S INTERIOR Pvt (Ltd)",
    title: "DESIGNING SPACES, DEFINING LIFESTYLES",
    tagline: "We Design. We Execute. You Enjoy.",
    highlight: "Turnkey Luxury Residences & Executive Fit-Outs",
    location: "Blue Area & Pakistan Town, Islamabad",
  },
  {
    id: "hero-2",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85",
    subtitle: "ARCHITECTURAL FIT-OUT EXCELLENCE",
    title: "BESPOKE FALSE CEILINGS & WALL PANELING",
    tagline: "We Design. We Execute. You Enjoy.",
    highlight: "Precision Acoustic Slats, Fluted Profiles & Ambient Cove Lighting",
    location: "Islamabad & Rawalpindi",
  },
  {
    id: "hero-3",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85",
    subtitle: "LUXURY SURFACE ENGINEERING",
    title: "WOODEN & VINYL FLOORING PERFECTION",
    tagline: "We Design. We Execute. You Enjoy.",
    highlight: "Imported Parquet, SPC Waterproof Planks & Premium Underlay",
    location: "Islamabad Flagship Showrooms",
  },
  {
    id: "hero-4",
    image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=2000&q=85",
    subtitle: "ARCHITECTURAL PARTITIONS & BLINDS",
    title: "GLASS PARTITIONS & SMART WINDOW BLINDS",
    tagline: "We Design. We Execute. You Enjoy.",
    highlight: "Acoustic Separation, Motorized Roller Systems & Custom Glazing",
    location: "Corporate & Luxury Residential Spaces",
  },
  {
    id: "hero-5",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=85",
    subtitle: "TOTAL ENVIRONMENT PROTECTION",
    title: "ARTISANAL PAINT & WATERPROOFING SOLUTIONS",
    tagline: "We Design. We Execute. You Enjoy.",
    highlight: "Venetian Stucco, Texture Finishes & Advanced Membrane Waterproofing",
    location: "Islamabad & Environs",
  }
];

// The EXACT 8 services required by the user
export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "interior-design",
    name: "Interior Design",
    shortDesc: "End-to-end turnkey interior architecture, spatial planning, bespoke 3D visualization, and white-glove material execution.",
    fullDesc: "Our flagship interior design service transforms residential mansions, luxury penthouses, corporate headquarters, and commercial boutiques into refined living art. From initial architectural schematics and lighting engineering to custom millwork fabrication and turnkey styling, our master designers balance timeless elegance with pragmatic Pakistani lifestyle ergonomics.",
    category: "core",
    image: imgInteriorDesign,
    galleryImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Comprehensive 3D Photorealistic Renderings & VR Walkthroughs",
      "Bespoke Spatial Layouts & Ergonomic Furniture Floor Plans",
      "Lighting Design (Layered Ambient, Task & Accent Schemes)",
      "Curated Material Palette & Custom Hardware Selection",
      "End-to-End Turnkey Project Supervision & Quality Audits"
    ],
    materialsUsed: [
      "Natural Italian Travertine & Statuario Marble",
      "FSC-Certified Solid Walnut, White Oak & Teak",
      "Brushed Brass & Champagne Bronze Hardware",
      "High-Density Acoustic Underlays & Eco-Friendly Substrates"
    ],
    executionTime: "3 to 8 weeks (depending on scale)",
    idealFor: ["Luxury Villas (F-6, F-7, F-8, E-7, DHA, Bahria)", "Executive Blue Area Corporate Offices", "High-End Penthouses", "Boutique Retail Outlets"],
    islamabadAvailability: "Available at both Blue Area & Pakistan Town Showrooms",
    pricingGuide: "Custom scope tailored to residential & commercial square footage"
  },
  {
    id: "window-blinds",
    name: "Window Blinds",
    shortDesc: "Automated motorized roller blinds, luxury zebra shades, Venetian wood blinds, and daylight management systems.",
    fullDesc: "Control natural light and privacy with architectural sophistication. Sharif Son’s Interior supplies and fits custom-tailored window dressings ranging from smart motorized blackout roller blinds to organic basswood Venetian louvers and dual-layer sheer zebra blinds engineered for Islamabad's high-sunlight climate.",
    category: "finishing",
    image: imgWindowBlinds,
    galleryImages: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Smart Motorized Roller Systems (Smartphone & Remote Controlled)",
      "Zebra Dual-Action Light Filtering Shades",
      "Natural Basswood & Timber Venetian Blinds",
      "Vertical Commercial Blinds for High-Rise Glazing",
      "100% Thermal Blackout & UV Protection Fabrics"
    ],
    materialsUsed: [
      "High-Tensile German Polyester & Fiberglass Weaves",
      "Natural Kiln-Dried Basswood Slats",
      "Anodized Aluminum Cassettes & Heavy-Duty Mechanisms",
      "Ultra-Quiet Somfy & Tuya Compatible Motors"
    ],
    executionTime: "3 to 6 working days",
    idealFor: ["Master Bedrooms & Home Theaters", "Conference Rooms & Executive Cabins", "Floor-to-Ceiling Villa Glazing", "Commercial Facades"],
    islamabadAvailability: "Custom Fabric Swatches on Display at Blue Area & Pakistan Town",
    pricingGuide: "Priced per square foot / motorized track configuration"
  },
  {
    id: "false-ceilings",
    name: "False Ceilings",
    shortDesc: "Contemporary gypsum designer ceilings, acoustic drop profiles, ambient cove lighting, and suspended wooden lattices.",
    fullDesc: "Elevate your vertical perspective with immaculate ceiling craftsmanship. We engineer lightweight, anti-sagging gypsum ceiling structures featuring architectural recessed channels, floating geometric islands, concealed magnetic track lighting, and integrated HVAC ventilation grills.",
    category: "architectural",
    image: imgFalseCeilings,
    galleryImages: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Seamless Gypsum Board Modular Profiles & Cove Troughs",
      "Integrated Magnetic Track & Warm LED Strip Lighting Channels",
      "Wooden Beam & CNC Geometric Lattice Accents",
      "Acoustic Mineral Fiber Ceiling Tiles for Offices",
      "Moisture-Resistant Suspended Ceilings for Kitchens & Baths"
    ],
    materialsUsed: [
      "Saint-Gobain / Knauf High-Density Gypsum Boards",
      "Heavy-Duty Galvanized Steel Framing (GI Studs & Channels)",
      "Fire-Rated Calcium Silicate Core Panels",
      "Zero-VOC Joint Compounds & Fiberglass Tape"
    ],
    executionTime: "5 to 12 working days",
    idealFor: ["Living & Drawing Rooms", "Double-Height Villa Lobbies", "Corporate Office Boardrooms", "Restaurants & Cafes"],
    islamabadAvailability: "Full framing structural mockups at both Islamabad branches",
    pricingGuide: "Measured per sq. ft. based on design complexity"
  },
  {
    id: "wall-paneling",
    name: "Wall Paneling",
    shortDesc: "Fluted acoustic timber slats, 3D textured wooden paneling, marble-finish PVC sheets, and velvet upholstered feature walls.",
    fullDesc: "Add acoustic warmth and sculptural depth to your interiors. Our wall paneling services range from vertical fluted oak slats and neoclassical wainscoting to monolithic charcoal panels, back-lit translucent stone veneers, and stain-resistant acoustic upholstery.",
    category: "architectural",
    image: imgWallPaneling,
    galleryImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Vertical Fluted & Ribbed Acoustic Timber Slats",
      "Neoclassical English Wainscoting & Picture Frame Moldings",
      "Seamless Large-Format Marble PVC & Charcoal Composite Panels",
      "Integrated Concealed Door Systems within Paneling",
      "Acoustic Fabric & Leather Tufted Bedroom Backdrops"
    ],
    materialsUsed: [
      "Natural Wood Veneers (Teak, Walnut, Smoked Oak)",
      "High-Density Acoustic Felt Backings (PET)",
      "Moisture-Resistant HDF & Charcoal Composite Sheets",
      "German Polyurethane Bonding Adhesives"
    ],
    executionTime: "4 to 10 working days",
    idealFor: ["TV Lounge Media Walls", "Master Bedroom Bedheads", "Executive Office Feature Walls", "Hotel & Reception Foyers"],
    islamabadAvailability: "Extensive texture & veneer sample library at our Islamabad studios",
    pricingGuide: "Custom quotation per running / square foot"
  },
  {
    id: "wooden-vinyl-floor",
    name: "Wooden / Vinyl Floor",
    shortDesc: "Engineered solid hardwood, luxury vinyl tile (LVT), waterproof SPC flooring, and classic herringbone parquet.",
    fullDesc: "Step into timeless luxury with our high-durability flooring portfolio. We supply and install German-engineered laminate, 100% waterproof SPC rigid core planks, solid hardwood parquet, and commercial-grade vinyl flooring engineered to withstand heavy foot traffic and temperature variations.",
    category: "finishing",
    image: imgWoodenFlooring,
    galleryImages: [
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "100% Waterproof Stone Plastic Composite (SPC) Click-Lock Flooring",
      "Luxury Engineered Hardwood in Herringbone & Chevron Patterns",
      "High-Traffic Commercial Luxury Vinyl Tile (LVT)",
      "High-Density EVA / Cork Sound-Dampening Underlayments",
      "Precision Skirting, Reducers & Transition Profile Fitting"
    ],
    materialsUsed: [
      "European White Oak & American Walnut Wear Layers",
      "Virgin High-Density Stone Plastic Composite (SPC)",
      "AC4 / AC5 Scratch & Stain Resistant Protective Topcoats",
      "Antibacterial Underlay Membranes"
    ],
    executionTime: "2 to 7 working days",
    idealFor: ["Residential Bedrooms & Living Salons", "Corporate Workspaces & Open Plan Offices", "Gyms, Yoga Studios & Boutiques", "Renovations over existing tiles"],
    islamabadAvailability: "Over 50+ grain finishes available at Blue Area & Pakistan Town",
    pricingGuide: "Available by square foot with all trims and underlay included"
  },
  {
    id: "partitions",
    name: "Partitions",
    shortDesc: "Acoustic frameless glass partitions, black slim-profile aluminum dividers, CNC decorative screens, and sliding pocket walls.",
    fullDesc: "Define spaces without sacrificing daylight. Sharif Son’s Interior fabricates bespoke glass partitions with acoustic ratings for executive offices, industrial-chic steel-grid dividers, sliding wooden acoustic walls, and intricate CNC geometric screens that elevate spatial flow.",
    category: "architectural",
    image: imgGlassPartitions,
    galleryImages: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "10mm & 12mm Toughened Clear / Frosted / Tinted Glass Systems",
      "Architectural Slimline Anodized Black / Champagne Aluminum Channels",
      "Acoustic Double-Glazed Partitions for Privacy",
      "CNC Laser-Cut Brass & Wood Geometric Privacy Screens",
      "Heavy-Duty Top-Hung Sliding Pocket Walls (Zero Floor Tracks)"
    ],
    materialsUsed: [
      "Tempered & Laminated Safety Glass (Pilkington / Float)",
      "High-Grade 6063-T6 Structural Architectural Aluminum",
      "Hydraulic Soft-Close Floor Springs & Italian Patch Fittings",
      "EPDM Acoustic Edge Gaskets"
    ],
    executionTime: "4 to 10 working days",
    idealFor: ["Executive Blue Area Office Cabins", "Open-Plan Living & Dining Separations", "Conference & Meeting Rooms", "Studio Apartments"],
    islamabadAvailability: "Custom fabrication and installation across Islamabad & Rawalpindi",
    pricingGuide: "Quoted per linear/sq. ft. depending on glass thickness and profiles"
  },
  {
    id: "paint-work",
    name: "Paint Work",
    shortDesc: "Luxury Venetian plaster, micro-cement textures, velvet interior emulsion coatings, and weather-resistant exterior finishes.",
    fullDesc: "Color is the soul of spatial architecture. Our master painters specialize in artisanal lime plaster, Italian stucco, velvet matte interior finishes, anti-fungal washables, and spray-applied lacquer for custom cabinetry, ensuring immaculate surface flatness and lasting hue depth.",
    category: "finishing",
    image: imgPaintWork,
    galleryImages: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Authentic Italian Venetian Plaster & Troweled Stucco Finishes",
      "Velvet Luxury Silk & Ultra-Matte Washable Emulsions",
      "Micro-Cement Concrete Aesthetics for Contemporary Walls",
      "Laser Surface Leveling & 4-Layer Putty Base Preparation",
      "Low-Odor, Eco-Friendly, Zero-VOC Formulations"
    ],
    materialsUsed: [
      "Premium Berger, Nippon, Jotun & Imported Italian Plasters",
      "Reinforced Acrylic Wall Putty & Fiber Base Primers",
      "Polyurethane PU Lacquers for Woodwork",
      "Stain-Block Protective Sealers"
    ],
    executionTime: "4 to 14 working days",
    idealFor: ["Villa Accent Walls & Entry Foyers", "Luxury Master Suites", "Whole-House Color Palette Revamps", "Exterior Weather-Resistant Coating"],
    islamabadAvailability: "Live plaster texture swatches on display at Blue Area & Pakistan Town",
    pricingGuide: "Priced by wall square footage and selected finish grade"
  },
  {
    id: "waterproofing-solutions",
    name: "Waterproofing Solutions",
    shortDesc: "Advanced elastomeric roof membranes, basement dampness prevention, wet-area sealants, and chemical DPC treatments.",
    fullDesc: "Protect your structural investment from seepage and efflorescence. We deploy multi-layered chemical waterproofing membranes, crystalline injection systems, elastomeric roof coatings, and bathroom tanking solutions designed to combat Islamabad’s monsoon rains and groundwater moisture.",
    category: "protection",
    image: imgWaterproofing,
    galleryImages: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1000&q=80"
    ],
    keyFeatures: [
      "Multi-Layer Torch-On & Liquid Elastomeric Roof Membranes",
      "Basement & Retaining Wall Negative-Side Waterproofing",
      "Bathroom & Wet-Area Chemical Tanking before Tile Laying",
      "Seepage & Efflorescence (Shor) Elimination with 5-Year Warranty",
      "Concrete Expansion Joint Sealants & PU Foam Injections"
    ],
    materialsUsed: [
      "SBS-Modified Bituminous Membranes",
      "Two-Component Cementitious Polymer Slurries (Sika / Fosroc)",
      "High-Elasticity Polyurethane (PU) Liquid Coatings",
      "Silane-Siloxane Damp-Proof Chemical Injections"
    ],
    executionTime: "2 to 6 working days",
    idealFor: ["Roof Terraces & Parapet Walls", "Underground Basements & Water Tanks", "Bathrooms, Kitchens & Balconies", "Existing Damp Wall Renovations"],
    islamabadAvailability: "On-site moisture assessment team across all Islamabad sectors",
    pricingGuide: "Includes comprehensive surface preparation, application, and warranty"
  }
];

// Rich Curated Portfolio Projects
export const PORTFOLIO_DATA: ProjectItem[] = [
  {
    id: "f7-modern-villa",
    title: "The Alabaster Villa",
    category: "Residential",
    location: "Sector F-7/2, Islamabad",
    areaSqFt: "7,500 sq.ft.",
    year: "2024",
    servicesUsed: ["Interior Design", "False Ceilings", "Wall Paneling", "Wooden / Vinyl Floor", "Paint Work"],
    heroImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    description: "A complete turnkey interior transformation of a luxury 1-Kanal villa in Islamabad F-7. Integrating Italian travertine floor transitions, custom fluted walnut wall paneling, and floating gypsum cove ceilings.",
    clientType: "Luxury Villa",
    highlights: [
      "Bespoke double-height living room with acoustic fluted oak slats",
      "Integrated smart LED cove lighting and concealed HVAC linear diffusers",
      "Herringbone engineered hardwood flooring in all private suites"
    ],
    scope: ["Concept 3D Design", "Structural False Ceilings", "Custom Millwork & Paneling", "Italian Venetian Paint Work"]
  },
  {
    id: "blue-area-executive-hq",
    title: "Apex Horizon Executive HQ",
    category: "Commercial",
    location: "Fazal e Haq Road, Blue Area, Islamabad",
    areaSqFt: "11,200 sq.ft.",
    year: "2024",
    servicesUsed: ["Interior Design", "Partitions", "Window Blinds", "Wooden / Vinyl Floor", "False Ceilings"],
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    description: "Corporate headquarters fit-out situated on Fazal e Haq Road, Blue Area. Features acoustic double-glazed glass partitions, motorized roller blinds, and heavy-duty luxury vinyl flooring for optimal workflow.",
    clientType: "Corporate Office",
    highlights: [
      "Soundproof 12mm tempered acoustic glass partitions for 8 executive suites",
      "Automated centralized motorized blinds system across 40+ exterior windows",
      "High-density commercial acoustic drop ceilings"
    ],
    scope: ["Office Space Planning", "Glass Partitions", "Smart Motorized Blinds", "High-Traffic LVT Flooring"]
  },
  {
    id: "dha-penthouse",
    title: "Serenity Penthouse Residence",
    category: "Residential",
    location: "DHA Phase 2, Islamabad",
    areaSqFt: "4,800 sq.ft.",
    year: "2023",
    servicesUsed: ["Interior Design", "Wall Paneling", "Window Blinds", "Paint Work", "Wooden / Vinyl Floor"],
    heroImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    description: "A warm minimalist sanctuary in DHA Islamabad. Features seamless micro-cement textured walls, smoked oak vinyl flooring, zebra light-filtering blinds, and custom geometric wall paneling.",
    clientType: "Private Residence",
    highlights: [
      "Warm neutral color palette balancing alabaster and soft travertine hues",
      "100% waterproof SPC flooring in open kitchen and living areas",
      "Bespoke TV media console with integrated warm LED backlighting"
    ],
    scope: ["Custom Interior Design", "SPC Waterproof Flooring", "Zebra Blinds", "Venetian Wall Finishes"]
  },
  {
    id: "e7-residence-renovation",
    title: "The Diplomatic Enclave Manor",
    category: "Full Fit-Out",
    location: "Sector E-7, Islamabad",
    areaSqFt: "9,200 sq.ft.",
    year: "2023",
    servicesUsed: ["Interior Design", "False Ceilings", "Wall Paneling", "Wooden / Vinyl Floor", "Waterproofing Solutions", "Paint Work"],
    heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    description: "Extensive architectural renovation of a classic manor in E-7 Islamabad. Replaced damp-affected basements with permanent chemical waterproofing and upgraded all ceilings and floors with luxury walnut parquet.",
    clientType: "Luxury Villa",
    highlights: [
      "Complete roof & basement structural waterproofing with 5-year guarantee",
      "Handcrafted English wainscoting and classical picture frame moldings",
      "Integrated architectural magnetic track lighting with dimmable zones"
    ],
    scope: ["Complete Waterproofing", "Gypsum Ceilings", "Timber Flooring", "Artisanal Paint Execution"]
  },
  {
    id: "pakistan-town-boutique",
    title: "Velvet & Stone Boutique Studio",
    category: "Commercial",
    location: "Islam Ghar Plaza, Pakistan Town, Islamabad",
    areaSqFt: "3,200 sq.ft.",
    year: "2024",
    servicesUsed: ["Interior Design", "False Ceilings", "Wall Paneling", "Partitions", "Window Blinds"],
    heroImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    description: "A showcase boutique commercial project located near our Pakistan Town studio, demonstrating bespoke curved gypsum ceilings, black glass room dividers, and velvet upholstery.",
    clientType: "Boutique Commercial",
    highlights: [
      "Sculptural curved false ceiling with concealed warm glow edge lighting",
      "Black framed glass partition dividing consultation chambers",
      "Acoustic ribbed wall paneling creating dramatic shadow lines"
    ],
    scope: ["Commercial Spatial Planning", "Curved Gypsum Ceilings", "Glass Partitions", "Textured Paint"]
  },
  {
    id: "bahria-town-duplex",
    title: "Nordic Haven Duplex",
    category: "Residential",
    location: "Bahria Town Phase 7, Islamabad / Rawalpindi",
    areaSqFt: "5,400 sq.ft.",
    year: "2023",
    servicesUsed: ["Interior Design", "Wooden / Vinyl Floor", "False Ceilings", "Window Blinds", "Paint Work"],
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    beforeImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    description: "Modern Nordic living space focusing on airy daylight, bleached oak SPC flooring, floor-to-ceiling motorized blinds, and minimal dropped ceiling margins.",
    clientType: "Private Residence",
    highlights: [
      "Bleached Scandinavian oak SPC click-lock flooring throughout",
      "Motorized sheer roller blinds maximizing Margalla hill views",
      "Minimalist false ceilings with trimless recessed spotlights"
    ],
    scope: ["Turnkey Interior Design", "SPC Floor Installation", "Motorized Blinds", "Silk Emulsion Painting"]
  }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    client: "Dr. Tariq Mahmood",
    designation: "Villa Owner, Sector F-7/2 Islamabad",
    project: "Complete 1-Kanal Villa Fit-Out",
    quote: "Sharif Son’s Interior delivered exactly what their tagline promises: 'We Design. We Execute. You Enjoy.' Their craftsmanship in false ceilings and custom wall paneling in our drawing room is unmatched in Islamabad.",
    rating: 5,
    date: "November 2024"
  },
  {
    id: "t2",
    client: "Malik Usman Aslam",
    designation: "Managing Director, Apex Horizon Group",
    project: "Corporate HQ, Blue Area Islamabad",
    quote: "Our Fazal e Haq Road office was transformed in record time. The acoustic glass partitions, motorized roller blinds, and heavy-duty vinyl flooring gave our headquarters an international luxury standard.",
    rating: 5,
    date: "January 2024"
  },
  {
    id: "t3",
    client: "Mrs. Ayesha Haroon",
    designation: "Homeowner, Pakistan Town Islamabad",
    project: "Renovation, Wooden Flooring & Waterproofing",
    quote: "We had severe seepage issues in our basement for years. SS Interior applied their chemical waterproofing solution and installed gorgeous SPC wooden flooring. It has been two monsoons now and not a drop of dampness.",
    rating: 5,
    date: "August 2024"
  }
];

export const CRAFT_METRICS = [
  { value: "15+", label: "Years of Craftsmanship", sub: "Since inception in Islamabad" },
  { value: "480+", label: "Turnkey Projects Delivered", sub: "Residential & commercial" },
  { value: "8", label: "Specialized Services", sub: "In-house master teams" },
  { value: "2", label: "Islamabad Showrooms", sub: "Blue Area & Pakistan Town" },
];

export const COMPANY_PROCESS = [
  {
    step: "01",
    title: "Discovery & Spatial Consultation",
    desc: "We meet at our Blue Area or Pakistan Town studio—or on-site at your property—to assess architectural dimensions, lifestyle preferences, and functional priorities.",
    badge: "Personalized Strategy"
  },
  {
    step: "02",
    title: "Photorealistic 3D Concept & Material Board",
    desc: "Our design team crafts photorealistic 3D perspectives, detailed ceiling drawings, electrical layout plans, and tangible material swatches (wood, fabric, stone, paint).",
    badge: "Visual Precision"
  },
  {
    step: "03",
    title: "Turnkey In-House Execution",
    desc: "Our master carpenters, ceiling installers, glass technicians, and painters execute your project with rigorous quality control, adherence to timelines, and zero guesswork.",
    badge: "Master Craftsmanship"
  },
  {
    step: "04",
    title: "White-Glove Handover & Warranty",
    desc: "We conduct a meticulous snag-free audit, deep clean the space, and hand over your ready-to-enjoy environment backed by our material and workmanship warranty.",
    badge: "You Enjoy"
  }
];

export const FAQ_ITEMS = [
  {
    q: "Where are SS Interior / Sharif Son’s Interior showrooms located?",
    a: "We operate two prime showrooms in Islamabad: 1) Fazal e Haq Road, Blue Area, Islamabad (Flagship Studio), and 2) Islam Ghar Plaza, Pakistan Town, Islamabad. Both branches feature full material galleries for false ceilings, wall paneling, blinds, and flooring."
  },
  {
    q: "Do you offer free on-site design consultations in Islamabad and Rawalpindi?",
    a: "Yes. We offer initial on-site spatial measurements and project scoping consultations across Islamabad (all sectors including F, G, E, DHA, Bahria) and Rawalpindi. You can also book a private consultation at either of our showrooms."
  },
  {
    q: "Can I hire SS Interior for single services like False Ceilings or Waterproofing only?",
    a: "Absolutely. While we excel at complete turnkey interior design, our specialized teams independently execute any of our 8 core services: Interior Design, Window Blinds, False Ceilings, Wall Paneling, Wooden / Vinyl Floor, Partitions, Paint Work, and Waterproofing Solutions."
  },
  {
    q: "What is your typical project execution timeline?",
    a: "Individual services like Window Blinds or Wooden Flooring typically take 3 to 7 working days. Comprehensive false ceilings and wall paneling take 7 to 14 days. Full turnkey residential villas take between 4 to 8 weeks depending on the architectural scope."
  },
  {
    q: "How does your waterproofing warranty work?",
    a: "Our chemical and membrane waterproofing systems come with a comprehensive written warranty (up to 5 years depending on the selected elastomeric or polymer coating specification), covering roof slabs, wet areas, and basement retaining walls."
  }
];
