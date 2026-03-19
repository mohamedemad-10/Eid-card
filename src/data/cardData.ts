export interface CardDesign {
  id: string;
  name: string;
  nameAr?: string;
  category: 'modern' | 'islamic' | 'minimal' | 'luxury' | 'festive' | 'elegant' | 'classic';
  layout: 'centered' | 'split' | 'arch' | 'framed';
  bgGradient: string;
  textColor: string;
  accentColor: string;
  decorColor: string;
  isDark: boolean;
  decorations: ('lanterns' | 'mosque' | 'geometric' | 'sparkles' | 'crescent' | 'arch' | 'confetti')[];
}

export const EID_MESSAGES = [
  { en: "Eid Mubarak! May your days be filled with joy and blessings 🌙", ar: "عيد مبارك! أتمنى أن تكون أيامكم مليئة بالفرح والبركات 🌙" },
  { en: "Wishing you a blessed Eid filled with happiness, peace, and prosperity ✨", ar: "أتمنى لكم عيداً مباركاً مليئاً بالسعادة والسلام والرخاء ✨" },
  { en: "May Allah's blessings be with you today and always. Eid Mubarak! 🕌", ar: "بارك الله فيكم اليوم ودائماً. عيد مبارك! 🕌" },
  { en: "May this Eid bring peace to your heart, joy to your days, and blessings to your life", ar: "أتمنى أن يجلب هذا العيد السلام لقلبك والفرح لأيامك والبركات لحياتك" },
  { en: "Eid Mubarak! May this special day bring you closer to your loved ones 💫", ar: "عيد مبارك! أتمنى أن يقربكم هذا اليوم المميز من أحبائكم 💫" },
  { en: "May the magic of Eid bring lots of happiness and fill your life with love 🌙", ar: "أتمنى أن يجلب سحر العيد الكثير من السعادة ويملأ حياتكم بالحب 🌙" },
  { en: "Wishing you and your family a joyous Eid celebration! Eid Mubarak! 🎉", ar: "أتمنى لكم ولعائلتكم احتفالاً سعيداً بالعيد! عيد مبارك! 🎉" },
  { en: "May Allah accept your prayers and forgive your sins. Eid Mubarak! 🤲", ar: "تقبل الله صلاتكم وغفر ذنوبكم. عيد مبارك! 🤲" },
  { en: "May this Eid bring endless happiness and strengthen the bonds of love that unite us all", ar: "أتمنى أن يجلب هذا العيد السعادة اللانهائية ويقوي روابط الحب التي تجمعنا" },
  { en: "May our tables be full, our hearts fuller, and our time together cherished", ar: "أتمنى أن تكون موائدنا عامرة وقلوبنا أعمر وأوقاتنا معاً ثمينة" },
  { en: "A time to reconnect, forgive, and share moments of love and generosity", ar: "وقت للتواصل والمسامحة ومشاركة لحظات الحب والكرم" },
  { en: "Sending you warm wishes on this beautiful Eid. May your heart be filled with gratitude 💖", ar: "أرسل لكم أحر التمنيات في هذا العيد الجميل. أتمنى أن يمتلئ قلبكم بالامتنان 💖" },
];

export const CARD_DESIGNS: CardDesign[] = [
  {
    id: 'eid-photo-1-hanging',
    name: 'Classic',
    nameAr: 'كلاسيكي',
    category: 'classic',
    layout: 'centered',
    bgGradient: 'bg-[hsl(165,25%,97%)]',
    textColor: 'text-[hsl(175,18%,34%)]',
    accentColor: 'text-[hsl(175,22%,30%)]',
    decorColor: '#2A9D8F',
    isDark: false,
    decorations: ['confetti'],
  },
];
