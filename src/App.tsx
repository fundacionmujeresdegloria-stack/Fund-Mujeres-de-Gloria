import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle,
  CheckCircle2,
  Coins,
  FileCheck2,
  GraduationCap,
  HandHeart,
  Heart,
  HeartPulse,
  Landmark,
  Laptop,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Palette,
  Phone,
  Scale,
  ScrollText,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Store,
  Sun,
  Trophy,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  ACTION_PROGRAMS,
  EMPOWERMENT_DIMENSIONS,
  ENTREPRENEURSHIP_PHOTOS,
  FEATURED_INAUGURATION_MOMENTS,
  INAUGURATION_PHOTOS,
  SITE_IMAGES,
  STATUTES_DATA,
  type EmpowermentDimension,
  type GalleryPhotoItem,
  type InaugurationCategory,
  type ProgramItem,
  type StatuteCategory,
} from './data/foundationData';
import {
  ArchivalPlateIllustration,
  LogoEmblem,
  ProgramHeaderArtwork,
  ResilientImage,
} from './components/InstitutionalVisuals';
import {
  DonateModal,
  InaugurationLightbox,
  ProgramModal,
} from './components/Modals';

type ContactTab = 'orientacion' | 'convenios' | 'voluntariado';

function DimensionIcon({ name }: { name: EmpowermentDimension['iconName'] }) {
  const cls = 'w-5 h-5';
  switch (name) {
    case 'users':
      return <Users className={cls} />;
    case 'coins':
      return <Coins className={cls} />;
    case 'landmark':
      return <Landmark className={cls} />;
    case 'scale':
      return <Scale className={cls} />;
    case 'graduation-cap':
      return <GraduationCap className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'laptop':
      return <Laptop className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'heart-pulse':
      return <HeartPulse className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'palette':
      return <Palette className={cls} />;
    case 'megaphone':
      return <Megaphone className={cls} />;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [donateOpen, setDonateOpen] = useState(false);
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhotoItem[];
    index: number;
  } | null>(null);

  const [inaugurationFilter, setInaugurationFilter] =
    useState<InaugurationCategory>('todas');

  const [statuteCategory, setStatuteCategory] = useState<StatuteCategory>('todas');
  const [statuteSearch, setStatuteSearch] = useState('');

  const [contactTab, setContactTab] = useState<ContactTab>('orientacion');
  const [contactSpecialty, setContactSpecialty] = useState(
    'Orientación Jurídica, Psicosocial o Espiritual',
  );
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactConsent, setContactConsent] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const filteredInauguration = useMemo(() => {
    if (inaugurationFilter === 'todas') return INAUGURATION_PHOTOS;
    return INAUGURATION_PHOTOS.filter((p) => p.category === inaugurationFilter);
  }, [inaugurationFilter]);

  const filteredStatutes = useMemo(() => {
    const q = statuteSearch.toLowerCase().trim();
    return STATUTES_DATA.filter((item) => {
      const matchesCat =
        statuteCategory === 'todas' || item.cat === statuteCategory;
      const matchesText =
        !q ||
        item.text.toLowerCase().includes(q) ||
        `numeral ${item.num}`.includes(q) ||
        String(item.num).includes(q);
      return matchesCat && matchesText;
    });
  }, [statuteCategory, statuteSearch]);

  const handleTabSwitch = (tab: ContactTab) => {
    setContactTab(tab);
    setContactSubmitted(false);
    if (tab === 'orientacion') {
      setContactSpecialty('Orientación Jurídica, Psicosocial o Espiritual');
    } else if (tab === 'convenios') {
      setContactSpecialty('Convenio Interadministrativo / Entidad Pública');
    } else {
      setContactSpecialty('Voluntariado Profesional (Jurídico/Psicosocial)');
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  const resetContactForm = () => {
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactMessage('');
    setContactConsent(false);
    setContactSubmitted(false);
  };

  const navLinks = [
    { href: '#inauguracion', label: 'Inauguración' },
    { href: '#mision-vision', label: 'Misión y Visión' },
    { href: '#programas', label: 'Programas' },
    { href: '#emprendimiento', label: 'Emprendimiento' },
    { href: '#estatutos', label: 'Estatutos' },
    { href: '#alianzas', label: 'Alianzas' },
  ];

  return (
    <div className="min-h-screen bg-charcoal-900 text-[#F7EFEF]">
      {/* ==================== 1. NAVEGACIÓN SUPERIOR (3-ZONE TOP BAR CONTRACT) ==================== */}
      <header className="fixed top-0 inset-x-0 z-40 bg-charcoal-900/95 backdrop-blur-md border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-16">
            <a
              href="#inicio"
              className="font-serif text-lg sm:text-xl font-bold tracking-tight text-cream-50 hover:text-gold-400 transition-colors whitespace-nowrap shrink-0"
            >
              Mujeres de Gloria
            </a>

            <nav
              aria-label="Navegación principal"
              className="hidden lg:flex items-center gap-7"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-cream-50/85 hover:text-gold-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setDonateOpen(true)}
                className="bg-gold-500 hover:bg-gold-400 text-charcoal-900 text-xs sm:text-sm font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Heart className="w-4 h-4 fill-current text-terracotta-700" />
                <span>Donar</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden p-2 rounded-lg text-cream-50 hover:bg-charcoal-800 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil"
            className="lg:hidden bg-charcoal-800 border-b border-gold-500/25 px-4 pt-2 pb-5 space-y-1.5 shadow-xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-sm font-medium text-cream-50 hover:bg-charcoal-900 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* ==================== 2. SECCIÓN HERO ==================== */}
        <section
          id="inicio"
          className="pt-28 pb-16 md:pt-32 md:pb-24 relative bg-charcoal-900"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Official Emblem + Editorial Manifesto */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5 pb-6 border-b border-gold-500/20">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-full bg-cream-50 p-2 border-2 border-gold-500 shadow-lg flex items-center justify-center">
                      <LogoEmblem variant="full" />
                    </div>

                    <div className="space-y-1 text-center sm:text-left">
                      <p className="text-xs uppercase tracking-[0.2em] text-cream-200/80 font-semibold">
                        Entidad Sin Ánimo de Lucro · Colombia
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream-50 leading-tight">
                        Fundación Mujeres de Gloria
                      </h2>
                      <p className="font-serif italic text-base sm:text-lg text-terracotta-400">
                        &ldquo;Poder que transforma vidas&rdquo;
                      </p>
                    </div>
                  </div>

                  <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 leading-[1.14] text-balance max-w-2xl">
                    Dignidad, autonomía y{' '}
                    <span className="italic text-terracotta-400 font-normal">
                      bienestar integral
                    </span>{' '}
                    para cada mujer y su familia.
                  </h1>

                  <p className="text-base sm:text-lg text-cream-50/85 leading-relaxed max-w-2xl">
                    Contribuimos al mejoramiento de la calidad de vida de las
                    mujeres—especialmente mujeres cabeza de hogar, en situación de
                    vulnerabilidad o víctimas de violencias—impulsando su
                    empoderamiento y el de sus entornos comunitarios sin
                    discriminación alguna.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setDonateOpen(true)}
                    className="px-6 py-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-charcoal-900 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <HandHeart className="w-4 h-4" />
                    <span>Hacer una Donación</span>
                  </button>
                  <a
                    href="#programas"
                    className="px-6 py-3 rounded-lg bg-cream-200 hover:bg-terracotta-400 text-charcoal-900 font-bold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Explorar Líneas y Estatutos</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#objeto-social"
                    className="px-6 py-3 rounded-lg bg-charcoal-800 hover:bg-charcoal-800/80 text-cream-50 border border-gold-500/35 font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Scale className="w-4 h-4 text-gold-400" />
                    <span>Marco Estatutario</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Hero Institutional Video Showcase */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="flex-1 rounded-2xl overflow-hidden border border-gold-500/45 bg-charcoal-800 flex flex-col justify-between shadow-xl">
                  <div className="px-5 py-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-cream-50/90 font-semibold border-b border-gold-500/20 bg-charcoal-900/60">
                    <span>Cobertura Nacional</span>
                    <span>Medellín · Antioquia</span>
                  </div>

                  <div className="relative bg-black flex-1 flex items-center justify-center min-h-[340px] max-h-[460px]">
                    <video
                      src={SITE_IMAGES.heroVideo}
                      poster={SITE_IMAGES.hero}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Video institucional de la Fundación Mujeres de Gloria — Enfoque Prioritario Mujeres Cabeza de Hogar"
                      className="w-full h-full max-h-[460px] object-contain"
                    >
                      Tu navegador no soporta la reproducción de video HTML5.
                    </video>
                  </div>

                  <div className="p-5 space-y-2 border-t border-gold-500/25 bg-charcoal-900/75">
                    <div className="flex items-center gap-2.5 text-gold-400">
                      <ShieldCheck className="w-5 h-5 shrink-0" />
                      <span className="text-xs uppercase tracking-wider font-bold">
                        Enfoque Prioritario · Mujeres Cabeza de Hogar
                      </span>
                    </div>
                    <p className="font-serif italic text-sm sm:text-base text-cream-50 leading-snug">
                      &ldquo;Promovemos la igualdad de oportunidades, la prevención de violencias y la generación de ingresos con dignidad.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 3-Column Institutional Strip Below Hero Split */}
            <div className="mt-12 pt-8 border-t border-gold-500/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 tabular-nums">
                  12 Áreas
                </p>
                <p className="text-sm text-cream-50/80 mt-0.5">
                  Empoderamiento Integral (Art. 5°)
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-terracotta-400 tabular-nums">
                  25 Facultades
                </p>
                <p className="text-sm text-cream-50/80 mt-0.5">
                  Respaldo Estatutario Completo (Art. 6°)
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-cream-200 tabular-nums">
                  100%
                </p>
                <p className="text-sm text-cream-50/80 mt-0.5">
                  Inclusión, Trazabilidad y Transparencia
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 2B. SECCIÓN INAUGURACIÓN ==================== */}
        <section
          id="inauguracion"
          className="py-20 md:py-24 bg-cream-50 text-charcoal-900 border-y border-gold-500/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-3xl space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-700">
                  Memoria Fotográfica · 16 de Octubre de 2026
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 leading-tight text-balance">
                  Inauguración de{' '}
                  <span className="italic text-terracotta-700 font-normal">
                    Mujeres de Gloria
                  </span>
                </h2>
                <p className="text-charcoal-700 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Celebramos el inicio oficial de nuestra labor comunitaria con corte de cinta, acompañamiento de vecinos y aliados, muestra de emprendimientos, artesanías y camisetas institucionales en dorado, negro y palo de rosa.
                </p>
              </div>

              {/* Interactive Segmented Filter Controls */}
              <div
                className="flex flex-wrap gap-1.5 p-1 bg-cream-200/70 rounded-xl self-start lg:self-end"
                role="tablist"
                aria-label="Filtrar láminas de inauguración"
              >
                {(
                  [
                    { id: 'todas', label: 'Todas (10)' },
                    { id: 'corte-cinta', label: 'Corte de Cinta' },
                    { id: 'muestra-decoracion', label: 'Muestra y Decoración' },
                    { id: 'comunidad-equipo', label: 'Comunidad y Equipo' },
                  ] as const
                ).map((tab) => {
                  const active = inaugurationFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setInaugurationFilter(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-charcoal-900 text-gold-400 shadow-sm'
                          : 'text-charcoal-900 hover:bg-cream-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3 Featured Inauguration Documentary Photographs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {FEATURED_INAUGURATION_MOMENTS.map((moment) => (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      photos: INAUGURATION_PHOTOS,
                      index: moment.plateIndex,
                    })
                  }
                  className="group text-left bg-charcoal-900 text-cream-50 rounded-2xl overflow-hidden border border-gold-500/45 hover:border-gold-400 transition-transform hover:-translate-y-0.5 flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-charcoal-800">
                    <ResilientImage
                      src={moment.photoSrc}
                      alt={moment.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      fallback={
                        <ArchivalPlateIllustration
                          category="corte-cinta"
                          plateNumber="DESTACADA"
                        />
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <p className="text-xs font-medium text-gold-400">
                      {moment.categoryLabel} · {moment.dateLabel}
                    </p>
                    <h3 className="font-serif text-lg font-bold text-cream-50 group-hover:text-gold-400 transition-colors leading-snug">
                      {moment.title}
                    </h3>
                    <p className="text-xs text-cream-200/80 leading-relaxed">
                      {moment.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* 13 Archival Plates Index Grid */}
            <div className="pt-6 border-t border-cream-200">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal-700 mb-5">
                Archivo Completo de la Jornada ({filteredInauguration.length} láminas)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {filteredInauguration.map((photo) => {
                  const fullIndex = INAUGURATION_PHOTOS.findIndex(
                    (p) => p.id === photo.id,
                  );
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          photos: INAUGURATION_PHOTOS,
                          index: fullIndex,
                        })
                      }
                      className="group text-left bg-charcoal-800 text-cream-50 rounded-xl overflow-hidden border border-gold-500/35 hover:border-gold-400 transition-transform hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
                    >
                      <div className="aspect-[4/4.3] w-full bg-charcoal-900 overflow-hidden">
                        <ResilientImage
                          src={photo.photoSrc}
                          alt={`${photo.title} (${photo.file})`}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          fallback={
                            <ArchivalPlateIllustration
                              category={photo.category}
                              plateNumber={photo.plateNumber}
                            />
                          }
                        />
                      </div>
                      <div className="p-4 space-y-1.5 border-t border-gold-500/20 w-full">
                        <p className="text-[11px] font-medium text-terracotta-400">
                          {photo.categoryLabel} · {photo.dateLabel}
                        </p>
                        <h3 className="font-serif text-sm font-bold text-cream-50 leading-snug group-hover:text-gold-400 transition-colors">
                          {photo.title}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 3. MISIÓN, VISIÓN Y OBJETO SOCIAL (ARTÍCULO 5°) ==================== */}
        <section
          id="objeto-social"
          className="py-20 md:py-24 bg-charcoal-800 border-b border-gold-500/25"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Bloque Misión y Visión */}
            <div id="mision-vision" className="scroll-mt-24 mb-16">
              <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">
                  Identidad y Propósito Institucional
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 text-balance">
                  Misión y Visión
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                <article className="bg-charcoal-900 rounded-2xl border border-gold-500/40 p-7 sm:p-9 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                      Nuestro Propósito
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream-50">
                      Misión
                    </h3>
                    <p className="text-sm sm:text-base text-cream-50/90 leading-relaxed pt-2 border-t border-gold-500/20">
                      Promover el desarrollo integral, el empoderamiento de las mujeres mediante programas de formación, acompañamiento, emprendimiento, generando oportunidades que mejoren su calidad de vida y contribuyan a la transformación de sus familias y comunidades.
                    </p>
                  </div>
                  <p className="text-xs font-serif italic text-terracotta-400">
                    Formación · Acompañamiento · Emprendimiento
                  </p>
                </article>

                <article className="bg-cream-50 text-charcoal-900 rounded-2xl border border-gold-500/55 p-7 sm:p-9 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-700">
                      Nuestro Horizonte
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900">
                      Visión
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-800 leading-relaxed pt-2 border-t border-cream-200">
                      Ser una fundación reconocida a nivel nacional e internacional en la transformación y el fortalecimiento de las mujeres, sus familias y comunidades. Impulsando su desarrollo espiritual, social y económico, para construir juntos una mejor vida.
                    </p>
                  </div>
                  <p className="text-xs font-serif italic text-terracotta-700">
                    Desarrollo espiritual · Social · Económico
                  </p>
                </article>
              </div>
            </div>

            <div className="max-w-3xl mx-auto text-center mb-14 space-y-3 pt-4 border-t border-gold-500/20">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-400 pt-8">
                <ScrollText className="w-4 h-4" />
                <span>Marco Estatutario · Artículo 5°</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 text-balance">
                Objeto Social General
              </h2>
              <p className="text-cream-50/80 text-sm sm:text-base max-w-2xl mx-auto">
                Nuestro propósito fundacional guía cada proyecto, alianza y acción comunitaria en el territorio.
              </p>
            </div>

            {/* Broadsheet Declaration Card */}
            <div className="bg-cream-50 text-charcoal-900 rounded-2xl p-8 sm:p-12 shadow-xl border border-gold-500/50 mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-700">
                    Artículo 5° Estatutario
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900 leading-snug">
                    Mejoramiento de la calidad de vida, dignidad y bienestar integral
                  </h3>
                  <div className="pt-4 border-t border-cream-200 space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700 flex items-center gap-1.5">
                      <Users className="w-4 h-4" />
                      <span>Población Prioritaria</span>
                    </p>
                    <p className="text-xs text-charcoal-700 leading-relaxed">
                      Mujeres cabeza de hogar, mujeres en situación de vulnerabilidad, víctimas de violencias, pobreza, discriminación o exclusión social y laboral, así como sus familias y entornos comunitarios.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-5 lg:border-l lg:border-cream-200 lg:pl-8">
                  <p className="text-base sm:text-lg leading-relaxed font-serif text-charcoal-900">
                    &ldquo;La Fundación tiene por objeto contribuir al mejoramiento de la calidad de vida, dignidad, autonomía y bienestar integral de las mujeres, especialmente mujeres cabeza de hogar, mujeres en situación de vulnerabilidad, víctimas de violencias, pobreza, discriminación o exclusión social y laboral, así como de sus familias y entornos comunitarios.&rdquo;
                  </p>
                  <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
                    Promoverá el empoderamiento{' '}
                    <strong>
                      social, económico, cultural, jurídico, educativo, espiritual,
                      tecnológico, gastronómico, salud, deportivo, artístico y ciudadano
                    </strong>
                    , la igualdad de oportunidades, la prevención de las violencias basadas en género, el emprendimiento, la generación de ingresos, la inclusión y el desarrollo humano sostenible, a través de la construcción, formulación e implementación de proyectos.
                  </p>

                  <div className="pt-4 border-t border-cream-200 flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-600 uppercase tracking-wider shrink-0">
                      <Shield className="w-4 h-4" />
                      <span>Principio de No Discriminación:</span>
                    </span>
                    <p className="text-xs text-charcoal-700">
                      Actuamos sin discriminación alguna por{' '}
                      <strong>
                        edad, origen, condición económica o social, discapacidad,
                        creencias o filiación política
                      </strong>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Documentary Figure */}
            <figure className="mb-16">
              <div className="rounded-2xl overflow-hidden border border-gold-500/35 aspect-[16/8] bg-charcoal-900">
                <ResilientImage
                  src={SITE_IMAGES.objetoSocial}
                  alt="Familias, vecinas e integrantes reunidas en la inauguración de Fundación Mujeres de Gloria"
                  className="w-full h-full object-cover object-top"
                  fallback={
                    <div className="w-full h-full flex items-center justify-center p-8 text-center">
                      <p className="font-serif italic text-cream-200">
                        Encuentro comunitario de empoderamiento integral · Fundación Mujeres de Gloria
                      </p>
                    </div>
                  }
                />
              </div>
              <figcaption className="text-xs font-serif italic text-cream-200/75 mt-3">
                Fig. 1 — Mujeres, familias y líderes comunitarios unidos en torno al propósito integral de la Fundación Mujeres de Gloria.
              </figcaption>
            </figure>

            {/* 12 Empowerment Dimensions */}
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream-50">
                  12 Dimensiones de Empoderamiento Integral
                </h3>
                <p className="text-sm text-cream-200/80 mt-2">
                  Abordamos el desarrollo humano desde todas las facetas que fortalecen la autonomía de la mujer y su entorno.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {EMPOWERMENT_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.num}
                    className="bg-cream-50 text-charcoal-900 hover:bg-cream-100 p-5 rounded-xl border border-gold-500/35 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                        dim.tone === 'rose'
                          ? 'bg-cream-200 text-terracotta-700'
                          : 'bg-gold-100 text-gold-600'
                      }`}
                    >
                      <DimensionIcon name={dim.iconName} />
                    </div>
                    <h4 className="font-serif font-bold text-charcoal-900 text-base tabular-nums">
                      {dim.num}. {dim.title}
                    </h4>
                    <p className="text-xs text-charcoal-700 mt-1 leading-relaxed">
                      {dim.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 4. PROGRAMAS Y LÍNEAS DE ACCIÓN (ARTÍCULO 6°) ==================== */}
        <section id="programas" className="py-20 md:py-28 bg-charcoal-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">
                  Ejecución del Objeto Social
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 text-balance">
                  Nuestras 6 Líneas de Acción
                </h2>
              </div>
              <p className="text-cream-50/80 text-sm sm:text-base max-w-md leading-relaxed">
                Operativizamos nuestras facultades estatutarias (Artículo 6°) a través de programas integrales. Selecciona cada línea para ver su alcance y vincularte.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {ACTION_PROGRAMS.map((program) => (
                <article
                  key={program.key}
                  className="bg-cream-50 text-charcoal-900 rounded-2xl overflow-hidden border border-gold-500/40 shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-charcoal-800">
                      {program.coverPhotoSrc ? (
                        <ResilientImage
                          src={program.coverPhotoSrc}
                          alt={program.title}
                          className={`w-full h-full object-cover ${
                            program.key === 'emprendimiento'
                              ? 'object-center'
                              : 'object-top'
                          }`}
                          fallback={<ProgramHeaderArtwork programKey={program.key} />}
                        />
                      ) : (
                        <ProgramHeaderArtwork programKey={program.key} />
                      )}
                    </div>
                    <div className="p-6 pb-4 space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
                        {program.articleRef}
                      </p>
                      <h3 className="font-serif text-xl font-bold text-charcoal-900 leading-snug">
                        {program.title}
                      </h3>
                      <p className="text-charcoal-700 text-sm leading-relaxed">
                        {program.shortDesc}
                      </p>
                      {program.galleryPhotos && program.galleryPhotos.length > 0 && (
                        <div className="pt-2">
                          <div className="grid grid-cols-3 gap-2">
                            {program.galleryPhotos.map((photo, idx) => (
                              <button
                                key={photo.id}
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    photos: program.galleryPhotos ?? ENTREPRENEURSHIP_PHOTOS,
                                    index: idx,
                                  })
                                }
                                title={photo.title}
                                className="group aspect-square rounded-lg overflow-hidden border border-gold-500/45 bg-charcoal-900 cursor-pointer"
                              >
                                <ResilientImage
                                  src={photo.photoSrc}
                                  alt={photo.title}
                                  className={`w-full h-full object-cover ${
                                    photo.category === 'taller-artesania'
                                      ? 'object-center'
                                      : 'object-top'
                                  } group-hover:scale-105 transition-transform duration-300`}
                                  fallback={
                                    <ArchivalPlateIllustration
                                      category="muestra-decoracion"
                                      plateNumber={photo.plateNumber}
                                    />
                                  }
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 flex items-center justify-between gap-3 border-t border-cream-200">
                    <span className="text-xs font-semibold text-charcoal-700 truncate">
                      {program.footerTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveProgram(program)}
                      className="px-4 py-2 rounded-lg bg-charcoal-900 hover:bg-gold-500 text-gold-400 hover:text-charcoal-900 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Ver detalle</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== 4B. EMPRENDIMIENTO Y UNIDADES PRODUCTIVAS ==================== */}
        <section
          id="emprendimiento"
          className="py-20 md:py-24 bg-cream-50 text-charcoal-900 border-t border-gold-500/40"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-700">
                  Artículo 6° · Numerales 2, 3, 8 y 12 · Autonomía Económica
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal-900 leading-tight text-balance">
                  Emprendimiento,{' '}
                  <span className="italic text-terracotta-700 font-normal">
                    Estampado Textil
                  </span>{' '}
                  y Formación Productiva
                </h2>
                <p className="text-charcoal-700 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Acompañamos a las mujeres en la creación y fortalecimiento de sus propias unidades productivas —como nuestro taller de estampado textil, tejido en crochet y pintura artesanal—, combinando capacitación práctica, liderazgo y acompañamiento espiritual y comunitario.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const empProgram = ACTION_PROGRAMS.find((p) => p.key === 'emprendimiento');
                  if (empProgram) setActiveProgram(empProgram);
                }}
                className="px-5 py-3 rounded-lg bg-charcoal-900 hover:bg-terracotta-700 text-gold-400 hover:text-cream-50 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer self-start lg:self-end shrink-0 whitespace-nowrap"
              >
                <span>Vincularme a Emprendimiento</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* 6 Workshop Process Cards (Sublimation + Craft Materials + Crochet) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {ENTREPRENEURSHIP_PHOTOS.slice(0, 6).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      photos: ENTREPRENEURSHIP_PHOTOS,
                      index: idx,
                    })
                  }
                  className="group text-left bg-charcoal-900 text-cream-50 rounded-2xl overflow-hidden border border-gold-500/45 hover:border-gold-400 transition-transform hover:-translate-y-0.5 flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/4.5] w-full overflow-hidden relative bg-charcoal-800">
                    <ResilientImage
                      src={item.photoSrc}
                      alt={item.title}
                      className={`w-full h-full object-cover ${
                        item.category === 'taller-artesania'
                          ? 'object-center'
                          : 'object-top'
                      } group-hover:scale-105 transition-transform duration-300`}
                      fallback={
                        <ArchivalPlateIllustration
                          category="muestra-decoracion"
                          plateNumber={item.plateNumber}
                        />
                      }
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                    />
                  </div>
                  <div className="p-5 space-y-1.5 flex-1">
                    <p className="text-xs font-medium text-gold-400">
                      {item.plateNumber} · {item.categoryLabel}
                    </p>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-cream-50 group-hover:text-gold-400 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream-200/80 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* 2 Formation & Community Support Documentary Cards */}
            <div className="pt-8 border-t border-cream-200">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal-700 mb-5">
                Formación, Liderazgo y Acompañamiento Integral
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {ENTREPRENEURSHIP_PHOTOS[6] && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        photos: ENTREPRENEURSHIP_PHOTOS,
                        index: 6,
                      })
                    }
                    className="lg:col-span-5 group text-left bg-charcoal-800 text-cream-50 rounded-2xl overflow-hidden border border-gold-500/40 hover:border-gold-400 transition-transform hover:-translate-y-0.5 flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[4/4.6] w-full overflow-hidden bg-charcoal-900">
                      <ResilientImage
                        src={ENTREPRENEURSHIP_PHOTOS[6].photoSrc}
                        alt={ENTREPRENEURSHIP_PHOTOS[6].title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        fallback={
                          <ArchivalPlateIllustration
                            category="comunidad-equipo"
                            plateNumber={ENTREPRENEURSHIP_PHOTOS[6].plateNumber}
                          />
                        }
                      />
                    </div>
                    <div className="p-5 space-y-1.5 flex-1">
                      <p className="text-xs font-medium text-terracotta-400">
                        {ENTREPRENEURSHIP_PHOTOS[6].plateNumber} · {ENTREPRENEURSHIP_PHOTOS[6].categoryLabel}
                      </p>
                      <h3 className="font-serif text-lg font-bold text-cream-50 group-hover:text-gold-400 transition-colors leading-snug">
                        {ENTREPRENEURSHIP_PHOTOS[6].title}
                      </h3>
                      <p className="text-xs text-cream-200/80 leading-relaxed">
                        {ENTREPRENEURSHIP_PHOTOS[6].caption}
                      </p>
                    </div>
                  </button>
                )}

                {ENTREPRENEURSHIP_PHOTOS[7] && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        photos: ENTREPRENEURSHIP_PHOTOS,
                        index: 7,
                      })
                    }
                    className="lg:col-span-7 group text-left bg-charcoal-800 text-cream-50 rounded-2xl overflow-hidden border border-gold-500/40 hover:border-gold-400 transition-transform hover:-translate-y-0.5 flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-charcoal-900">
                      <ResilientImage
                        src={ENTREPRENEURSHIP_PHOTOS[7].photoSrc}
                        alt={ENTREPRENEURSHIP_PHOTOS[7].title}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        fallback={
                          <ArchivalPlateIllustration
                            category="comunidad-equipo"
                            plateNumber={ENTREPRENEURSHIP_PHOTOS[7].plateNumber}
                          />
                        }
                      />
                    </div>
                    <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-gold-400">
                          {ENTREPRENEURSHIP_PHOTOS[7].plateNumber} · {ENTREPRENEURSHIP_PHOTOS[7].categoryLabel}
                        </p>
                        <h3 className="font-serif text-xl font-bold text-cream-50 group-hover:text-gold-400 transition-colors leading-snug">
                          {ENTREPRENEURSHIP_PHOTOS[7].title}
                        </h3>
                        <p className="text-xs sm:text-sm text-cream-200/85 leading-relaxed">
                          {ENTREPRENEURSHIP_PHOTOS[7].caption}
                        </p>
                      </div>
                      <p className="text-xs font-serif italic text-terracotta-400 pt-2 border-t border-gold-500/20">
                        Registro visual · {ENTREPRENEURSHIP_PHOTOS[7].locationNote}
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 5. EXPLORADOR INTERACTIVO DE ESTATUTOS (ARTÍCULO 6°) ==================== */}
        <section
          id="estatutos"
          className="py-20 bg-charcoal-800 text-cream-50 border-t border-gold-500/25"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                <BookOpenCheck className="w-4 h-4" />
                <span>Artículo 6° Estatutario</span>
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream-50 text-balance">
                Actividades y Facultades Estatutarias
              </h2>
              <p className="text-cream-200/85 text-sm sm:text-base leading-relaxed">
                Para cumplir con su objeto, la Fundación podrá realizar directamente, mediante terceros o en alianza con entidades públicas o privadas, nacionales o extranjeras, las siguientes 25 facultades, cumpliendo siempre las licencias, habilitaciones y requisitos exigidos por la ley colombiana.
              </p>
            </div>

            <div className="bg-charcoal-900/90 border border-gold-500/30 rounded-2xl p-5 sm:p-6 mb-8 space-y-5">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <div className="relative w-full md:w-96">
                  <Search className="w-4 h-4 text-terracotta-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={statuteSearch}
                    onChange={(e) => setStatuteSearch(e.target.value)}
                    placeholder="Buscar numeral o palabra clave (ej. becas, DIAN)..."
                    aria-label="Buscar numeral o palabra clave en estatutos"
                    className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-charcoal-800 border border-gold-500/30 text-sm text-cream-50 placeholder-cream-50/45 focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div className="text-xs text-cream-200 font-medium tabular-nums">
                  Mostrando{' '}
                  <span className="font-bold text-gold-400">
                    {filteredStatutes.length}
                  </span>{' '}
                  de 25 numerales estatutarios
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'todas', label: 'Todas (25)' },
                    {
                      id: 'programas',
                      label: 'Programas y Atención (1, 2, 4, 5, 6, 7)',
                    },
                    {
                      id: 'emprendimiento',
                      label: 'Emprendimiento y Gestión (3, 8, 12, 13, 14, 15)',
                    },
                    {
                      id: 'alianzas',
                      label: 'Alianzas y Contratación (9–11, 16–19, 24)',
                    },
                    {
                      id: 'gobernanza',
                      label: 'Gobernanza y Transparencia (20–23, 25)',
                    },
                  ] as const
                ).map((cat) => {
                  const active = statuteCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setStatuteCategory(cat.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-gold-500 text-charcoal-900'
                          : 'bg-charcoal-800 text-cream-200 hover:bg-cream-200 hover:text-charcoal-900 border border-terracotta-400/25'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-1">
              {filteredStatutes.length === 0 ? (
                <div className="col-span-full text-center py-10 bg-charcoal-900/60 rounded-xl border border-gold-500/25 space-y-3">
                  <p className="text-sm text-cream-100">
                    No se encontraron numerales con ese criterio de búsqueda.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatuteCategory('todas');
                      setStatuteSearch('');
                    }}
                    className="px-4 py-2 rounded-lg bg-gold-500 text-charcoal-900 text-xs font-bold cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                </div>
              ) : (
                filteredStatutes.map((item) => (
                  <div
                    key={item.num}
                    className="bg-sage-700/60 hover:bg-sage-700/90 border border-sage-500/30 rounded-xl p-5 transition-colors flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-serif font-bold text-gold-400 tabular-nums">
                        Numeral {item.num}°
                      </span>
                      <span className="text-cream-200/75 font-medium">
                        {item.catLabel}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-cream-100/95 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="mt-10 bg-cream-50 text-charcoal-900 border border-gold-500/60 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-charcoal-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
                    Compromiso Ético y Legal · Art. 6.11 y 6.23
                  </p>
                  <h3 className="font-serif text-xl font-bold text-charcoal-900">
                    Trazabilidad, Ética y Prevención de Riesgos
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed max-w-3xl">
                    Implementamos políticas estrictas de transparencia, ética, prevención de corrupción, lavado de activos y financiación del terrorismo (LA/FT), protección de datos personales (Habeas Data), seguridad y salud en el trabajo, gestión documental y prevención del acoso, garantizando la trazabilidad y rendición de cuentas de cada recurso recibido.
                  </p>
                </div>
              </div>
              <a
                href="#alianzas"
                className="px-5 py-3 rounded-lg bg-charcoal-900 hover:bg-terracotta-700 text-gold-400 hover:text-cream-50 font-bold text-xs uppercase tracking-wider shrink-0 transition-colors whitespace-nowrap"
              >
                Solicitar Informe / Dossier
              </a>
            </div>
          </div>
        </section>

        {/* ==================== 6. COOPERACIÓN, ALIANZAS Y CONTACTO (ART. 6.9 - 6.12) ==================== */}
        <section
          id="alianzas"
          className="py-20 md:py-24 bg-charcoal-900 border-t border-gold-500/25"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <figure className="mb-14">
              <div className="rounded-2xl overflow-hidden border border-gold-500/35 aspect-[16/8] bg-charcoal-800">
                <ResilientImage
                  src={SITE_IMAGES.alianzasCooperacion}
                  alt="Líderes y aliados institucionales en el salón principal de Fundación Mujeres de Gloria"
                  className="w-full h-full object-cover object-top"
                  fallback={
                    <div className="w-full h-full flex items-center justify-center p-8 text-center">
                      <p className="font-serif italic text-cream-200">
                        Articulación institucional y cooperación · Fundación Mujeres de Gloria
                      </p>
                    </div>
                  }
                />
              </div>
              <figcaption className="text-xs font-serif italic text-cream-200/75 mt-3">
                Fig. 2 — Líderes y aliados acompañando el inicio de proyectos de cooperación y desarrollo humano sostenible.
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta-400">
                  Art. 6.9 · 6.10 · 6.11 · 6.12
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream-50 leading-tight text-balance">
                  Alianzas Institucionales, Cooperación y Participación
                </h2>
                <p className="text-cream-50/80 text-sm sm:text-base leading-relaxed">
                  Articulamos esfuerzos con personas naturales, empresas, universidades, ONG, organismos de cooperación internacional y entidades estatales de orden nacional, departamental y municipal.
                </p>

                <div className="space-y-4">
                  <div className="bg-charcoal-800 p-5 rounded-xl border border-gold-500/25 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cream-200 text-charcoal-900 flex items-center justify-center shrink-0 mt-0.5">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-cream-50 text-sm">
                        Contratación Pública y Convenios (Art. 6.9 y 6.10)
                      </h3>
                      <p className="text-xs text-cream-200/80 mt-1 leading-relaxed">
                        Capacidad estatutaria para celebrar convenios interadministrativos, participar en licitaciones, convocatorias, consorcios, uniones temporales y acuerdos de cooperación.
                      </p>
                    </div>
                  </div>

                  <div className="bg-charcoal-800 p-5 rounded-xl border border-gold-500/25 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-terracotta-500 text-charcoal-900 flex items-center justify-center shrink-0 mt-0.5">
                      <FileCheck2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-cream-50 text-sm">
                        Subvenciones y Donaciones con Destinación Específica (Art. 6.11)
                      </h3>
                      <p className="text-xs text-cream-200/80 mt-1 leading-relaxed">
                        Administración rigurosa de aportes, legados, patrocinios y cooperación internacional, respetando fielmente la destinación asignada por el aportante.
                      </p>
                    </div>
                  </div>

                  <div className="bg-charcoal-800 p-5 rounded-xl border border-gold-500/25 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold-500 text-charcoal-900 flex items-center justify-center shrink-0 mt-0.5">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-cream-50 text-sm">
                        Ferias, Eventos y Economía Solidaria (Art. 6.12)
                      </h3>
                      <p className="text-xs text-cream-200/80 mt-1 leading-relaxed">
                        Organización de bazares, eventos de recaudo autorizados y comercialización de bienes/servicios cuyos excedentes se reinvierten íntegramente en el objeto social.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 space-y-2.5 text-sm text-cream-200/85 border-t border-gold-500/20">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>contacto@fundacionmujeresdegloria.org</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                    <span className="tabular-nums">+57 (604) 444-8920 · Línea de Atención</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                    <span>Medellín, Antioquia · Cobertura Nacional</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-cream-50 text-charcoal-900 rounded-2xl p-6 sm:p-10 shadow-xl border border-gold-500/50">
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-terracotta-700">
                    Canal Directo de Atención
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-charcoal-900 mt-1">
                    ¿Cómo deseas vincularte hoy?
                  </h3>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 bg-cream-200/80 rounded-xl mb-7"
                  role="tablist"
                >
                  {(
                    [
                      {
                        id: 'orientacion',
                        label: 'Orientación / Inscripción',
                      },
                      {
                        id: 'convenios',
                        label: 'Alianzas y Convenios',
                      },
                      {
                        id: 'voluntariado',
                        label: 'Voluntariado / Contacto',
                      },
                    ] as const
                  ).map((tab) => {
                    const active = contactTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleTabSwitch(tab.id)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-charcoal-900 text-gold-400 shadow-sm'
                            : 'text-charcoal-900 hover:bg-cream-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {!contactSubmitted ? (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="c-name"
                          className="block text-xs font-bold text-charcoal-900 mb-1.5"
                        >
                          {contactTab === 'convenios'
                            ? 'Nombre del Representante o Entidad *'
                            : 'Nombre completo *'}
                        </label>
                        <input
                          type="text"
                          id="c-name"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Ej. María Camila Salazar"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-terracotta-400/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="c-email"
                          className="block text-xs font-bold text-charcoal-900 mb-1.5"
                        >
                          Correo electrónico *
                        </label>
                        <input
                          type="email"
                          id="c-email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="correo@ejemplo.com"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-terracotta-400/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="c-phone"
                          className="block text-xs font-bold text-charcoal-900 mb-1.5"
                        >
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="c-phone"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="Ej. +57 300 123 4567"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-terracotta-400/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="c-specialty"
                          className="block text-xs font-bold text-charcoal-900 mb-1.5"
                        >
                          {contactTab === 'orientacion'
                            ? 'Línea de atención o programa'
                            : contactTab === 'convenios'
                              ? 'Modalidad de articulación (Art. 6.9 - 6.11)'
                              : 'Área de participación'}
                        </label>
                        <select
                          id="c-specialty"
                          value={contactSpecialty}
                          onChange={(e) => setContactSpecialty(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-terracotta-400/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600"
                        >
                          {contactTab === 'orientacion' && (
                            <>
                              <option value="Orientación Jurídica, Psicosocial o Espiritual">
                                Orientación Jurídica, Psicosocial o Espiritual
                              </option>
                              <option value="Prevención y Atención de Violencias">
                                Prevención y Atención de Violencias (Art. 6.5)
                              </option>
                              <option value="Cursos, Diplomados y Formación">
                                Cursos, Diplomados y Formación (Art. 6.2)
                              </option>
                              <option value="Emprendimiento y Economía Solidaria">
                                Emprendimiento y Economía Solidaria (Art. 6.3)
                              </option>
                              <option value="Becas, Seguridad Alimentaria y Ayudas">
                                Becas, Seguridad Alimentaria y Ayudas (Art. 6.6)
                              </option>
                            </>
                          )}
                          {contactTab === 'convenios' && (
                            <>
                              <option value="Convenio Interadministrativo / Entidad Pública">
                                Convenio Interadministrativo / Entidad Pública
                              </option>
                              <option value="Licitación, Consorcio o Unión Temporal">
                                Licitación, Consorcio o Unión Temporal (Art. 6.10)
                              </option>
                              <option value="Cooperación Internacional / ONG / Universidad">
                                Cooperación Internacional / ONG / Universidad
                              </option>
                              <option value="Patrocinio o Donación Empresarial">
                                Patrocinio o Donación Empresarial con Destinación Específica
                              </option>
                            </>
                          )}
                          {contactTab === 'voluntariado' && (
                            <>
                              <option value="Voluntariado Profesional (Jurídico/Psicosocial)">
                                Voluntariado Profesional (Jurídico / Psicosocial)
                              </option>
                              <option value="Facilitación de Talleres y Oficios">
                                Facilitación de Talleres, Arte o Tecnología
                              </option>
                              <option value="Apoyo en Ferias y Logística Humanitaria">
                                Apoyo en Ferias y Logística Humanitaria
                              </option>
                              <option value="Consulta General">
                                Otra consulta general
                              </option>
                            </>
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="c-message"
                        className="block text-xs font-bold text-charcoal-900 mb-1.5"
                      >
                        Detalles de tu solicitud o propuesta *
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Cuéntanos tu situación, municipio de residencia o propuesta institucional..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-terracotta-400/50 text-charcoal-900 text-sm focus:outline-none focus:border-gold-600"
                      />
                    </div>

                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        id="habeas-data"
                        required
                        checked={contactConsent}
                        onChange={(e) => setContactConsent(e.target.checked)}
                        className="mt-1 rounded border-terracotta-400 text-charcoal-900 focus:ring-gold-500"
                      />
                      <label
                        htmlFor="habeas-data"
                        className="text-xs text-charcoal-700 leading-snug"
                      >
                        Autorizo el tratamiento de mis datos personales por parte de{' '}
                        <strong>Fundación Mujeres de Gloria</strong> conforme a la Ley 1581 de 2012 y su política estatutaria de protección de datos personales (Art. 6.23).
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-gold-400 font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer border border-gold-500/40"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {contactTab === 'orientacion'
                          ? 'Enviar solicitud de orientación'
                          : contactTab === 'convenios'
                            ? 'Proponer alianza o convenio'
                            : 'Enviar mensaje de vinculación'}
                      </span>
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-cream-200 text-terracotta-700 flex items-center justify-center mx-auto border border-gold-500/50">
                      <CheckCircle className="w-9 h-9" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-charcoal-900">
                      ¡Solicitud recibida con éxito!
                    </h3>
                    <p className="text-sm text-charcoal-700 max-w-md mx-auto">
                      Gracias, <strong>{contactName}</strong>. Hemos registrado tu comunicación en <strong>{contactSpecialty}</strong> bajo nuestros protocolos de confidencialidad y gestión documental.
                    </p>
                    <button
                      type="button"
                      onClick={resetContactForm}
                      className="px-6 py-2.5 rounded-lg bg-charcoal-900 text-gold-400 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Realizar otra consulta
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 7. FOOTER INSTITUCIONAL ==================== */}
      <footer className="bg-charcoal-900 text-cream-200 pt-16 pb-10 border-t border-gold-500/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold-500/20">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full bg-cream-50 p-1.5 flex items-center justify-center border-2 border-gold-500 shrink-0">
                  <LogoEmblem variant="compact" />
                </div>
                <div>
                  <span className="font-serif text-xl font-bold text-cream-50 block leading-none">
                    Fundación Mujeres de Gloria
                  </span>
                  <span className="text-xs italic text-terracotta-400 font-serif block mt-1">
                    &ldquo;Poder que transforma vidas&rdquo;
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed">
                <strong>Objeto Social (Art. 5°):</strong> Contribuimos al mejoramiento de la calidad de vida, dignidad, autonomía y bienestar integral de las mujeres—especialmente mujeres cabeza de hogar, en situación de vulnerabilidad y víctimas de violencias—así como de sus familias y entornos comunitarios, sin discriminación alguna.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-serif text-base font-bold text-gold-400">
                Marco Estatutario
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-cream-200/80">
                <li>
                  <a href="#inauguracion" className="hover:text-terracotta-400 transition-colors">
                    Inauguración · 16 de Octubre de 2026
                  </a>
                </li>
                <li>
                  <a href="#mision-vision" className="hover:text-terracotta-400 transition-colors">
                    Misión y Visión Institucional
                  </a>
                </li>
                <li>
                  <a href="#objeto-social" className="hover:text-terracotta-400 transition-colors">
                    Artículo 5° · Objeto Social General
                  </a>
                </li>
                <li>
                  <a href="#objeto-social" className="hover:text-terracotta-400 transition-colors">
                    12 Dimensiones de Empoderamiento
                  </a>
                </li>
                <li>
                  <a href="#programas" className="hover:text-terracotta-400 transition-colors">
                    6 Líneas de Acción Programática
                  </a>
                </li>
                <li>
                  <a href="#emprendimiento" className="hover:text-terracotta-400 transition-colors">
                    Emprendimiento y Unidades Productivas
                  </a>
                </li>
                <li>
                  <a href="#estatutos" className="hover:text-terracotta-400 transition-colors">
                    Artículo 6° · 25 Facultades Estatutarias
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-serif text-base font-bold text-gold-400">
                Transparencia y Cumplimiento
              </h4>
              <ul className="space-y-2 text-xs text-cream-200/80 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-400 shrink-0 mt-0.5" />
                  <span>
                    Sin distribución de excedentes: reinversión íntegra en los fines fundacionales (Art. 6.12 y 6.25).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-400 shrink-0 mt-0.5" />
                  <span>
                    Políticas activas de ética, prevención de corrupción, LA/FT y protección de datos personales (Art. 6.23).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-400 shrink-0 mt-0.5" />
                  <span>
                    Servicios reservados prestados exclusivamente por profesionales e instituciones legalmente habilitadas (Art. 6.4).
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-200/60">
            <p>© 2026 Fundación Mujeres de Gloria. Todos los derechos reservados.</p>
            <p className="text-center md:text-right">
              Entidad sujeta a inspección, vigilancia y control conforme a la legislación colombiana vigente.
            </p>
          </div>
        </div>
      </footer>

      {/* ==================== MODALES INTERACTIVOS ==================== */}
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
      <ProgramModal
        program={activeProgram}
        onClose={() => setActiveProgram(null)}
        onOpenGalleryPhoto={(photos, index) => {
          setActiveProgram(null);
          setLightboxState({ photos, index });
        }}
      />
      <InaugurationLightbox
        photos={lightboxState?.photos ?? INAUGURATION_PHOTOS}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onSelectIndex={(idx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: idx } : null))
        }
      />
    </div>
  );
}
