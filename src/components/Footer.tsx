import {SERVICES} from '../data/content';
import {BrandMark} from './Header';

const FOOTER_NAV = [
  {label: 'Beranda', href: '#beranda'},
  {label: 'Tentang Kami', href: '#tentang'},
  {label: 'Layanan', href: '#layanan'},
  {label: 'Keunggulan', href: '#keunggulan'},
  {label: 'Portofolio', href: '#portofolio'},
  {label: 'Kontak', href: '#kontak'},
];

export function Footer() {
  return (
    <footer className="w-full bg-forest-ink text-pure-white pt-[110px] pb-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-pure-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandMark light />
            <p className="text-[13px] font-semibold tracking-[0.05em] uppercase text-vivid-lime pt-1">
              AKAR KREASI NUSWANTARA
            </p>
            <p className="font-serif font-light text-[24px] leading-[1.2] text-pure-white">
              Growing Innovation, Cultivating Future.
            </p>
            <p className="text-[14px] leading-[1.6] text-pure-white/75 max-w-[42ch]">
              Menumbuhkan inovasi, membangun masa depan pertanian melalui teknologi, kolaborasi,
              dan keberlanjutan.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-[13px] font-semibold tracking-[0.025em] text-vivid-lime mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-[14px] text-pure-white/85">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-vivid-lime transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services + Location Column */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="text-[13px] font-semibold tracking-[0.025em] text-vivid-lime mb-4">
                Layanan
              </h3>
              <ul className="space-y-2.5 text-[14px] text-pure-white/85">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#layanan"
                      className="hover:text-vivid-lime transition-colors duration-200"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <h3 className="text-[13px] font-semibold tracking-[0.025em] text-vivid-lime mb-2">
                Lokasi
              </h3>
              <p className="text-[14px] text-pure-white/85">
                Wonosobo, Jawa Tengah, Indonesia.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-pure-white/70">
          <p>© 2026 Akar Kreasi Nuswantara. All Rights Reserved.</p>
          <p className="font-medium text-pure-white/90">
            Growing Together, Creating a Sustainable Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
