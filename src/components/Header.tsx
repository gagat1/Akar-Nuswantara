import {useState} from 'react';
import {CheckCircle2, Menu, X} from 'lucide-react';
import {MARQUEE_ITEMS} from '../data/content';

const NAV_LINKS = [
  {label: 'Tentang', href: '#tentang'},
  {label: 'Layanan', href: '#layanan'},
  {label: 'Keunggulan', href: '#keunggulan'},
  {label: 'Alur Kerja', href: '#alur-kerja'},
  {label: 'Portofolio', href: '#portofolio'},
];

export function BrandMark({light = true}: {light?: boolean}) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2L20 19H13.5L12 15.5L10.5 19H4L12 2Z"
          fill={light ? '#e8fe85' : '#07503f'}
        />
        <path
          d="M12 8.5L15.2 15.5H8.8L12 8.5Z"
          fill={light ? '#07503f' : '#e8fe85'}
        />
      </svg>
      <span
        className={`font-serif text-[23px] font-medium tracking-[-0.02em] leading-none ${
          light ? 'text-pure-white' : 'text-forest-ink'
        }`}
      >
        akar kreasi
      </span>
    </span>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Vivid Lime Marquee Strip — Flush above header */}
      <div
        className="w-full h-8 bg-vivid-lime text-charcoal overflow-hidden flex items-center border-b border-forest-ink/10"
        aria-label="Informasi Akar Kreasi Nuswantara"
      >
        <div className="animate-marquee flex items-center gap-8 text-[13px] font-medium tracking-[0.025em] whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-2.5 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest-ink shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Forest Ink Main Header — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 w-full bg-forest-ink text-pure-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[60px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#beranda"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vivid-lime rounded-[26px] whitespace-nowrap shrink-0"
            aria-label="Akar Kreasi Nuswantara Beranda"
          >
            <BrandMark light />
          </a>

          {/* Zone 2: Concise Single-Line Navigation */}
          <nav
            className="hidden md:flex items-center gap-7 text-[15px] font-normal text-pure-white/90"
            aria-label="Navigasi Utama"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-vivid-lime hover:text-pure-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vivid-lime"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#kontak"
              className="hidden sm:inline-flex items-center justify-center rounded-[110px] bg-pure-white text-charcoal px-5 py-2.5 text-[14px] font-medium tracking-[0.015em] whitespace-nowrap shrink-0 hover:bg-vivid-lime transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-lime"
            >
              Hubungi Kami
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-pure-white hover:bg-pure-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-vivid-lime"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-forest-ink border-t border-pure-white/15 px-5 py-5">
            <nav className="flex flex-col gap-3" aria-label="Navigasi Seluler">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="text-[16px] text-pure-white/90 hover:text-vivid-lime py-2 border-b border-pure-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center rounded-[100px] bg-pure-white text-charcoal px-6 py-3 text-[14px] font-medium hover:bg-vivid-lime transition-colors"
              >
                Hubungi Kami
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
