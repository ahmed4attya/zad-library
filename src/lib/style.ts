import type { IconName } from '@/components/Icon';

/** ألوان بلاطات الأقسام: أخضر داكن، ذهبي، رملي */
export const TILES: [string, string][] = [
  ['#16603E', '#0B3D27'],
  ['#B98544', '#93622B'],
  ['#C9B18C', '#A98F63'],
]

const RULES: [RegExp, IconName][] = [
  [/قرآن|قران|مصحف/, 'quran'],
  [/رقي/, 'shield'],
  [/تسجيل|محاضر|درس|صوت/, 'mic'],
  [/[إاأ]بتهال|عقيدة|لغة/, 'feather'],
  [/[آاأ]ذان|فقه|مسجد|سيرة/, 'mosque'],
  [/حديث|شعراوي|موسوعة/, 'layers'],
  [/تفسير|كتب|قصص|تراث/, 'lib'],
];
const FALLBACK: IconName[] = ['lib', 'layers', 'mosque', 'feather'];

export function iconFor(name: string, i: number): IconName {
  for (const [r, n] of RULES) if (r.test(name)) return n;
  return FALLBACK[i % FALLBACK.length] ?? 'lib';
}
