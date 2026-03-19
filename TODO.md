# TODO: Remove Second Design (Night style)

## Steps:
- [x] 1. Update src/data/cardData.ts: Remove second design object from CARD_DESIGNS array.
- [x] 2. Update src/pages/Index.tsx: Ensure selectedDesign state uses remaining design.
- [x] 3. Update src/components/DesignPicker.tsx: Adjust grid to cols-1 for single design.
- [x] 4. Update src/components/CardPreview.tsx: Remove isNightStyle if-block and night rendering.
- [x] 5. Test: Run `npm run dev` (used npm since bun not installed), server started on http://localhost:8081, only Classic design available.
- [x] 6. Mark complete and attempt_completion.

