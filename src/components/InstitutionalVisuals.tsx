import { useState, type ReactNode } from 'react';
import type { InaugurationCategory, ProgramKey } from '../data/foundationData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallback,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface LogoEmblemProps {
  className?: string;
  variant?: 'compact' | 'full';
}

export function LogoEmblem({ className = 'w-full h-full', variant = 'full' }: LogoEmblemProps) {
  if (variant === 'compact') {
    return (
      <svg
        className={className}
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Emblema Fundación Mujeres de Gloria"
      >
        <circle
          cx="110"
          cy="110"
          r="100"
          stroke="#D4A349"
          strokeWidth="2.5"
          strokeDasharray="145 45 190 45"
          strokeLinecap="round"
        />
        <path
          d="M98 135C86 125 82 108 88 94C93 83 103 77 109 67C112 73 116 79 122 83C126 85 128 88 126 91C124 93 125 95 127 97C128 99 126 101 125 102C127 105 128 109 124 111C119 113 112 113 109 118C106 123 106 130 109 136C104 137 100 136 98 135Z"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M106 66C92 64 78 73 72 87C82 81 94 78 104 79C93 83 80 91 71 104C83 96 95 93 104 94C90 100 76 112 73 129C81 116 93 109 102 109C87 118 79 135 86 151C93 163 111 168 128 161C148 153 160 131 156 108C153 126 141 143 122 148C106 153 91 144 92 128"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M108 62C102 52 94 46 86 46C86 55 93 63 105 64Z"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M112 61C110 50 112 41 118 37C123 44 122 54 115 62Z"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M117 64C123 56 132 52 140 55C136 63 127 68 117 67Z"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M119 69C128 66 138 69 143 76C135 80 125 78 118 72Z"
          fill="#D4A349"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <polygon points="139,96 142,100 146,102 142,104 139,108 136,104 132,102 136,100" fill="#E6C175" />
        <polygon points="138,113 140,116 143,118 140,120 138,123 136,120 133,118 136,116" fill="#E6C175" />
        <polygon points="75,56 77,59 80,61 77,63 75,66 73,63 70,61 73,59" fill="#E6C175" />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 300 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fundación Mujeres de Gloria - Poder que transforma vidas"
    >
      <defs>
        <path id="topArcHero" d="M 48,145 A 102,102 0 0,1 252,145" />
        <path id="bottomArcHero" d="M 42,165 A 110,110 0 0,0 258,165" />
        <linearGradient id="goldGradHero" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6C175" />
          <stop offset="50%" stopColor="#D4A349" />
          <stop offset="100%" stopColor="#B3822B" />
        </linearGradient>
      </defs>
      <path d="M 42 108 A 115 115 0 0 0 42 182" stroke="#B3822B" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 258 108 A 115 115 0 0 1 258 182" stroke="#B3822B" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="255" cy="190" r="3" fill="url(#goldGradHero)" stroke="#121011" strokeWidth="0.8" />
      <text
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="21"
        fontWeight="600"
        letterSpacing="6"
        fill="url(#goldGradHero)"
        stroke="#121011"
        strokeWidth="0.6"
      >
        <textPath href="#topArcHero" startOffset="50%" textAnchor="middle">
          FUNDACIÓN
        </textPath>
      </text>
      <g transform="translate(38, 35)">
        <path
          d="M98 135C86 125 82 108 88 94C93 83 103 77 109 67C112 73 116 79 122 83C126 85 128 88 126 91C124 93 125 95 127 97C128 99 126 101 125 102C127 105 128 109 124 111C119 113 112 113 109 118C106 123 106 130 109 136C104 137 100 136 98 135Z"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M106 66C92 64 78 73 72 87C82 81 94 78 104 79C93 83 80 91 71 104C83 96 95 93 104 94C90 100 76 112 73 129C81 116 93 109 102 109C87 118 79 135 86 151C93 163 111 168 128 161C148 153 160 131 156 108C153 126 141 143 122 148C106 153 91 144 92 128"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.2"
        />
        <path
          d="M108 62C102 52 94 46 86 46C86 55 93 63 105 64Z"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.1"
        />
        <path
          d="M112 61C110 50 112 41 118 37C123 44 122 54 115 62Z"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.1"
        />
        <path
          d="M117 64C123 56 132 52 140 55C136 63 127 68 117 67Z"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.1"
        />
        <path
          d="M119 69C128 66 138 69 143 76C135 80 125 78 118 72Z"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="1.1"
        />
        <polygon
          points="139,96 142,100 146,102 142,104 139,108 136,104 132,102 136,100"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="0.6"
        />
        <polygon
          points="138,113 140,116 143,118 140,120 138,123 136,120 133,118 136,116"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="0.6"
        />
        <polygon
          points="75,56 77,59 80,61 77,63 75,66 73,63 70,61 73,59"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="0.6"
        />
        <polygon
          points="103,40 105,43 108,45 105,47 103,50 101,47 98,45 101,43"
          fill="url(#goldGradHero)"
          stroke="#121011"
          strokeWidth="0.6"
        />
      </g>
      <text
        fontFamily="'Playfair Display', Georgia, serif"
        fontStyle="italic"
        fontSize="24"
        fontWeight="700"
        fill="url(#goldGradHero)"
        stroke="#121011"
        strokeWidth="0.6"
      >
        <textPath href="#bottomArcHero" startOffset="50%" textAnchor="middle">
          Mujeres de Gloria
        </textPath>
      </text>
      <path d="M 92 272 Q 150 284 208 272" stroke="#B3822B" strokeWidth="1.8" strokeLinecap="round" />
      <text
        x="150"
        y="304"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="16"
        fill="#121011"
      >
        Poder que transforma vidas
      </text>
    </svg>
  );
}

export function ArchivalPlateIllustration({
  category,
  plateNumber,
}: {
  category: Exclude<InaugurationCategory, 'todas'>;
  plateNumber: string;
}) {
  if (category === 'corte-cinta') {
    return (
      <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`cintaBg-${plateNumber}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1B1718" />
            <stop offset="100%" stopColor="#121011" />
          </linearGradient>
        </defs>
        <rect width="320" height="400" fill={`url(#cintaBg-${plateNumber})`} />
        <rect x="20" y="20" width="280" height="360" rx="14" stroke="#D4A349" strokeOpacity="0.35" strokeWidth="1" fill="none" />
        <path d="M70 320 V150 A90 90 0 0 1 250 150 V320" stroke="#E8C5C5" strokeOpacity="0.25" strokeWidth="1.5" fill="none" />
        <path d="M36 225 Q160 198 284 225" stroke="#C98A8B" strokeWidth="12" strokeLinecap="round" />
        <path d="M36 225 Q160 198 284 225" stroke="#E6C175" strokeWidth="1.5" strokeDasharray="6 6" strokeLinecap="round" />
        <circle cx="160" cy="212" r="24" fill="#121011" stroke="#D4A349" strokeWidth="2" />
        <path d="M148 212 L160 200 L172 212 L160 224 Z" fill="#D4A349" />
        <path d="M160 95 L164 107 L176 111 L164 115 L160 127 L156 115 L144 111 L156 107 Z" fill="#E6C175" fillOpacity="0.85" />
        <text x="160" y="348" textAnchor="middle" fill="#E6C175" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="3">
          {plateNumber.toUpperCase()} · ACTO INAUGURAL
        </text>
      </svg>
    );
  }

  if (category === 'muestra-decoracion') {
    return (
      <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="400" fill="#181315" />
        <rect x="20" y="20" width="280" height="360" rx="14" stroke="#E8C5C5" strokeOpacity="0.3" strokeWidth="1" fill="none" />
        <path d="M68 290 C68 130, 252 130, 252 290" stroke="#D4A349" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <circle cx="88" cy="180" r="18" fill="#D4A349" fillOpacity="0.85" />
        <circle cx="116" cy="138" r="22" fill="#C98A8B" fillOpacity="0.85" />
        <circle cx="160" cy="122" r="24" fill="#2A2224" stroke="#D4A349" strokeWidth="1.5" />
        <circle cx="204" cy="138" r="22" fill="#E6C175" fillOpacity="0.85" />
        <circle cx="232" cy="180" r="18" fill="#C98A8B" fillOpacity="0.75" />
        <rect x="75" y="250" width="170" height="6" rx="3" fill="#D4A349" fillOpacity="0.75" />
        <rect x="95" y="256" width="130" height="52" rx="6" fill="#231D1F" stroke="#D4A349" strokeOpacity="0.4" />
        <text x="160" y="287" textAnchor="middle" fill="#FAF4F4" fontSize="13" fontFamily="Playfair Display, serif" fontStyle="italic">
          Muestra &amp; Artesanías
        </text>
        <text x="160" y="348" textAnchor="middle" fill="#D99E9F" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="3">
          {plateNumber.toUpperCase()} · SALÓN CENTRAL
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="400" fill="#151214" />
      <rect x="20" y="20" width="280" height="360" rx="14" stroke="#D4A349" strokeOpacity="0.32" strokeWidth="1" fill="none" />
      <circle cx="130" cy="182" r="54" stroke="#C98A8B" strokeWidth="1.8" fill="#C98A8B" fillOpacity="0.08" />
      <circle cx="190" cy="182" r="54" stroke="#D4A349" strokeWidth="1.8" fill="#D4A349" fillOpacity="0.08" />
      <circle cx="160" cy="136" r="46" stroke="#FAF4F4" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
      <circle cx="160" cy="176" r="12" fill="#D4A349" />
      <path d="M160 152 L163 162 L173 165 L163 168 L160 178 L157 168 L147 165 L157 162 Z" fill="#FAF4F4" />
      <line x1="80" y1="286" x2="240" y2="286" stroke="#D4A349" strokeOpacity="0.45" strokeWidth="1" />
      <text x="160" y="310" textAnchor="middle" fill="#FAF4F4" fontSize="13" fontFamily="Playfair Display, serif" fontStyle="italic">
        Comunidad &amp; Liderazgo
      </text>
      <text x="160" y="348" textAnchor="middle" fill="#E6C175" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="3">
        {plateNumber.toUpperCase()} · MEMORIA VIVA
      </text>
    </svg>
  );
}

export function ProgramHeaderArtwork({ programKey }: { programKey: ProgramKey }) {
  const configs: Record<ProgramKey, { bg: string; accent: string; secondary: string; motif: string }> = {
    proteccion: {
      bg: '#1B1718',
      accent: '#D4A349',
      secondary: '#E8C5C5',
      motif: 'shield',
    },
    formacion: {
      bg: '#1E181A',
      accent: '#E8C5C5',
      secondary: '#D4A349',
      motif: 'book',
    },
    emprendimiento: {
      bg: '#181415',
      accent: '#D4A349',
      secondary: '#C98A8B',
      motif: 'loom',
    },
    bienestar: {
      bg: '#1D1719',
      accent: '#E6C175',
      secondary: '#D99E9F',
      motif: 'botanical',
    },
    humanitaria: {
      bg: '#171314',
      accent: '#D4A349',
      secondary: '#FAF4F4',
      motif: 'vessel',
    },
    cooperacion: {
      bg: '#1B1618',
      accent: '#E8C5C5',
      secondary: '#D4A349',
      motif: 'network',
    },
  };

  const cfg = configs[programKey];

  return (
    <svg viewBox="0 0 400 180" className="w-full h-full" aria-hidden="true">
      <rect width="400" height="180" fill={cfg.bg} />
      <circle cx="340" cy="30" r="95" fill={cfg.secondary} fillOpacity="0.07" />
      <circle cx="60" cy="160" r="80" fill={cfg.accent} fillOpacity="0.06" />
      <line x1="24" y1="24" x2="376" y2="24" stroke={cfg.accent} strokeOpacity="0.22" strokeWidth="1" />
      <line x1="24" y1="156" x2="376" y2="156" stroke={cfg.accent} strokeOpacity="0.22" strokeWidth="1" />

      {cfg.motif === 'shield' && (
        <g transform="translate(200, 90)">
          <path d="M0 -42 L34 -26 V6 C34 28 18 42 0 48 C-18 42 -34 28 -34 6 V-26 Z" stroke={cfg.accent} strokeWidth="2" fill={cfg.accent} fillOpacity="0.1" />
          <circle cx="0" cy="2" r="12" stroke={cfg.secondary} strokeWidth="1.5" fill="none" />
        </g>
      )}
      {cfg.motif === 'book' && (
        <g transform="translate(200, 90)">
          <path d="M-44 -26 Q-22 -34 0 -22 Q22 -34 44 -26 V26 Q22 18 0 30 Q-22 18 -44 26 Z" stroke={cfg.accent} strokeWidth="2" fill={cfg.accent} fillOpacity="0.08" />
          <line x1="0" y1="-22" x2="0" y2="30" stroke={cfg.secondary} strokeWidth="1.5" />
        </g>
      )}
      {cfg.motif === 'loom' && (
        <g transform="translate(200, 90)">
          <circle cx="-18" cy="0" r="28" stroke={cfg.accent} strokeWidth="1.8" fill="none" />
          <circle cx="18" cy="0" r="28" stroke={cfg.secondary} strokeWidth="1.8" fill="none" />
          <polygon points="0,-16 10,0 0,16 -10,0" fill={cfg.accent} fillOpacity="0.85" />
        </g>
      )}
      {cfg.motif === 'botanical' && (
        <g transform="translate(200, 90)">
          <path d="M0 36 V-32" stroke={cfg.accent} strokeWidth="1.8" />
          <path d="M0 8 C-26 6 -34 -18 -12 -24 C-2 -14 0 -2 0 8 Z" stroke={cfg.secondary} strokeWidth="1.6" fill={cfg.secondary} fillOpacity="0.14" />
          <path d="M0 8 C26 6 34 -18 12 -24 C2 -14 0 -2 0 8 Z" stroke={cfg.accent} strokeWidth="1.6" fill={cfg.accent} fillOpacity="0.14" />
        </g>
      )}
      {cfg.motif === 'vessel' && (
        <g transform="translate(200, 90)">
          <path d="M-28 -10 C-28 24 -12 38 0 38 C12 38 28 24 28 -10 Z" stroke={cfg.accent} strokeWidth="2" fill={cfg.accent} fillOpacity="0.1" />
          <circle cx="0" cy="-24" r="9" stroke={cfg.secondary} strokeWidth="1.6" fill="none" />
        </g>
      )}
      {cfg.motif === 'network' && (
        <g transform="translate(200, 90)">
          <circle cx="0" cy="-26" r="8" stroke={cfg.accent} strokeWidth="1.8" fill="#1B1618" />
          <circle cx="-32" cy="18" r="8" stroke={cfg.secondary} strokeWidth="1.8" fill="#1B1618" />
          <circle cx="32" cy="18" r="8" stroke={cfg.accent} strokeWidth="1.8" fill="#1B1618" />
          <line x1="0" y1="-18" x2="-26" y2="12" stroke={cfg.secondary} strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="0" y1="-18" x2="26" y2="12" stroke={cfg.accent} strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="-24" y1="18" x2="24" y2="18" stroke={cfg.secondary} strokeOpacity="0.6" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
