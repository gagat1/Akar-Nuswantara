import {IMAGES} from '../data/content';
import {ResilientImage} from './ResilientImage';

export function CommitmentAndCtaSection() {
  return (
    <>
      {/* 7. Komitmen Kami — Aerial Patchwork Spread */}
      <section className="relative w-full py-20 lg:py-28 overflow-hidden bg-forest-ink">
        <ResilientImage
          src={IMAGES.commitmentAerial}
          alt="Pemandangan udara lahan pertanian berkelanjutan dengan petak-petak hijau dan tanah keemasan"
          fallbackTitle="Komitmen Keberlanjutan Akar Kreasi Nuswantara"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl rounded-[20px] bg-bone p-[30px] sm:p-10 lg:p-12">
            <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-forest-ink mb-3">
              <span>Komitmen Kami</span>
              <span aria-hidden="true">·</span>
              <span>Keberlanjutan Agrikultur</span>
            </div>

            <h2 className="font-serif font-light text-[34px] sm:text-[45px] leading-[1.08] tracking-[-0.015em] text-charcoal [text-wrap:balance]">
              Bertumbuh Bersama untuk Pertanian yang Lebih Baik.
            </h2>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.6] text-graphite max-w-[58ch]">
              <p>
                Kami memandang pertanian sebagai salah satu fondasi penting bagi masa depan
                Indonesia. Di tengah perkembangan teknologi dan perubahan kebutuhan masyarakat,
                sektor pertanian membutuhkan pendekatan baru yang lebih adaptif, efisien, dan
                berkelanjutan.
              </p>
              <p>
                Akar Kreasi Nuswantara berkomitmen untuk terus mengembangkan potensi pertanian
                melalui inovasi, kolaborasi, dan pemanfaatan teknologi. Kami percaya bahwa
                perubahan besar selalu dimulai dari langkah kecil yang dilakukan secara konsisten.
              </p>
              <p className="font-medium text-charcoal">
                Bersama, mari membangun ekosistem pertanian yang lebih kuat untuk generasi
                mendatang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Call To Action — Forest Ink Interstitial Band */}
      <section className="w-full bg-forest-ink text-pure-white py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
          <p className="text-[13px] font-medium tracking-[0.029em] text-vivid-lime mb-3">
            Mulai Percakapan
          </p>
          <h2 className="font-serif font-light text-[37px] sm:text-[49px] lg:text-[57px] leading-[1.06] tracking-[-0.018em] text-pure-white max-w-3xl [text-wrap:balance]">
            Mari Tumbuh dan Berkolaborasi Bersama Kami.
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.55] text-pure-white/85 max-w-[58ch]">
            Memiliki rencana pengembangan greenhouse, kebutuhan pembibitan, proyek pertanian, atau
            ingin menerapkan teknologi smart farming? Akar Kreasi Nuswantara siap menjadi mitra
            diskusi untuk mewujudkan ide menjadi langkah nyata.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#kontak"
              className="inline-flex items-center justify-center rounded-[100px] bg-vivid-lime text-charcoal px-7 py-3.5 text-[14px] font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 hover:bg-pure-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-lime"
            >
              Konsultasikan Proyek Anda
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center rounded-[100px] border border-pure-white/80 text-pure-white px-7 py-3.5 text-[14px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 hover:bg-pure-white hover:text-charcoal transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vivid-lime"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
