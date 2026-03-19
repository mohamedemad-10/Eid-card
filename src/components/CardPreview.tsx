import { forwardRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CardDesign } from '@/data/cardData';
import { LanternSVG, MosqueSilhouette, GeometricBorder, SparklesSVG, CrescentMoon, ConfettiCorner } from './CardDecorations';

interface CardPreviewProps {
  design: CardDesign;
  senderName: string;
  message: string;
  showQR: boolean;
  qrValue: string;
  lang: 'en' | 'ar';
  customBgColor?: string;
  customTextColor?: string;
  customDecorColor?: string;
}

const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(
  ({ design, senderName, message, showQR, qrValue, lang, customBgColor, customTextColor, customDecorColor }, ref) => {
    const isAr = lang === 'ar';
    const isConfettiStyle = isAr && design.decorations.includes('confetti');

    const siteCredit = '@ ISCodo';

    const normalizedMessage = (message || '').trim();
    const styledMessage = normalizedMessage || 'كل عام وأنتم بخير بمناسبة عيد الفطر المبارك!';

    const cardStyle = {
      background: customBgColor || undefined,
      borderColor: customDecorColor ? `${customDecorColor}40` : `${design.decorColor}40`,
    } as React.CSSProperties;



    const textStyles = customTextColor ? { color: customTextColor } : undefined;
    const accentStyles = customTextColor ? { color: customTextColor } : undefined;
    const decorColor = design.decorColor;

    return (
      <div
        ref={ref}
        dir={isAr ? 'rtl' : 'ltr'}
        className={`relative w-full max-w-[480px] aspect-[3/4] rounded-2xl overflow-hidden ${design.bgGradient} border-2 shadow-elevated`}
        style={cardStyle}
      >
        {/* Decorative Elements */}
        {design.decorations.includes('confetti') && (
          <>
            {/* Subtle pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.08] pointer-events-none"
              style={{
                backgroundImage: "url('/eid-pattern-6.png')",
                backgroundRepeat: 'repeat',
                backgroundSize: '260px 260px',
              }}
            />
            {/* Confetti corners */}
            <div className="absolute -top-6 -left-6 w-48 h-48 opacity-90 pointer-events-none">
              <ConfettiCorner className="w-full h-full" />
            </div>
            <div className="absolute -top-6 -right-6 w-48 h-48 opacity-90 pointer-events-none">
              <ConfettiCorner className="w-full h-full" flipX />
            </div>
            <div className="absolute -bottom-8 -left-8 w-52 h-52 opacity-80 pointer-events-none">
              <ConfettiCorner className="w-full h-full" flipY />
            </div>
            <div className="absolute -bottom-8 -right-8 w-52 h-52 opacity-80 pointer-events-none">
              <ConfettiCorner className="w-full h-full" flipX flipY />
            </div>
          </>
        )}

        {design.decorations.includes('geometric') && (
          <>
            <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32">
              <GeometricBorder color={decorColor} className="w-full h-full" />
            </div>
            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32" style={{ transform: 'scaleX(-1)' }}>
              <GeometricBorder color={decorColor} className="w-full h-full" />
            </div>
          </>
        )}

        {design.decorations.includes('lanterns') && (
          <>
            <div className="absolute top-2 left-4 sm:left-8 opacity-80 animate-float" style={{ animationDelay: '0.5s' }}>
              <LanternSVG color={decorColor} size={28} />
            </div>
            <div className="absolute top-0 left-16 sm:left-24 opacity-60 animate-float" style={{ animationDelay: '1s' }}>
              <LanternSVG color={decorColor} size={22} />
            </div>
            <div className="absolute top-2 right-4 sm:right-8 opacity-80 animate-float" style={{ animationDelay: '0.2s' }}>
              <LanternSVG color={decorColor} size={28} />
            </div>
            <div className="absolute top-0 right-16 sm:right-24 opacity-60 animate-float" style={{ animationDelay: '1.5s' }}>
              <LanternSVG color={decorColor} size={22} />
            </div>
          </>
        )}

        {design.decorations.includes('sparkles') && (
          <div className="absolute inset-0 pointer-events-none animate-sparkle">
            <SparklesSVG color={decorColor} className="w-full h-full" />
          </div>
        )}

        {design.decorations.includes('mosque') && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] opacity-40">
            <MosqueSilhouette color={decorColor} className="w-full" />
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-between h-full p-6 sm:p-8 text-center" style={textStyles}>
          {isConfettiStyle ? (
            <>
              {/* Center calligraphy-style title */}
              <div className="flex-1 w-full flex flex-col items-center justify-center">
                <div className="flex items-center justify-center gap-6 mt-3">
                  <div className="h-56 w-px bg-[hsl(175,22%,35%)]/40" />
                  <div className="flex flex-col items-center leading-tight gap-1">
                    {['كل عام', 'وأنتم بخير'].map((w) => (
                      <span
                        key={w}
                        className="font-arabic font-semibold"
                        style={{ fontSize: 'clamp(34px, 6.5vw, 56px)' }}
                      >
                        {w}
                      </span>
                    ))}
                  </div>
                  <div className="h-56 w-px bg-[hsl(175,22%,35%)]/40" />
                </div>

                <div className="mt-10 max-w-[340px]">
                  <p className="font-arabic text-[clamp(18px,3.2vw,24px)] font-semibold leading-relaxed" style={{ whiteSpace: 'pre-line' }}>
                    {styledMessage}
                  </p>
                  <p className="font-arabic text-[clamp(15px,2.7vw,18px)]/90 mt-4 leading-relaxed">
                    أعاده الله عليكم باليمن والبركات
                    <br />
                    وتقبل الله طاعاتكم
                  </p>

                </div>
              </div>

              <div className="pb-2 flex flex-col items-center gap-2">
                {showQR && qrValue && (
                  <div className="p-2 rounded-lg shadow-card bg-white">
                    <QRCodeSVG value={qrValue} size={56} level="M" />
                  </div>
                )}
                {senderName && (
                  <p className="font-body text-[11px] text-[hsl(175,18%,34%)]/80">
                    إهداء من <span className="font-semibold">{senderName}</span>
                  </p>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Header - Year */}
              <div className="animate-fade-in-up">
                <p className="text-xs sm:text-sm tracking-[0.2em] font-body mb-1 opacity-80" style={accentStyles || undefined}>
                  {isAr ? '١٤٤٧ هـ / ٢٠٢٦' : '1447 H / 2026'}
                </p>

                {/* Crescent decoration */}
                {design.decorations.includes('crescent') && (
                  <div className="flex justify-center mb-2">
                    <CrescentMoon
                      color={decorColor}
                      size={30}
                      className={design.isDark ? 'text-[hsl(220,50%,15%)]' : 'text-[hsl(40,30%,94%)]'}
                    />
                  </div>
                )}

                {/* Main Title */}
                <h1
                  className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-1"
                  style={{ ...(accentStyles || {}), textShadow: design.isDark ? `0 0 40px ${decorColor}40` : 'none' }}
                >
                  {isAr ? 'عيد مبارك سعيد' : 'HAPPY'}
                </h1>
                <h1
                  className="font-display text-3xl sm:text-4xl md:text-5xl font-bold animate-float"
                  style={{ ...(accentStyles || {}), textShadow: design.isDark ? `0 0 60px ${decorColor}50` : 'none' }}
                >
                  {isAr ? '' : 'EID MUBARAK'}
                </h1>
                {!isAr && (
                  <p className={`font-arabic text-2xl sm:text-3xl ${design.accentColor} mt-1 opacity-90`}>عيد مبارك</p>
                )}
              </div>

              {/* Middle Section */}
              <div className="flex-1 flex flex-col items-center justify-center gap-3 max-w-[85%]">
                {/* Decorative divider */}
                <div className="flex items-center gap-2 opacity-50">
                  <div className="w-8 h-px" style={{ backgroundColor: design.decorColor }} />
                  <div className="w-2 h-2 rotate-45" style={{ backgroundColor: design.decorColor }} />
                  <div className="w-8 h-px" style={{ backgroundColor: design.decorColor }} />
                </div>

                <p
                  className="text-sm sm:text-base leading-relaxed opacity-90 max-w-[300px]"
                  style={{ color: customTextColor || undefined, fontFamily: isAr ? 'var(--font-arabic)' : 'var(--font-body)', animationDelay: '0.4s', whiteSpace: 'pre-line' }}
                >
                  {styledMessage}
                </p>

                {senderName && (
                  <div className="mt-4">
                    <p className={`text-xs sm:text-sm ${design.textColor} opacity-80 font-body`}>
                      {isAr ? 'إهداء من' : 'With love from'} <span className="font-semibold">{senderName}</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Footer with QR */}
              <div className="flex flex-col items-center gap-2">
                {showQR && qrValue && (
                  <div className={`p-2 rounded-lg shadow-card ${design.isDark ? 'bg-white/90' : 'bg-white'}`}>
                    <QRCodeSVG value={qrValue} size={56} level="M" />
                  </div>
                )}  
              </div>
            </>
          )}
        </div>

        {/* Site credit (bottom center) */}
        <p
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 font-body text-[10px] tracking-[0.28em] text-[hsl(175,18%,34%)]/70"
          dir="ltr"
        >
          {siteCredit}
        </p>
      </div>
    );
  }
);

CardPreview.displayName = 'CardPreview';

export default CardPreview;
