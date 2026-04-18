// Bu dosya scaffolder v2 tarafından üretildi — elle düzenleme.
// Typography preset: type-classic

import { Inter, Playfair_Display } from 'next/font/google';

export const presetPlayfair = Playfair_Display({
  subsets: ["latin","latin-ext"],
  variable: '--font-playfair',
  weight: ["400","500","600","700"],
  display: 'swap',
});

export const presetInter = Inter({
  subsets: ["latin","latin-ext"],
  variable: '--font-inter',
  weight: ["400","500","600","700"],
  display: 'swap',
});

export const presetFonts = [presetPlayfair, presetInter];

// Legacy compat — scaffolder v1 dosyalarındaki headingFont/bodyFont
// referansları preset font'larına alias'lanır.
export const headingFont = presetPlayfair;
export const bodyFont = presetInter;
