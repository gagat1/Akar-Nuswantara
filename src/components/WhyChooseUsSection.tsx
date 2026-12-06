import {Cpu, Handshake, Layers, Leaf, Lightbulb, ShieldCheck} from 'lucide-react';
import {VALUE_PILLARS, ValuePillar} from '../data/content';

function PillarIcon({name}: {name: ValuePillar['iconName']}) {
  const iconClass = 'w-4 h-4 text-forest-ink';
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section id="keunggulan" className="w-full bg-forest-ink text-pure-white py-20 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Anchor */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium tracking-[0.029em] text-vivid-lime mb-3">
              Mengapa Memilih Kami
            </p>
            <h2 className="font-serif font-light text-[37px] sm:text-[45px] leading-[1.06] tracking-[-0.014em] text-pure-white [text-wrap:balance]">
              Menghadirkan Solusi, Membangun Kepercayaan.
            </h2>
            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.58] text-pure-white/85 max-w-[48ch]">
              Kami percaya bahwa keberhasilan pengembangan pertanian membutuhkan kombinasi antara
              pengetahuan, teknologi, pengalaman, dan kolaborasi. Berikut nilai yang menjadi dasar
              pendekatan kami.
            </p>
          </div>

          {/* Right 2-Column Benefit Grid with Circular White Icon Containers */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {VALUE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col items-start gap-3.5 pb-6 border-b border-pure-white/15"
              >
                <div className="w-9 h-9 rounded-full bg-pure-white flex items-center justify-center shrink-0">
                  <PillarIcon name={pillar.iconName} />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-pure-white mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-pure-white/80">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
