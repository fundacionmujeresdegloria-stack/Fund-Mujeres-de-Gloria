import { useEffect, useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Lock,
  Sparkles,
  X,
  Check,
} from 'lucide-react';
import type { GalleryPhotoItem, InaugurationCategory, ProgramItem } from '../data/foundationData';
import { ArchivalPlateIllustration, ResilientImage } from './InstitutionalVisuals';

function formatCOP(val: number): string {
  return new Intl.NumberFormat('es-CO').format(val);
}

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DONATION_PRESETS = [50000, 100000, 250000, 500000];

const DONATION_DESTINATIONS = [
  {
    value: 'Seguridad alimentaria y ayudas humanitarias',
    label: 'Seguridad alimentaria y ayudas humanitarias (Art. 6.6 y 6.7)',
  },
  {
    value: 'Becas y formación para el trabajo',
    label: 'Becas y formación para el trabajo (Art. 6.2 y 6.6)',
  },
  {
    value: 'Emprendimiento productivo y economía solidaria',
    label: 'Emprendimiento productivo y economía solidaria (Art. 6.3)',
  },
  {
    value: 'Atención psicosocial, jurídica y espiritual',
    label: 'Atención psicosocial, jurídica y espiritual (Art. 6.4 y 6.5)',
  },
];

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [freq, setFreq] = useState<'mensual' | 'unica'>('mensual');
  const [amount, setAmount] = useState<number>(100000);
  const [customInput, setCustomInput] = useState<string>('100000');
  const [destination, setDestination] = useState<string>(DONATION_DESTINATIONS[0].value);
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  const formatted = formatCOP(amount);
  const freqLabel = freq === 'mensual' ? 'aporte mensual' : 'donación única';

  const handleCustomChange = (val: string) => {
    setCustomInput(val);
    const parsed = parseInt(val, 10);
    setAmount(!Number.isNaN(parsed) && parsed > 0 ? parsed : 20000);
  };

  const handlePresetClick = (preset: number) => {
    setAmount(preset);
    setCustomInput(String(preset));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
    >
      <div className="bg-cream-50 text-charcoal-900 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-gold-500/70 relative my-8">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar ventana"
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-cream-200/70 hover:bg-terracotta-400/50 text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-gold-600"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-700 mb-1.5">
              Artículo 6.11 · Trazabilidad y Destinación Específica
            </p>
            <h3
              id="donate-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900 mb-2"
            >
              Apoya a Mujeres de Gloria
            </h3>
            <p className="text-sm text-charcoal-700 mb-5 leading-relaxed">
              Respetamos fielmente la destinación específica de tu aporte bajo reglas de trazabilidad y rendición de cuentas.
            </p>

            <div className="grid grid-cols-2 gap-1.5 p-1 bg-cream-200/80 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => setFreq('mensual')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  freq === 'mensual'
                    ? 'bg-charcoal-900 text-gold-400 shadow-sm'
                    : 'text-charcoal-900 hover:bg-cream-100'
                }`}
              >
                Aporte Mensual
              </button>
              <button
                type="button"
                onClick={() => setFreq('unica')}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  freq === 'unica'
                    ? 'bg-charcoal-900 text-gold-400 shadow-sm'
                    : 'text-charcoal-900 hover:bg-cream-100'
                }`}
              >
                Donación Única
              </button>
            </div>

            <div className="mb-5">
              <label
                htmlFor="donation-destination"
                className="block text-xs font-bold text-charcoal-900 mb-1.5"
              >
                Destinación específica de tu aporte (Art. 6.11)
              </label>
              <select
                id="donation-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-xs sm:text-sm font-medium text-charcoal-900 focus:outline-none focus:border-gold-600"
              >
                {DONATION_DESTINATIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <span className="block text-xs font-bold text-charcoal-900 mb-2">
              Selecciona un valor en Pesos Colombianos (COP)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
              {DONATION_PRESETS.map((preset) => {
                const active = amount === preset && customInput === String(preset);
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handlePresetClick(preset)}
                    className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'border-2 border-gold-600 bg-cream-200 text-charcoal-900'
                        : 'border border-terracotta-400/50 bg-white text-charcoal-900 hover:border-gold-600'
                    }`}
                  >
                    ${formatCOP(preset)}
                  </button>
                );
              })}
            </div>

            <div className="relative mb-5">
              <label htmlFor="custom-amount-input" className="sr-only">
                Valor personalizado en pesos colombianos
              </label>
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-700 font-bold text-xs">
                COP $
              </span>
              <input
                type="number"
                id="custom-amount-input"
                value={customInput}
                min={5000}
                step={5000}
                onChange={(e) => handleCustomChange(e.target.value)}
                placeholder="Otro valor en pesos"
                className="w-full pl-16 pr-4 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-sm font-bold text-charcoal-900 tabular-nums focus:outline-none focus:border-gold-600"
              />
            </div>

            <div className="bg-cream-100 border border-gold-500/40 rounded-xl p-4 mb-5 flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-charcoal-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider font-bold text-terracotta-700">
                  Impacto de tu donación
                </p>
                <p className="text-xs text-charcoal-900 font-medium mt-0.5 leading-relaxed tabular-nums">
                  Con ${formatted} COP apoyas directamente la línea de &ldquo;{destination}&rdquo; para mujeres cabeza de hogar, en situación de vulnerabilidad y sus familias.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Nombre o Razón Social"
                aria-label="Nombre o Razón Social"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-xs sm:text-sm focus:outline-none focus:border-gold-600"
              />
              <input
                type="email"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                placeholder="Correo para certificado"
                aria-label="Correo electrónico para certificado"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-xs sm:text-sm focus:outline-none focus:border-gold-600"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-gold-400 font-bold text-xs sm:text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer border border-gold-500/40 tabular-nums"
            >
              <Lock className="w-4 h-4 shrink-0" />
              <span>
                Confirmar {freqLabel} de ${formatted} COP
              </span>
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="w-16 h-16 rounded-full bg-cream-200 text-terracotta-700 flex items-center justify-center mx-auto border border-gold-500">
              <Heart className="w-8 h-8 fill-current" />
            </div>
            <h3 className="font-serif text-3xl font-bold text-charcoal-900">
              {donorName.trim()
                ? `¡Gracias, ${donorName.trim()}!`
                : '¡Gracias por honrar nuestra misión!'}
            </h3>
            <p className="text-sm text-charcoal-700 leading-relaxed max-w-md mx-auto tabular-nums">
              Tu {freqLabel} por ${formatted} COP con destinación específica a &ldquo;{destination}&rdquo; ha sido registrada con éxito.
            </p>
            <div className="bg-cream-100 rounded-xl p-4 text-xs text-charcoal-900 border border-gold-500/40 leading-relaxed">
              Conforme al Artículo 6.11 de nuestros estatutos, tu recurso será ejecutado exclusivamente en la destinación seleccionada con rendición de cuentas transparente.
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="px-8 py-3 rounded-lg bg-charcoal-900 text-gold-400 text-sm font-bold hover:bg-charcoal-800 transition-colors cursor-pointer"
            >
              Volver a Fundación Mujeres de Gloria
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onOpenGalleryPhoto?: (photos: GalleryPhotoItem[], index: number) => void;
}

export function ProgramModal({
  program,
  onClose,
  onOpenGalleryPhoto,
}: ProgramModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setName('');
    setPhone('');
  }, [program]);

  useEffect(() => {
    if (!program) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [program, onClose]);

  if (!program) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
    >
      <div className="bg-cream-50 text-charcoal-900 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-gold-500/70 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles"
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-cream-200/70 hover:bg-terracotta-400/50 text-charcoal-900 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta-700 mb-2">
              {program.fullBadge}
            </p>
            <h3
              id="program-modal-title"
              className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-900 mb-3 pr-8"
            >
              {program.title}
            </h3>
            <p className="text-sm text-charcoal-700 leading-relaxed mb-5">
              {program.fullDesc}
            </p>

            {program.coverPhotoSrc && (
              <div className="mb-5">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenGalleryPhoto && program.galleryPhotos) {
                      const coverIdx = program.galleryPhotos.findIndex(
                        (p) => p.file === 'MANUALIDAD_ROSA.jpeg',
                      );
                      onOpenGalleryPhoto(
                        program.galleryPhotos,
                        coverIdx >= 0 ? coverIdx : 0,
                      );
                    }
                  }}
                  className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gold-500/50 bg-charcoal-900 cursor-pointer block"
                >
                  <ResilientImage
                    src={program.coverPhotoSrc}
                    alt={`${program.title} — muestra artesanal`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    fallback={
                      <ArchivalPlateIllustration
                        category="muestra-decoracion"
                        plateNumber="EMPRENDIMIENTO"
                      />
                    }
                  />
                </button>
              </div>
            )}

            {program.galleryPhotos && program.galleryPhotos.length > 0 && (
              <div className="border-t border-cream-200 pt-4 pb-5 space-y-2.5">
                <h4 className="font-bold text-xs uppercase tracking-wider text-charcoal-900">
                  Evidencia de Talleres Productivos
                </h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {program.galleryPhotos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        if (onOpenGalleryPhoto && program.galleryPhotos) {
                          onOpenGalleryPhoto(program.galleryPhotos, idx);
                        }
                      }}
                      title={photo.title}
                      className="group relative aspect-square rounded-xl overflow-hidden border border-gold-500/45 bg-charcoal-900 cursor-pointer"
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

            <div className="border-t border-cream-200 pt-4 pb-5 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-charcoal-900">
                Actividades Estatutarias Incluidas
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-charcoal-700">
                {program.benefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-cream-200 text-terracotta-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-cream-200">
              <p className="text-xs font-bold text-charcoal-900">
                Solicita orientación o vinculación a esta línea:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre completo"
                  aria-label="Tu nombre completo"
                  className="px-4 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-sm focus:outline-none focus:border-gold-600"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Teléfono / WhatsApp"
                  aria-label="Teléfono o WhatsApp"
                  className="px-4 py-2.5 rounded-xl bg-white border border-terracotta-400/50 text-sm focus:outline-none focus:border-gold-600"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-charcoal-900 hover:bg-charcoal-800 text-gold-400 font-bold text-sm transition-colors cursor-pointer border border-gold-500/40"
              >
                Registrar solicitud de atención
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-cream-200 text-terracotta-700 flex items-center justify-center mx-auto border border-gold-500/50">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-charcoal-900">
              ¡Solicitud registrada!
            </h4>
            <p className="text-sm text-charcoal-700 max-w-md mx-auto">
              El equipo social de <strong>Fundación Mujeres de Gloria</strong> se comunicará contigo pronto ({name}) para brindarte acompañamiento personalizado en la línea <strong>{program.title}</strong>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-lg bg-charcoal-900 text-gold-400 text-xs font-bold cursor-pointer"
            >
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface InaugurationLightboxProps {
  photos: GalleryPhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

function getSafeFallbackCategory(category: string): Exclude<InaugurationCategory, 'todas'> {
  if (category === 'corte-cinta' || category === 'muestra-decoracion' || category === 'comunidad-equipo') {
    return category;
  }
  return 'muestra-decoracion';
}

export function InaugurationLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: InaugurationLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, photos.length, onClose, onSelectIndex]);

  if (activeIndex === null || !photos[activeIndex]) return null;

  const photo = photos[activeIndex];
  const fallbackCategory = getSafeFallbackCategory(photo.category);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div className="bg-charcoal-800 text-cream-50 rounded-2xl max-w-2xl w-full p-5 sm:p-7 shadow-2xl border border-gold-500/60 relative my-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar lámina"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-charcoal-900 hover:bg-terracotta-600 text-gold-400 hover:text-cream-50 border border-gold-500/40 flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-cream-200/80 pr-12">
            <span className="font-semibold text-terracotta-400 uppercase tracking-wider">
              {photo.categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{photo.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-gold-400 font-mono tabular-nums">{photo.file}</span>
          </div>

          <div className="rounded-xl overflow-hidden bg-charcoal-900 border border-gold-500/35 flex items-center justify-center min-h-[280px] max-h-[62vh] mx-auto">
            {photo.photoSrc ? (
              <ResilientImage
                src={photo.photoSrc}
                alt={`${photo.title} (${photo.file})`}
                className="w-full h-full max-h-[62vh] object-contain"
                fallback={
                  <ArchivalPlateIllustration
                    category={fallbackCategory}
                    plateNumber={photo.plateNumber}
                  />
                }
              />
            ) : (
              <ArchivalPlateIllustration
                category={fallbackCategory}
                plateNumber={photo.plateNumber}
              />
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
            <div className="space-y-1">
              <h3 id="lightbox-title" className="font-serif text-xl sm:text-2xl font-bold text-cream-50">
                {photo.plateNumber} — {photo.title}
              </h3>
              <p className="text-xs sm:text-sm text-cream-200/85 leading-relaxed">
                {photo.caption}
              </p>
              <p className="text-xs text-gold-400/90 pt-0.5">
                Registro: {photo.locationNote}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="Lámina anterior"
                className="px-3.5 py-2 rounded-lg bg-charcoal-900 hover:bg-gold-500 text-gold-400 hover:text-charcoal-900 border border-gold-500/40 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
                aria-label="Siguiente lámina"
                className="px-3.5 py-2 rounded-lg bg-charcoal-900 hover:bg-gold-500 text-gold-400 hover:text-charcoal-900 border border-gold-500/40 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
