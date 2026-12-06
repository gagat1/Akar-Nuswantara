import {useState} from 'react';
import {WORKFLOW_STEPS} from '../data/content';

export function WorkflowSection() {
  const [selectedStep, setSelectedStep] = useState<string>(WORKFLOW_STEPS[0].number);

  return (
    <section id="alur-kerja" className="w-full bg-bone py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pewter mb-3">
              <span>Alur Kerja Kami</span>
              <span aria-hidden="true">·</span>
              <span>Lima Tahap Terstruktur</span>
            </div>
            <h2 className="font-serif font-light text-[37px] sm:text-[45px] lg:text-[57px] leading-[1.06] tracking-[-0.018em] text-charcoal [text-wrap:balance]">
              Dari Perencanaan Menuju Implementasi.
            </h2>
          </div>

          <p className="text-[16px] sm:text-[17px] leading-[1.55] text-graphite max-w-[46ch]">
            Setiap proyek memiliki kebutuhan dan tantangan yang berbeda. Kami menerapkan
            pendekatan kerja yang terstruktur agar setiap langkah ditangani secara tepat.
          </p>
        </div>

        {/* Quilted 5-Step Workflow Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WORKFLOW_STEPS.map((step) => {
            const isSelected = selectedStep === step.number;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setSelectedStep(step.number)}
                aria-pressed={isSelected}
                className={`text-left rounded-[20px] p-[26px] flex flex-col justify-between gap-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-forest-ink ${
                  step.pastelBg
                } ${isSelected ? 'ring-2 ring-forest-ink' : 'hover:ring-1 hover:ring-forest-ink/40'}`}
              >
                <div>
                  <span className="font-serif font-light text-[43px] leading-none text-forest-ink tabular-nums block mb-4">
                    {step.number}
                  </span>
                  <h3 className="font-serif font-normal text-[24px] leading-[1.18] tracking-[-0.012em] text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-medium text-forest-ink">
                    {step.subtitle}
                  </p>
                </div>

                <p className="text-[14px] leading-[1.52] text-graphite border-t border-charcoal/10 pt-4">
                  {step.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
