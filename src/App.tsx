/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Phone,
  MessageCircle,
  Instagram,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Award,
  Heart,
  Star,
  ChevronRight,
  ChevronLeft,
  X,
  Menu,
  ExternalLink,
  Copy,
  Check,
  Eye,
  Scissors
} from 'lucide-react';
import { FloralHeartBackground } from './components/FloralHeartBackground';

/* ==========================================================================
   STUDIO CONFIGURATION & CUSTOMIZATION SETTINGS
   👉 Change your phone number, studio name, address, hours, and photos below!
   ========================================================================== */
export const STUDIO_CONFIG = {
  // 1. Studio Identity
  name: "Ulukah Nail Studio",
  tagline: "Beautiful nails, made with care",
  subTagline: "Virar's 5.0★ Rated Boutique Nail Studio by Namrata",

  // 2. Contact Details (CHANGE PHONE NUMBER & WHATSAPP HERE)
  // Replace with your actual 10-digit mobile number:
  displayPhone: "+91 98200 00000", // Shown on the website
  phoneTelLink: "tel:+919820000000", // Clicking initiates phone call
  whatsappNumber: "919820000000", // Numbers only, no spaces or '+'
  whatsappMessage: encodeURIComponent("Hello Ulukah Nail Studio! I'm interested in your nail services."),
  
  // 3. Social Media
  instagramHandle: "@ulukahnailstudio",
  instagramUrl: "https://www.instagram.com/ulukahnailstudio",

  // 4. Studio Location (Agashi, Virar West)
  addressLine1: "Shop no 10, Balaji Platinum Complex Rd",
  addressLine2: "beside Kotak Mahindra Bank, Kumbharwada, Agashi",
  addressCity: "Virar West, Vasai-Virar, Maharashtra 401301, India",
  googleMapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Ulukah+nail+studio+Shop+no+10+Balaji+Platinum+Complex+beside+Kotak+Mahindra+Bank+Kumbharwada+Agashi+Virar+West+401301",
  
  // 5. Operating Hours
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 8:00 PM", status: "Open" },
    { days: "Sunday", time: "By Prior Appointment / Closed", status: "Appointment Only" },
  ],

  // 6. Google Review Stats
  rating: "5.0",
  reviewCount: "179+ reviews",
};

/* ==========================================================================
   SERVICES LIST
   👉 Edit, add, or remove services and descriptions here
   ========================================================================== */
export const SERVICES = [
  {
    id: "extensions",
    title: "Nail Extensions",
    subtitle: "Acrylic & Soft Gel Sculpting",
    description: "Premium temporary or sculpted acrylic extensions designed to add length, strength, and flawless shape with zero damage to your natural nail plate.",
    badge: "Most Popular",
    icon: Sparkles,
  },
  {
    id: "nail-art",
    title: "Custom Nail Art",
    subtitle: "Pinterest-Inspired Designs",
    description: "Intricate hand-painted art, 3D metallic foil roses, chrome glazed finishes, swirl patterns, french variations, and bespoke bridal nail artistry.",
    badge: "Studio Signature",
    icon: Heart,
  },
  {
    id: "gel-nails",
    title: "Gel Nails & Paint",
    subtitle: "Chip-Free High Gloss Finish",
    description: "Long-lasting, salon-grade gel overlays cured under gentle LED light. Vibrant seasonal pigments and subtle milky pastels that stay flawless for 3+ weeks.",
    badge: "Long Lasting",
    icon: Award,
  },
  {
    id: "manicure",
    title: "Classic & Spa Manicure",
    subtitle: "Relaxing Hand Therapy",
    description: "Gentle cuticle care, nail buffing, contour shaping, exfoliating botanical scrub, and deep nourishing moisture massage for velvety smooth hands.",
    badge: "Pampering",
    icon: Scissors,
  },
  {
    id: "pedicure",
    title: "Deluxe Foot Pedicure",
    subtitle: "Rejuvenating Foot Care",
    description: "A soothing warm soak, gentle callus softening, restorative sea-salt scrub, nail grooming, and rejuvenating massage to revitalize tired feet.",
    badge: "Essential Care",
    icon: ShieldCheck,
  },
  {
    id: "removal-care",
    title: "Safe Removal & Aftercare",
    subtitle: "Gentle Healthy Restoration",
    description: "Meticulous, foil-free or acetone-controlled safe extension removal followed by organic vitamin oils and keratin strengthens to keep your natural nails thriving.",
    badge: "Nail Health",
    icon: Sparkles,
  },
];

