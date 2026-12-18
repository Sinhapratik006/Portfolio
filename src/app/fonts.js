import {
  Bangers,
  Bricolage_Grotesque,
  Comic_Neue,
  Geist,
  Geist_Mono,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";

// preload is off so visitors only download the fonts of the theme they use.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", preload: false });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", preload: false });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", preload: false });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });
const bangers = Bangers({ subsets: ["latin"], weight: "400", variable: "--font-bangers", preload: false });
const comic = Comic_Neue({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-comic", preload: false });

export const fontVariables = [geist, geistMono, bricolage, instrument, jetbrains, bangers, comic]
  .map((f) => f.variable)
  .join(" ");
