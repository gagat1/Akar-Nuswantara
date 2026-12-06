import {ArrowDown} from 'lucide-react';
import {IMAGES} from '../data/content';
import {ResilientImage} from './ResilientImage';

export function Hero() {
  return (
    <section
      id="beranda"
      className="relative w-full min-h-[86vh] lg:min-h-[calc(100vh-92px)] flex flex-col justify-between overflow-hidden bg-forest-ink"
    >
      {/* Full-bleed aerial agricultural photography */}
      <ResilientImage
        src={IMAGES.hero}
        alt="Hamparan lahan pertanian terasering hijau dan rumah kaca modern di dataran tinggi Wonosobo, Jawa Tengah"
        fallbackTitle="Akar Kreasi Nuswantara"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured scrim for crisp WCAG AA white editorial typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65"
      />

      {/* Top spacer to keep centered editorial focal point balanced */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 pt-8 sm:pt-10 flex items-center justify-between text-pure-white/85 text-[13px] tracking-[0.025em]">
        <span>Akar Kreasi Nuswantara</span>
        <span>Wonosobo, Jawa Tengah</span>
      </div>

      {/* Main Centered Editorial Statement */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-12 text-center flex flex-col items-center">
        <p className="text-[14px] sm:text-[15px] font-medium tracking-[0.029em] text-vivid-lime mb-4">
          Growing Innovation, Cultivating Future
        </p>

        <h1 className="font-serif font-light text-pure-white text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.03] tracking-[-0.02em] max-w-4xl [text-wrap:balance]">
          Menanam Hari Ini, Menumbuhkan Masa Depan.
        </h1>

        <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.55] tracking-[-0.015em] text-pure-white/90 max-w-[60ch]">
          Menumbuhkan inovasi, membangun masa depan pertanian. Kami hadir sebagai mitra
          pengembangan agrikultur modern yang mengintegrasikan teknologi, efisiensi, dan
          keberlanjutan.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#layanan"
            className="inline-flex items-center justify-center rounded-[100px] bg-forest-ink text-pure-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.025em] whitespace-nowrap shrink-0 hover:bg-[#096752] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-lime"
          >
            Jelajahi Layanan Kami
          </a>
          <a
            href="#kontak"
            className="inline-flex items-center justify-center rounded-[100px] border border-pure-white/85 text-pure-white px-7 py-3.5 text-[14px] font-medium tracking-[0.025em] whitespace-nowrap shrink-0 hover:bg-pure-white hover:text-charcoal transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-lime"
          >
            Hubungi Kami
          </a>
        </div>
      </div>

      {/* Bottom Center Scroll Cue */}
      <div className="relative z-10 pb-8 flex justify-center">
        <a
          href="#tentang"
          className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pure-white/90 hover:text-vivid-lime transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-vivid-lime rounded-[26px] px-3 py-1"
        >
          <span>Jelajahi Lebih Lanjut</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
