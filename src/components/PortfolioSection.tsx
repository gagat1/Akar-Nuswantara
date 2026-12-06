import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {PORTFOLIO_ITEMS} from '../data/content';
import {ResilientImage} from './ResilientImage';

interface PortfolioSectionProps {
  onSelectCategoryForContact: (categoryName: string) => void;
}

const CATEGORIES = ['Semua', ...PORTFOLIO_ITEMS.map((item) => item.category)];

export function PortfolioSection({onSelectCategoryForContact}: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const visibleItems =
    selectedCategory === 'Semua'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const handleInquiry = (category: string) => {
    onSelectCategoryForContact(category);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="portofolio" className="w-full bg-bone py-20 lg:py-28 border-t border-moss/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pewter mb-3">
              <span>Portofolio &amp; Proyek</span>
              <span aria-hidden="true">·</span>
              <span>Ruang Lingkup Implementasi</span>
            </div>
            <h2 className="font-serif font-light text-[37px] sm:text-[45px] lg:text-[57px] leading-[1.06] tracking-[-0.018em] text-charcoal [text-wrap:balance]">
              Setiap Proyek Adalah Langkah Menuju Pertumbuhan.
            </h2>
          </div>

          <p className="text-[16px] sm:text-[17px] leading-[1.55] text-graphite max-w-[46ch]">
            Kami percaya bahwa setiap proyek merupakan kesempatan untuk menghadirkan inovasi dan
            memberikan kontribusi nyata bagi perkembangan sektor pertanian modern.
          </p>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="group"
          aria-label="Filter Kategori Portofolio"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`rounded-[100px] px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink ${
                  isActive
                    ? 'bg-forest-ink text-pure-white'
                    : 'bg-pure-white text-charcoal border border-moss hover:bg-sage-card'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Quilted Pastel Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className={`rounded-[20px] p-[30px] flex flex-col justify-between gap-6 ${item.pastelBg}`}
            >
              <div>
                {item.image && (
                  <div className="h-48 rounded-[14px] overflow-hidden mb-6 bg-pure-white/50">
                    <ResilientImage
                      src={item.image}
                      alt={`${item.category} — ${item.indonesianTitle}`}
                      fallbackTitle={item.category}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                <p className="text-[12px] font-medium tracking-[0.025em] text-forest-ink mb-2">
                  {item.category}
                </p>

                <h3 className="font-serif font-normal text-[26px] leading-[1.18] tracking-[-0.012em] text-charcoal mb-3">
                  {item.indonesianTitle}
                </h3>

                <p className="text-[15px] leading-[1.55] text-charcoal/90">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-charcoal/10 flex flex-col gap-4">
                <p className="text-[12px] text-graphite tracking-[0.015em]">{item.scope}</p>
                <div>
                  <button
                    type="button"
                    onClick={() => handleInquiry(item.category)}
                    className="inline-flex items-center gap-1.5 rounded-[100px] border border-graphite text-charcoal px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 hover:bg-forest-ink hover:text-pure-white hover:border-forest-ink transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink"
                  >
                    <span>Diskusikan Proyek</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Portfolio Closing Invitation */}
        <div className="mt-10 rounded-[20px] bg-pure-white p-[30px] border border-moss/60 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-serif font-normal text-[26px] leading-[1.2] text-charcoal">
              Ingin mengetahui lebih jauh tentang kegiatan dan pengembangan proyek kami?
            </h3>
            <p className="mt-1.5 text-[15px] text-graphite">
              Hubungi tim Akar Kreasi Nuswantara untuk mendapatkan informasi lebih lanjut sesuai
              kebutuhan proyek Anda.
            </p>
          </div>

          <a
            href="#kontak"
            className="inline-flex items-center justify-center gap-2 rounded-[100px] bg-forest-ink text-pure-white px-7 py-3.5 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 hover:bg-[#096752] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink"
          >
            <span>Hubungi Tim Kami</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