/* ==========================================================================
   GALLERY IMAGES
   👉 Replace image URLs, titles, and descriptions here.
   The paths below use real client photos from Ulukah Nail Studio!
   ========================================================================== */
export const GALLERY_ITEMS = [
  {
    id: 1,
    imageUrl: "/assets/aistudio/image_8cac96bc.png",
    title: "Glazed French Almond Tips",
    category: "Extensions & Chrome",
    description: "Subtle pearlescent chrome glaze over classic white almond french tips, finished with luxury high shine.",
  },
  {
    id: 2,
    imageUrl: "/assets/aistudio/image_cba01eb3.png",
    title: "Bridal Crimson & 3D Gold Rose",
    category: "Bridal Artistry",
    description: "Opulent crimson and blush base embellished with handcrafted 3D metallic gold foil sculpted roses.",
  },
  {
    id: 3,
    imageUrl: "/assets/aistudio/image_75d5552c.png",
    title: "Periwinkle Gingham & Hearts",
    category: "Custom Nail Art",
    description: "Trendy pastel periwinkle square extensions with hand-painted checkerboard patterns and heart details.",
  },
  {
    id: 4,
    imageUrl: "/assets/aistudio/image_03a4f14a.png",
    title: "Deep Cherry & Kiss Art",
    category: "Studio Exclusive",
    description: "High-voltage glossy cherry red stiletto nails paired with romantic hand-drawn kiss stamps.",
  },
  {
    id: 5,
    imageUrl: "/assets/aistudio/image_85735d69.png",
    title: "Textured Chrome & Glitter",
    category: "Statement Nails",
    description: "Daring stiletto silhouettes with silver reflective glitter and raised 3D chrome snakeskin texture.",
  },
  {
    id: 6,
    imageUrl: "/assets/aistudio/image_901f9db2.png",
    title: "Blush Swirls & Sweethearts",
    category: "Gel Paint",
    description: "Romantic nude almond canvas featuring delicate abstract white waves and ruby red heart accents.",
  },
  {
    id: 7,
    imageUrl: "/assets/aistudio/image_8138c5fb.png",
    title: "Vibrant Pink & Summer Florals",
    category: "Nail Extensions",
    description: "Playful neon fuchsia extensions accented with hand-painted mini floral nail art on cloud white base.",
  },
  {
    id: 8,
    imageUrl: "/assets/aistudio/image_d54c4adc.png",
    title: "Bridal Mehendi & Glazed Tips",
    category: "Bridal Collection",
    description: "Elegant translucent bridal extensions designed to pair harmoniously with intricate mehendi designs.",
  },
];

/* ==========================================================================
   WHY CHOOSE US POINTS
   ========================================================================== */
export const WHY_CHOOSE_US = [
  {
    title: "Hospital-Grade Hygiene",
    description: "Autoclave-sterilized tools, medical-grade sanitizers, single-use nail files, and pristine work stations for complete safety and peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "Trained & Passionate Artists",
    description: "Led by artist Namrata, our team takes time with every millimeter, ensuring delicate cuticles, precise finishing, and zero discomfort.",
    icon: Award,
  },
  {
    title: "Premium Global Products",
    description: "Only non-toxic, long-wear international gels, pigments, and odorless acrylics that protect natural nail health without thinning or yellowing.",
    icon: Sparkles,
  },
  {
    title: "Pinterest Accuracy & Fair Pricing",
    description: "Bring your favorite Instagram or Pinterest inspiration! We recreate exact styles with honest, affordable pricing that clients adore.",
    icon: Heart,
  },
];

