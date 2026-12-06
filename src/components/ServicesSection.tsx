import {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, ServiceItem} from '../data/content';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceName: string) => void;
}

export function ServicesSection({onSelectServiceForContact}: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);

  const handleConsultClick = (service: ServiceItem) => {
    onSelectServiceForContact(`${service.number}. ${service.title}`);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="layanan" className="w-full bg-bone py-20 lg:py-28 border-t border-moss/70">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pewter mb-3">
              <span>Layanan Kami</span>
              <span aria-hidden="true">·</span>
              <span>Enam Bidang Keahlian</span>
            </div>
            <h2 className="font-serif font-light text-[37px] sm:text-[45px] lg:text-[57px] leading-[1.06] tracking-[-0.018em] text-charcoal [text-wrap:balance]">
              Solusi Pertanian Terintegrasi untuk Masa Depan.
            </h2>
          </div>

          <p className="text-[16px] sm:text-[17px] leading-[1.55] text-graphite max-w-[46ch]">
            Kami menghadirkan layanan menyeluruh untuk mendukung kebutuhan pengembangan pertanian,
            mulai dari tahap perencanaan, penyediaan sarana, hingga implementasi di lapangan.
          </p>
        </div>

        {/* Interactive Featured Service Spotlight (Desktop Editorial Spread) */}
        <div className="rounded-[20px] bg-pure-white p-[24px] sm:p-[30px] border border-moss/60 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Image Frame */}
            <div className="lg:col-span-5">
              <div className="h-[260px] sm:h-[320px] lg:h-full rounded-[16px] overflow-hidden bg-sage-card">
                <ResilientImage
                  src={activeService.image || SERVICES[0].image || ''}
                  alt={`${activeService.title} — ${activeService.subtitle}`}
                  fallbackTitle={activeService.title}
                  className="w-full h-full object-cover object-center transition-opacity duration-200"
                />
              </div>
            </div>

            {/* Right Service Specification */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                {/* Interactive Segmented Selector */}
                <div
                  className="flex flex-wrap items-center gap-2 mb-6"
                  role="tablist"
                  aria-label="Pilih Layanan Unggulan"
                >
                  {SERVICES.map((service) => {
                    const isSelected = service.id === activeService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveService(service)}
                        className={`rounded-[100px] px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink ${
                          isSelected
                            ? 'bg-forest-ink text-pure-white'
                            : 'bg-bone text-charcoal hover:bg-sage-card'
                        }`}
                      >
                        {service.number}. {service.title}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 text-[13px] font-medium text-forest-ink mb-2">
                  <span>Layanan {activeService.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeService.subtitle}</span>
                </div>

                <h3 className="font-serif font-normal text-[30px] sm:text-[37px] leading-[1.14] tracking-[-0.012em] text-charcoal">
                  {activeService.title}
                </h3>

                <p className="mt-3 text-[16px] leading-[1.55] text-graphite max-w-[58ch]">
                  {activeService.description}
                </p>

                <div className="mt-5 pt-5 border-t border-moss/50">
                  <p className="text-[13px] font-semibold tracking-[0.025em] text-charcoal mb-3">
                    {activeService.focusTitle}:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-graphite"
                      >
                        <Check
                          className="w-4 h-4 text-forest-ink shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleConsultClick(activeService)}
                  className="inline-flex items-center gap-2 rounded-[100px] bg-forest-ink text-pure-white px-6 py-3 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 hover:bg-[#096752] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-ink"
                >
                  <span>Konsultasikan Layanan Ini</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All 6 Services — Quilted Pastel Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const isActive = service.id === activeService.id;
            return (
              <article
                key={service.id}
                className={`rounded-[20px] p-[30px] flex flex-col justify-between gap-6 transition-transform duration-200 ${
                  service.pastelBg
                } ${isActive ? 'ring-2 ring-forest-ink' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-serif font-light text-[28px] leading-none text-forest-ink tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-[12px] font-medium text-graphite tracking-[0.02em] text-right">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif font-normal text-[26px] leading-[1.18] tracking-[-0.012em] text-charcoal mb-3">
                    {service.title}
                  </h3>

                  <p className="text-[15px] leading-[1.52] text-charcoal/90 mb-5">
                    {service.description}
                  </p>

                  <ul className="space-y-2 border-t border-charcoal/10 pt-4">
                    {service.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[14px] leading-[1.45] text-graphite"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-forest-ink shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleConsultClick(service)}
                    className="inline-flex items-center gap-1.5 rounded-[100px] border border-graphite text-charcoal px-5 py-2.5 text-[13px] font-medium whitespace-nowrap shrink-0 hover:bg-forest-ink hover:text-pure-white hover:border-forest-ink transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink"
                  >
                    <span>Pilih Kebutuhan</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="text-[13px] font-medium text-forest-ink underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-forest-ink"
                  >
                    Sorot Detail
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
