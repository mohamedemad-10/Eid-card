// SVG decorative elements for professional Eid cards

export const LanternSVG = ({ color = '#D4A843', size = 60, className = '' }: { color?: string; size?: number; className?: string }) => (
  <svg width={size} height={size * 1.8} viewBox="0 0 60 108" fill="none" className={className}>
    {/* Chain */}
    <line x1="30" y1="0" x2="30" y2="20" stroke={color} strokeWidth="1.5" />
    {/* Top cap */}
    <path d="M22 20 L38 20 L36 26 L24 26 Z" fill={color} />
    {/* Body */}
    <path d="M20 26 C20 26 16 45 16 55 C16 70 20 80 30 80 C40 80 44 70 44 55 C44 45 40 26 40 26 Z" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
    {/* Inner glow */}
    <ellipse cx="30" cy="52" rx="8" ry="16" fill={color} fillOpacity="0.4" />
    {/* Cross bars */}
    <line x1="20" y1="40" x2="40" y2="40" stroke={color} strokeWidth="1" />
    <line x1="18" y1="55" x2="42" y2="55" stroke={color} strokeWidth="1" />
    <line x1="20" y1="70" x2="40" y2="70" stroke={color} strokeWidth="1" />
    {/* Bottom */}
    <path d="M24 80 L36 80 L34 88 L30 92 L26 88 Z" fill={color} />
    {/* Crescent */}
    <circle cx="30" cy="100" r="5" fill="none" stroke={color} strokeWidth="1.5" />
    <circle cx="32" cy="99" r="4" fill={color === '#D4A843' ? '#1a1a2e' : '#fff'} />
  </svg>
);

export const MosqueSilhouette = ({ color = '#D4A843', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 400 180" fill="none" className={className} preserveAspectRatio="xMidYMax meet">
    {/* Main dome */}
    <path d="M160 180 L160 100 C160 60 200 30 200 30 C200 30 240 60 240 100 L240 180" fill={color} fillOpacity="0.15" />
    <path d="M160 100 C160 60 200 30 200 30 C200 30 240 60 240 100" fill="none" stroke={color} strokeWidth="1.5" />
    {/* Crescent on dome */}
    <circle cx="200" cy="25" r="6" fill="none" stroke={color} strokeWidth="1.5" />
    <circle cx="202" cy="24" r="5" fill={color === '#D4A843' ? '#1a2744' : '#fff'} />
    {/* Left minaret */}
    <rect x="120" y="70" width="16" height="110" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" />
    <path d="M118 70 L128 40 L138 70" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1" />
    <circle cx="128" cy="36" r="3" fill={color} fillOpacity="0.5" />
    {/* Right minaret */}
    <rect x="264" y="70" width="16" height="110" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1" />
    <path d="M262 70 L272 40 L282 70" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1" />
    <circle cx="272" cy="36" r="3" fill={color} fillOpacity="0.5" />
    {/* Small domes left */}
    <path d="M140 180 L140 130 C140 110 155 100 155 100 C155 100 170 110 170 130 L170 180" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" />
    {/* Small domes right */}
    <path d="M230 180 L230 130 C230 110 245 100 245 100 C245 100 260 110 260 130 L260 180" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1" />
    {/* Base line */}
    <rect x="100" y="175" width="200" height="5" fill={color} fillOpacity="0.2" />
    {/* Windows */}
    <path d="M190 150 C190 142 195 138 200 138 C205 138 210 142 210 150 L210 180 L190 180 Z" fill={color} fillOpacity="0.3" />
  </svg>
);

export const GeometricBorder = ({ color = '#D4A843', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 200 200" fill="none" className={className} preserveAspectRatio="none">
    {/* Corner geometric pattern */}
    <path d="M0 0 L80 0 L80 10 L10 10 L10 80 L0 80 Z" stroke={color} strokeWidth="2" fill="none" />
    <path d="M15 0 L80 0 L80 5 L15 5 L15 80 L10 80 L10 5 Z" fill={color} fillOpacity="0.1" />
    {/* Diamond pattern */}
    <path d="M30 0 L40 10 L30 20 L20 10 Z" fill={color} fillOpacity="0.2" />
    <path d="M50 0 L60 10 L50 20 L40 10 Z" fill={color} fillOpacity="0.15" />
    <path d="M0 30 L10 40 L0 50" fill={color} fillOpacity="0.2" />
    <path d="M0 50 L10 60 L0 70" fill={color} fillOpacity="0.15" />
    {/* Dotted arc */}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * Math.PI) / 14;
      const x = 5 + Math.cos(angle) * 70;
      const y = 5 + Math.sin(angle) * 70;
      return <circle key={i} cx={x} cy={y} r="1.5" fill={color} fillOpacity="0.4" />;
    })}
  </svg>
);

