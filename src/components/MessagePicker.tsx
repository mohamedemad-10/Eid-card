import { EID_MESSAGES } from '@/data/cardData';

interface MessagePickerProps {
  message: string;
  onChange: (msg: string) => void;
  lang: 'en' | 'ar';
}

const MessagePicker = ({ message, onChange, lang }: MessagePickerProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground font-body">✉️ Message</label>

      <textarea
        value={message}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-24 px-3 py-2 rounded-xl border border-border bg-card text-card-foreground font-body text-sm resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
        placeholder="Write your Eid message..."
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      />

      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        <p className="text-xs text-muted-foreground font-body">Or choose a pre-written message:</p>
        {EID_MESSAGES.map((msg, i) => {
          const text = lang === 'ar' ? msg.ar : msg.en;
          return (
            <button
              key={i}
              onClick={() => onChange(text)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-body transition-all
                ${message === text
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                }`}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
            >
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MessagePicker;
