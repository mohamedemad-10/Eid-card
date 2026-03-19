import { useState, useRef, useCallback } from 'react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { Download, QrCode } from 'lucide-react';
import CardPreview from '@/components/CardPreview';
import MessagePicker from '@/components/MessagePicker';
import DesignPicker from '@/components/DesignPicker';
import { CARD_DESIGNS } from '@/data/cardData';

const Index = () => {
  const [senderName, setSenderName] = useState('');
  const lang = 'ar' as const;
  const [message, setMessage] = useState('كل عام وأنتم بخير بمناسبة عيد الفطر المبارك: ');
  const [selectedDesign, setSelectedDesign] = useState(CARD_DESIGNS[0]);
  const showQR = true; // always show QR
  const [customBgColor, setCustomBgColor] = useState('');
  const [customTextColor, setCustomTextColor] = useState('');
  const [customDecorColor, setCustomDecorColor] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  const qrValue = typeof window !== 'undefined' ? window.location.href : '';

  const handleDownload = useCallback(async () => {
    if (!cardRef.current) return;
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });
      const link = document.createElement('a');
      link.download = `eid-card-${senderName || 'mubarak'}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success('Card downloaded! 🌙');
    } catch {
      toast.error('Failed to download card');
    }
  }, [senderName]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="text-center py-8 sm:py-12 px-4">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-muted-foreground font-body mb-2">✦ Create & Share ✦</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-foreground">
          Eid Card <span className="text-gold">Generator</span>
        </h1>
        <p className="text-muted-foreground font-body mt-2 text-sm sm:text-base">
          Design beautiful personalized Eid cards in seconds 🌙
        </p>

        <p className="mt-4 text-xs sm:text-sm font-body text-muted-foreground flex flex-wrap items-center justify-center gap-1">
          <span className="opacity-80">Made with ❤️ by</span>
          <a
            href="https://www.facebook.com/sherif3mad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            Sherif&nbsp;Emad
          </a>
          <span className="opacity-50">and</span>
          <a
            href="https://www.facebook.com/mohamed.emad.141677"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            Mohammed&nbsp;Emad
          </a>
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Controls */}
          <div className="space-y-6 order-2 lg:order-1">
            {/* Name input (signature) */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-foreground font-body">✍️ اسمك ليظهر كتوقيع على الكارت</label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="مثال: شريف"
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-card text-card-foreground font-body text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
            </div>

            {/* Message */}
            <MessagePicker message={message} onChange={setMessage} lang={lang} />

            {/* Custom color controls removed to keep fixed theme */}

            {/* Design Picker */}
            <DesignPicker selected={selectedDesign} onSelect={setSelectedDesign} />

            {/* QR always visible */}
            <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-muted/50 border border-border">
              <div className="flex items-center gap-2">
                <QrCode size={18} className="text-muted-foreground" />
                <span className="text-sm font-body text-foreground">QR Code is always visible</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 gap-3">
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl gradient-gold text-foreground font-body font-semibold transition-all hover:opacity-90 shadow-gold"
              >
                <Download size={18} />
                Download
              </button>
            </div>
          </div>

          {/* Right: Card Preview */}
          <div className="flex items-start justify-center order-1 lg:order-2 lg:sticky lg:top-8">
            <CardPreview
              ref={cardRef}
              design={selectedDesign}
              senderName={senderName}
              message={message}
              showQR={showQR}
              qrValue={qrValue}
              lang={lang}
              customBgColor={customBgColor}
              customTextColor={customTextColor}
              customDecorColor={customDecorColor}
            />
          </div>
        </div>
      </main>

    </div>
  );
};

export default Index;