export const StarPattern = ({ color = '#D4A843', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className}>
    <path d="M50 5 L58 38 L95 38 L65 58 L73 92 L50 72 L27 92 L35 58 L5 38 L42 38 Z" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="0.5" />
  </svg>
);

export const IslamicArchFrame = ({ color = '#D4A843', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 300 60" fill="none" className={className} preserveAspectRatio="xMidYMid meet">
    {/* Islamic arch top frame */}
    <path d="M50 60 L50 30 C50 10 150 -10 150 -10 C150 -10 250 10 250 30 L250 60" fill="none" stroke={color} strokeWidth="2" />
    <path d="M55 60 L55 32 C55 14 150 -5 150 -5 C150 -5 245 14 245 32 L245 60" fill="none" stroke={color} strokeWidth="1" strokeDasharray="4 4" />
  </svg>
);

export const CrescentMoon = ({ color = '#D4A843', size = 40, className = '' }: { color?: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
    <circle cx="20" cy="20" r="15" fill={color} />
    <circle cx="26" cy="16" r="13" fill="currentColor" />
    {/* Star */}
    <path d="M32 8 L33.5 12 L37 12 L34 14.5 L35.5 18 L32 16 L28.5 18 L30 14.5 L27 12 L30.5 12 Z" fill={color} />
  </svg>
);

export const SparklesSVG = ({ color = '#D4A843', className = '' }: { color?: string; className?: string }) => (
  <svg viewBox="0 0 200 200" fill="none" className={className}>
    {[
      { x: 30, y: 40, s: 8 }, { x: 170, y: 30, s: 6 }, { x: 150, y: 160, s: 10 },
      { x: 50, y: 150, s: 7 }, { x: 100, y: 20, s: 5 }, { x: 180, y: 100, s: 8 },
      { x: 20, y: 100, s: 6 }, { x: 120, y: 80, s: 4 },
    ].map((star, i) => (
      <g key={i} opacity={0.4 + (i % 3) * 0.2}>
        <line x1={star.x - star.s} y1={star.y} x2={star.x + star.s} y2={star.y} stroke={color} strokeWidth="1" />
        <line x1={star.x} y1={star.y - star.s} x2={star.x} y2={star.y + star.s} stroke={color} strokeWidth="1" />
        <line x1={star.x - star.s * 0.6} y1={star.y - star.s * 0.6} x2={star.x + star.s * 0.6} y2={star.y + star.s * 0.6} stroke={color} strokeWidth="0.5" />
        <line x1={star.x + star.s * 0.6} y1={star.y - star.s * 0.6} x2={star.x - star.s * 0.6} y2={star.y + star.s * 0.6} stroke={color} strokeWidth="0.5" />
      </g>
    ))}
  </svg>
);

export const ConfettiCorner = ({
  className = '',
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    className={className}
    style={{
      transform: `${flipX ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`.trim() || undefined,
    }}
  >
    {/* Streamers */}
    <path d="M20 15 C55 25, 45 60, 65 90 C90 125, 120 125, 150 150" stroke="#E76F51" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
    <path d="M70 10 C95 35, 70 60, 95 85 C120 115, 150 110, 190 140" stroke="#2A9D8F" strokeWidth="10" strokeLinecap="round" opacity="0.9" />
    <path d="M135 20 C165 45, 145 65, 170 90 C195 115, 205 135, 210 160" stroke="#F4A261" strokeWidth="10" strokeLinecap="round" opacity="0.9" />

    {/* Small confetti */}
    {[
      { x: 35, y: 120, r: 5, c: '#2A9D8F' },
      { x: 55, y: 145, r: 4, c: '#E76F51' },
      { x: 85, y: 120, r: 3.5, c: '#F4A261' },
      { x: 110, y: 155, r: 4.5, c: '#2A9D8F' },
      { x: 150, y: 115, r: 4, c: '#E76F51' },
      { x: 175, y: 165, r: 3.5, c: '#F4A261' },
    ].map((dot, i) => (
      <circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill={dot.c} opacity="0.85" />
    ))}

    {/* Twists */}
    {[
      { x: 40, y: 80, w: 16, h: 6, rot: -20, c: '#E76F51' },
      { x: 120, y: 60, w: 14, h: 6, rot: 25, c: '#2A9D8F' },
      { x: 165, y: 95, w: 18, h: 6, rot: 10, c: '#F4A261' },
      { x: 95, y: 175, w: 16, h: 6, rot: -10, c: '#E76F51' },
    ].map((p, i) => (
      <rect
        key={`r-${i}`}
        x={p.x}
        y={p.y}
        width={p.w}
        height={p.h}
        rx="3"
        fill={p.c}
        opacity="0.85"
        transform={`rotate(${p.rot} ${p.x + p.w / 2} ${p.y + p.h / 2})`}
      />
    ))}
  </svg>
);