/* ==========================================================================
   AUTHENTIC CLIENT REVIEWS (From 179+ Google Reviews)
   ========================================================================== */
export const REVIEWS = [
  {
    name: "Jidnya Mhatre",
    review: "Namrata is a true artist! The finishing is extremely neat, and she paid so much attention to every little detail. My nails look absolutely flawless.",
    rating: 5,
    tag: "Nail Extensions",
  },
  {
    name: "Ritika Parmar",
    review: "The studio is super cute and aesthetic. The owner is friendly and helpful with designs. It’s not just a nail appointment, it feels like a relaxing therapy session! 🎀💅",
    rating: 5,
    tag: "Studio Aesthetic",
  },
  {
    name: "Pradnya Satle",
    review: "I did my wedding bridal nails and beach vacation nails here. They turned out exactly how I wanted them to be. The finishing and details were so cute!",
    rating: 5,
    tag: "Bridal Nails",
  },
  {
    name: "Mansi Pathak",
    review: "Got exactly the inspo! Good nails at a very affordable price. The team is polite, understanding, and patient. Definitely being a regular here!",
    rating: 5,
    tag: "Affordable & Neat",
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Helper to copy studio address to clipboard
  const handleCopyAddress = () => {
    const fullAddress = `${STUDIO_CONFIG.addressLine1}, ${STUDIO_CONFIG.addressLine2}, ${STUDIO_CONFIG.addressCity}`;
    navigator.clipboard.writeText(fullAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2500);
  };

  const filteredGalleryItems = GALLERY_ITEMS.filter((item) => {
    if (galleryFilter === 'all') return true;
    if (galleryFilter === 'extensions') return item.category.toLowerCase().includes('extension');
    if (galleryFilter === 'art') {
      return item.category.toLowerCase().includes('art') || 
             item.category.toLowerCase().includes('exclusive') || 
             item.category.toLowerCase().includes('statement');
    }
    if (galleryFilter === 'gel') return item.category.toLowerCase().includes('gel');
    if (galleryFilter === 'bridal') return item.category.toLowerCase().includes('bridal');
    return true;
  });

  const activePhoto = selectedImage !== null ? filteredGalleryItems[selectedImage] || null : null;

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null && filteredGalleryItems.length > 0) {
      setSelectedImage((selectedImage + 1) % filteredGalleryItems.length);
    }
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null && filteredGalleryItems.length > 0) {
      setSelectedImage((selectedImage - 1 + filteredGalleryItems.length) % filteredGalleryItems.length);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFFDFB] text-neutral-800 flex flex-col font-sans selection:bg-rose-100 selection:text-rose-900">
      <FloralHeartBackground />
      
      {/* ====================================================================
          STICKY NAVIGATION BAR
          Simple, elegant, responsive 3-zone header
          ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#FFFDFB]/90 backdrop-blur-md border-b border-rose-100/70 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-4">
          
          {/* Zone 1: Brand Wordmark */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-serif italic border border-rose-200">
              U
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-rose-900 transition-colors">
                {STUDIO_CONFIG.name}
              </span>
              <span className="text-[10px] md:text-xs text-rose-800/80 tracking-widest uppercase font-medium -mt-1 hidden sm:block">
                Virar West · Nails & Art
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links (Single-Line Typography) */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
            <a href="#gallery" className="hover:text-rose-900 transition-colors whitespace-nowrap">Gallery</a>
            <a href="#about" className="hover:text-rose-900 transition-colors whitespace-nowrap">About</a>
            <a href="#services" className="hover:text-rose-900 transition-colors whitespace-nowrap">Services</a>
            <a href="#why-us" className="hover:text-rose-900 transition-colors whitespace-nowrap">Why Choose Us</a>
            <a href="#location" className="hover:text-rose-900 transition-colors whitespace-nowrap">Location</a>
          </nav>

          {/* Zone 3: Quick Action Button (Call / WhatsApp) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${STUDIO_CONFIG.whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-medium text-emerald-800 bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200/80 transition-all shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            
            <a
              href={STUDIO_CONFIG.phoneTelLink}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-medium text-white bg-neutral-900 hover:bg-neutral-800 transition-all shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-neutral-700 hover:text-neutral-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-rose-100 bg-[#FFFDFB] px-6 py-4 space-y-3 shadow-lg">
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-neutral-700 hover:text-rose-900 py-1"
            >
              Design Gallery
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-neutral-700 hover:text-rose-900 py-1"
            >
              About Studio
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-neutral-700 hover:text-rose-900 py-1"
            >
              Services & Treatments
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-neutral-700 hover:text-rose-900 py-1"
            >
              Why Choose Us
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-neutral-700 hover:text-rose-900 py-1"
            >
              Studio Location & Hours
            </a>
          </div>
        )}
      </header>

      {/* Main Content Sections (Strict Order Specified by User) */}
      <main className="relative z-10 flex-1">

        {/* ====================================================================
            SECTION 1: HERO
            Studio Name, Tagline, Call Us & WhatsApp Us buttons (Simple Links)
            ==================================================================== */}
        <section id="hero" className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
          {/* Subtle pastel decorative background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-rose-100/40 via-rose-50/15 to-transparent pointer-events-none rounded-b-full blur-3xl -z-10" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            
            {/* Trust rating badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50/90 backdrop-blur-xs border border-rose-200/60 text-xs text-rose-900 mb-6">
              <span className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className="font-semibold">{STUDIO_CONFIG.rating}</span>
              <span className="text-neutral-400">·</span>
              <span className="text-neutral-600 font-medium">179+ Google Reviews</span>
              <span className="text-neutral-400 hidden sm:inline">·</span>
              <span className="text-rose-700 font-medium hidden sm:inline">Virar West, Mumbai</span>
            </div>

            {/* Studio Title */}
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-900 leading-[1.1] mb-5 text-balance">
              {STUDIO_CONFIG.name}
            </h1>

            {/* Tagline */}
            <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-rose-900/90 max-w-2xl mx-auto mb-4 font-normal">
              "{STUDIO_CONFIG.tagline}"
            </p>

            {/* Sub-description */}
            <p className="text-sm sm:text-base text-neutral-700 max-w-xl mx-auto mb-9 leading-relaxed">
              Experience detailed nail extensions, bespoke Pinterest nail art, and indulgent care right beside Kotak Mahindra Bank in Agashi, Virar West.
            </p>

            {/* Hero CTAs: Call us & WhatsApp us buttons (Simple Links - NOT forms) */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto mb-10">
              
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${STUDIO_CONFIG.whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg active:scale-98"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              {/* Call Us Button */}
              <a
                href={STUDIO_CONFIG.phoneTelLink}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-neutral-900 bg-white/95 hover:bg-rose-50 border border-neutral-300/80 transition-all shadow-xs hover:border-rose-300 active:scale-98"
              >
                <Phone className="w-4 h-4 text-rose-700" />
                <span>Call Us ({STUDIO_CONFIG.displayPhone})</span>
              </a>
            </div>

            {/* Hero Visual Teaser: Real studio highlights strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto pt-6 border-t border-rose-100/80 text-left">
              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-xs border border-rose-100/80">
                <p className="text-xs text-rose-800 font-semibold uppercase tracking-wider">Specialty</p>
                <p className="text-sm font-medium text-neutral-900 mt-0.5">Gel & Acrylic Extensions</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-xs border border-rose-100/80">
                <p className="text-xs text-rose-800 font-semibold uppercase tracking-wider">Artistry</p>
                <p className="text-sm font-medium text-neutral-900 mt-0.5">Exact Pinterest Inspo</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-xs border border-rose-100/80">
                <p className="text-xs text-rose-800 font-semibold uppercase tracking-wider">Atmosphere</p>
                <p className="text-sm font-medium text-neutral-900 mt-0.5">Cozy & Relaxing Care</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-xs border border-rose-100/80">
                <p className="text-xs text-rose-800 font-semibold uppercase tracking-wider">Pricing</p>
                <p className="text-sm font-medium text-neutral-900 mt-0.5">Honest & Affordable</p>
              </div>
            </div>

          </div>
        </section>

        {/* ====================================================================
            SECTION 2: GALLERY / FEATURED CLIENT NAIL ART
            (Positioned above About Our Studio as requested)
            Grid of real nail design images with category filters & zoom preview
            ==================================================================== */}
        <section id="gallery" className="py-16 md:py-24 bg-[#FFF9F9]/70 border-y border-rose-100/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-rose-700">Studio Portfolio & Highlights</span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-neutral-900 mt-2">
                  Featured Nail Art & Client Gallery
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 mt-2">
                  Real client sets handcrafted at Ulukah Nail Studio in Virar West. Click any photo to inspect details up close.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto">
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-rose-900 bg-white border border-rose-200 hover:bg-rose-50 transition-colors shadow-xs"
                >
                  <Instagram className="w-3.5 h-3.5 text-rose-700" />
                  <span>Follow {STUDIO_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-rose-100/60 rounded-2xl max-w-fit mb-8">
              {[
                { key: 'all', label: `All Designs (${GALLERY_ITEMS.length})` },
                { key: 'extensions', label: 'Nail Extensions' },
                { key: 'art', label: 'Pinterest Nail Art' },
                { key: 'gel', label: 'Gel Paint & Gloss' },
                { key: 'bridal', label: 'Bridal Collection' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setGalleryFilter(tab.key);
                    setSelectedImage(null);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                    galleryFilter === tab.key
                      ? 'bg-white text-rose-950 shadow-xs font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-white/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredGalleryItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedImage(index)}
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-rose-100/90 shadow-xs hover:shadow-md cursor-pointer transition-all aspect-3/4 flex flex-col"
                >
                  <div className="w-full h-full relative overflow-hidden bg-rose-50">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Gradient Overlay for legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Hover zoom icon badge */}
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs text-neutral-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
                      <Eye className="w-4 h-4 text-rose-800" />
                    </div>

                    {/* Content pill and title at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                      <span className="text-[10px] sm:text-xs font-medium tracking-wide uppercase text-rose-200 block mb-1">
                        {item.category}
                      </span>
                      <h4 className="font-serif text-sm sm:text-base font-semibold leading-tight text-white drop-shadow-xs">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Note for developer / owner about changing images */}
            <div className="mt-8 text-center text-xs text-neutral-500">
              <span>Tip: You can easily add or replace gallery images in <code>src/App.tsx</code> under <code>GALLERY_ITEMS</code>.</span>
            </div>

          </div>
        </section>

        {/* ====================================================================
            SECTION 3: ABOUT
            2-3 short lines about the studio
            ==================================================================== */}
        <section id="about" className="py-16 md:py-20 bg-gradient-to-b from-white/70 to-[#FFFDFB]/60 border-y border-rose-100/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            
            <div className="text-center mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-700">About Our Studio</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mt-2">
                A Sanctuary for Beautiful, Handcrafted Nails
              </h2>
            </div>

            {/* 2-3 short descriptive lines */}
            <div className="bg-[#FCF8F5]/95 backdrop-blur-xs p-6 sm:p-10 rounded-3xl border border-rose-200/50 shadow-xs relative">
              <div className="space-y-4 text-base sm:text-lg text-neutral-700 leading-relaxed text-center sm:text-left">
                <p>
                  Founded by passionate nail artist <strong className="text-neutral-900 font-semibold">Namrata</strong>, <span className="text-rose-900 font-medium">Ulukah Nail Studio</span> is an intimate boutique in Agashi, Virar West dedicated to high-precision nail enhancements and trendsetting nail art.
                </p>
                <p>
                  Every appointment is treated not just as a routine beauty service, but as a soothing pampering session where we take the time to understand your style, hand shape, and dream Pinterest aesthetic.
                </p>
                <p>
                  With hospital-level hygiene protocols, gentle cuticle work, and zero rushed services, we ensure your nails stay healthy, resilient, and head-turningly gorgeous.
                </p>
              </div>

              {/* Verified Owner Note signature */}
              <div className="mt-8 pt-6 border-t border-rose-200/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-rose-200/70 border border-rose-300 flex items-center justify-center font-serif text-rose-900 font-bold text-sm">
                    N
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800 text-sm">Namrata & Team</p>
                    <p className="text-rose-700">Lead Nail Artist & Founder</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-neutral-600">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  <span>Kumbharwada, Agashi, Virar West</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ====================================================================
            SECTION 4: SERVICES
            Clean list of services with short descriptions
            (manicure, pedicure, gel nails, nail art, extensions)
            ==================================================================== */}
        <section id="services" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-rose-700">What We Offer</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-neutral-900 mt-2">
              Our Studio Services
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-3">
              Crafted with premium salon-grade formulas and attentive care for lasting perfection.
            </p>
          </div>

          {/* Services Clean Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => {
              const IconComp = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-7 border border-rose-100 hover:border-rose-200 transition-all shadow-xs hover:shadow-md flex flex-col justify-between group"
                >
                  <div>
                    {/* Header item with icon and badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-medium text-rose-800 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200/60">
                        {service.badge}
                      </span>
                    </div>

                    {/* Service Name */}
                    <h3 className="font-serif text-2xl font-bold text-neutral-900 group-hover:text-rose-950 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs font-medium text-rose-700/90 mb-3 tracking-wide">
                      {service.subtitle}
                    </p>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Clean footer action to WhatsApp with pre-filled question */}
                  <div className="mt-6 pt-4 border-t border-rose-50 flex items-center justify-between text-xs">
                    <span className="text-neutral-500">Inquire via WhatsApp</span>
                    <a
                      href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi Ulukah Nail Studio, I would like to know more about ${service.title}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-rose-800 font-semibold hover:text-rose-950 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      Ask Details <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparent note about pricing & consultation */}
          <div className="mt-10 p-5 rounded-2xl bg-rose-50/90 backdrop-blur-xs border border-rose-200/60 text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm text-neutral-700">
              💡 <span className="font-semibold text-neutral-900">Custom Design Inquiries:</span> Have a specific photo from Pinterest or Instagram? Share your reference picture with us directly on WhatsApp for instant pricing & duration details!
            </p>
          </div>
        </section>

        {/* LIGHTBOX MODAL FOR GALLERY PREVIEW */}
        {activePhoto && (
          <div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-3xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close image modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image side */}
              <div className="w-full md:w-3/5 bg-neutral-950 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  className="max-h-[75vh] w-full object-contain"
                />

                {/* Prev / Next controls */}
                <button
                  onClick={handlePrevPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-neutral-900 flex items-center justify-center shadow-md transition-transform active:scale-95"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-neutral-900 flex items-center justify-center shadow-md transition-transform active:scale-95"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Info side */}
              <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-[#FFFDFB]">
                <div>
                  <span className="text-xs uppercase font-semibold text-rose-700 tracking-wider">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-neutral-900 mt-1 mb-3">
                    {activePhoto.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                    {activePhoto.description}
                  </p>
                  
                  <div className="p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100 text-xs text-neutral-700 space-y-1">
                    <p className="font-semibold text-rose-900">Want a similar nail set?</p>
                    <p className="text-neutral-600">Save or mention "{activePhoto.title}" when you message us on WhatsApp!</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-rose-100 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hi Ulukah Nail Studio, I saw the "${activePhoto.title}" design on your website and would love to get something similar done!`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold text-center flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="w-full py-2.5 rounded-full border border-neutral-200 text-neutral-700 text-xs font-medium hover:bg-neutral-50 transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ====================================================================
            SECTION 5: WHY CHOOSE US
            3-4 points (hygiene, trained staff, quality products)
            + Real customer quotes from 5.0 Google Reviews
            ==================================================================== */}
        <section id="why-us" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-rose-700">The Ulukah Difference</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-neutral-900 mt-2">
              Why Choose Us
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-3">
              We combine artistic perfection, medical-grade hygiene, and personalized warmth in every nail set.
            </p>
          </div>

          {/* 4 Core Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {WHY_CHOOSE_US.map((point, index) => {
              const IconComp = point.icon;
              return (
                <div
                  key={index}
                  className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-7 border border-rose-100/90 shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-rose-100/70 text-rose-800 flex items-center justify-center mb-5">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-neutral-900 mb-2.5">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Adjacent Real Social Proof: Google 5.0 Rating with Real Reviews */}
          <div className="bg-[#FFF8F6]/95 backdrop-blur-xs rounded-3xl p-6 sm:p-10 border border-rose-200/60 shadow-xs">
            
            <div className="flex flex-col md:flex-row items-center justify-between pb-8 mb-8 border-b border-rose-200/60 gap-4 text-center md:text-left">
              <div>
                <div className="flex items-center justify-center md:justify-start gap-1 text-amber-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 font-bold text-neutral-900 text-lg">5.0 / 5.0</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
                  Loved by 179+ Happy Clients Across Virar & Beyond
                </h3>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-rose-200 text-xs font-semibold text-rose-900 shadow-xs">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  100% Verified Google Reviews
                </span>
              </div>
            </div>

            {/* Testimonial Quote Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {REVIEWS.map((rev, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-rose-100 flex flex-col justify-between shadow-2xs">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex text-amber-400">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] text-rose-700 bg-rose-50 px-2 py-0.5 rounded-full font-medium">
                        {rev.tag}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 italic leading-relaxed line-clamp-4">
                      "{rev.review}"
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rose-50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-800">{rev.name}</span>
                    <span className="text-[10px] text-neutral-400">Client Review</span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </section>

        {/* ====================================================================
            SECTION 6: LOCATION & OPENING HOURS
            Address with embedded Google Map and opening hours
            ==================================================================== */}
        <section id="location" className="py-16 md:py-24 bg-[#FFF9F9]/70 border-t border-rose-100/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-rose-700">Find Us in Virar</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-neutral-900 mt-2">
                Studio Location & Hours
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2">
                Conveniently located beside Kotak Mahindra Bank in Agashi, Virar West.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Address, Hours, & Directions (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                
                {/* Address Card */}
                <div className="bg-white p-6 sm:p-7 rounded-3xl border border-rose-100 shadow-xs">
                  <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-2">
                    Studio Address
                  </h3>
                  <p className="text-sm text-neutral-700 font-medium leading-relaxed">
                    {STUDIO_CONFIG.addressLine1}
                  </p>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {STUDIO_CONFIG.addressLine2}
                  </p>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {STUDIO_CONFIG.addressCity}
                  </p>

                  <div className="mt-5 pt-4 border-t border-rose-100 flex flex-wrap gap-2.5">
                    <button
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 transition-colors"
                    >
                      {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedAddress ? "Copied!" : "Copy Address"}</span>
                    </button>

                    <a
                      href={STUDIO_CONFIG.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-white bg-rose-800 hover:bg-rose-900 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                </div>

                {/* Opening Hours Card */}
                <div className="bg-white p-6 sm:p-7 rounded-3xl border border-rose-100 shadow-xs flex-1 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                      <Clock className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-neutral-900 mb-4">
                      Opening Hours
                    </h3>

                    <div className="space-y-3">
                      {STUDIO_CONFIG.hours.map((schedule, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-rose-50 last:border-none text-xs sm:text-sm">
                          <div>
                            <span className="font-semibold text-neutral-800 block">{schedule.days}</span>
                            <span className="text-neutral-500">{schedule.time}</span>
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                            schedule.status === "Open" 
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200" 
                              : "bg-neutral-100 text-neutral-600"
                          }`}>
                            {schedule.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-rose-100 text-xs text-neutral-500">
                    <span>* Walk-ins welcome based on artist availability; prior confirmation via phone or WhatsApp is recommended to reserve your preferred slot!</span>
                  </div>
                </div>

              </div>

              {/* Right Column: Embedded Google Map (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-rose-200/80 shadow-md bg-white min-h-[380px] lg:min-h-full flex flex-col">
                <div className="p-4 bg-white border-b border-rose-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600" />
                    <span className="text-xs font-semibold text-neutral-800">
                      Ulukah Nail Studio on Google Maps
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500 hidden sm:inline">Virar West, 401301</span>
                </div>

                <div className="flex-1 w-full h-full min-h-[340px] relative bg-rose-50">
                  {/* Google Map iframe */}
                  <iframe
                    title="Ulukah Nail Studio Virar Location"
                    src="https://maps.google.com/maps?q=Shop+no+10+Balaji+Platinum+Complex+beside+Kotak+Mahindra+Bank+Kumbharwada+Agashi+Virar+West+Maharashtra+401301&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full min-h-[350px] border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* ====================================================================
          SECTION 7: FOOTER
          Phone, Instagram Link, Address, Copyright
          ==================================================================== */}
      <footer className="relative z-10 bg-neutral-900 text-neutral-300 pt-16 pb-12 border-t border-neutral-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
            
            {/* Brand column (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-rose-900/60 text-rose-200 flex items-center justify-center text-xs font-serif italic border border-rose-800">
                  U
                </span>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  {STUDIO_CONFIG.name}
                </span>
              </div>

              <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
                {STUDIO_CONFIG.tagline}. Virar's favorite boutique destination for bespoke nail art, extensions, and gentle hand care.
              </p>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-rose-900 text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${STUDIO_CONFIG.whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-emerald-900 text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="WhatsApp Us"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={STUDIO_CONFIG.phoneTelLink}
                  className="w-9 h-9 rounded-full bg-neutral-800 hover:bg-rose-900 text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Call Studio Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links (3 cols) */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs uppercase font-semibold text-neutral-400 tracking-wider">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li><a href="#gallery" className="hover:text-white transition-colors">Nail Art Gallery</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Studio</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
                <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
                <li><a href="#location" className="hover:text-white transition-colors">Location & Timings</a></li>
              </ul>
            </div>

            {/* Contact & Hours Column (4 cols) */}
            <div className="md:col-span-4 space-y-3 text-sm text-neutral-400">
              <h4 className="text-xs uppercase font-semibold text-neutral-400 tracking-wider">
                Direct Contact
              </h4>

              <div className="space-y-2.5">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{STUDIO_CONFIG.addressLine1}, {STUDIO_CONFIG.addressLine2}, {STUDIO_CONFIG.addressCity}</span>
                </p>

                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-rose-400 shrink-0" />
                  <a href={STUDIO_CONFIG.phoneTelLink} className="hover:text-white transition-colors font-medium text-neutral-200">
                    {STUDIO_CONFIG.displayPhone}
                  </a>
                </p>

                <p className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-rose-400 shrink-0" />
                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {STUDIO_CONFIG.instagramHandle}
                  </a>
                </p>

                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Mon–Sat: 10:00 AM – 8:00 PM</span>
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-3 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {STUDIO_CONFIG.name}. All rights reserved. Informational website.
            </p>
            <p className="text-neutral-500">
              Beside Kotak Mahindra Bank · Agashi · Virar West
            </p>
          </div>

        </div>
      </footer>

      {/* ====================================================================
          FLOATING QUICK ACTION BUTTONS (MOBILE)
          Always accessible Call and WhatsApp links (Cap <15% of viewport)
          ==================================================================== */}
      <div className="fixed bottom-4 right-4 z-30 flex sm:hidden items-center gap-2">
        <a
          href={`https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${STUDIO_CONFIG.whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Ulukah Nail Studio"
          className="w-12 h-12 rounded-full bg-emerald-600 text-white shadow-xl flex items-center justify-center hover:bg-emerald-700 transition-transform active:scale-90"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
        <a
          href={STUDIO_CONFIG.phoneTelLink}
          aria-label="Call Ulukah Nail Studio"
          className="w-12 h-12 rounded-full bg-neutral-900 text-white shadow-xl flex items-center justify-center hover:bg-neutral-800 transition-transform active:scale-90"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>

    </div>
  );
}
