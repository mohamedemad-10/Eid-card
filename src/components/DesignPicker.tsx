import { CARD_DESIGNS, CardDesign } from '@/data/cardData';

interface DesignPickerProps {
  selected: CardDesign;
  onSelect: (design: CardDesign) => void;
}

const DesignPicker = ({ selected, onSelect }: DesignPickerProps) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground font-body">🎨 Choose Design</label>

      <div className="grid grid-cols-1 gap-2">
        {CARD_DESIGNS.map(design => (
          <button
            key={design.id}
            onClick={() => onSelect(design)}
            className={`relative aspect-square w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 transition-all duration-200 hover:scale-105
              ${selected.id === design.id
                ? 'border-yellow-300 bg-slate-950 shadow-[0_0_20px_rgba(250,204,21,0.4)]'
                : 'border-slate-700 bg-slate-800 hover:border-yellow-400'
              }`}
          >
            <div className={`absolute inset-0 ${design.bgGradient} opacity-90`} />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-1">
              <span className="text-xs sm:text-sm font-semibold text-white drop-shadow">{design.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DesignPicker;
