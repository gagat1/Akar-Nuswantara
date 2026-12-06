import {IMAGES, MISSIONS} from '../data/content';
import {ResilientImage} from './ResilientImage';

const MISSION_PASTELS = [
  'bg-sage-card',
  'bg-peach-card',
  'bg-sky-card',
  'bg-pure-white',
  'bg-ash-gray',
  'bg-sage-card',
];

export function AboutSection() {
  return (
    <section id="tentang" className="w-full bg-bone py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Editorial Section Divider Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pewter mb-3">
            <span>Tentang Kami</span>
            <span aria-hidden="true">·</span>
            <span>Akar Kreasi Nuswantara</span>
          </div>
          <h2 className="font-serif font-light text-[37px] sm:text-[45px] lg:text-[57px] leading-[1.06] tracking-[-0.018em] text-charcoal [text-wrap:balance]">
            Berakar pada Inovasi, Bertumbuh dengan Kolaborasi.
          </h2>
        </div>

        {/* Editorial 2-Column Narrative + Photography Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.58] tracking-[-0.012em] text-charcoal max-w-[60ch]">
              <p>
                Pertanian bukan sekadar tentang menanam dan memanen. Pertanian adalah tentang
                menciptakan kehidupan, membangun ketahanan pangan, dan menghadirkan masa depan yang
                lebih baik.
              </p>
              <p>
                Akar Kreasi Nuswantara merupakan perusahaan yang bergerak dalam bidang pengembangan
                dan penyediaan solusi pertanian dengan mengedepankan inovasi, kreativitas, serta
                pemanfaatan teknologi.
              </p>
              <p>
                Kami hadir untuk mendukung perkembangan sektor agrikultur melalui berbagai layanan,
                mulai dari pembibitan tanaman, pengembangan greenhouse, smart farming, pengelolaan
                lahan, hingga solusi pertanian terintegrasi.
              </p>
              <p className="text-graphite">
                Kami memahami bahwa setiap kebutuhan pertanian memiliki tantangan yang berbeda.
                Dengan pendekatan yang adaptif, terencana, dan berorientasi pada hasil, kami ingin
                menjadi bagian dari transformasi pertanian Indonesia menuju sistem yang lebih
                modern, produktif, dan berkelanjutan.
              </p>
            </div>

            {/* Visi Card — Pure White on Bone Canvas, 20px radius, zero shadow */}
            <div className="rounded-[20px] bg-pure-white p-[30px] border border-moss/60">
              <p className="text-[13px] font-medium tracking-[0.025em] text-forest-ink mb-2">
                Visi Perusahaan
              </p>
              <p className="font-serif font-normal text-[24px] sm:text-[28px] leading-[1.24] tracking-[-0.012em] text-charcoal">
                Menjadi perusahaan pengembangan pertanian inovatif dan terpercaya yang berkontribusi
                dalam menciptakan ekosistem agrikultur Indonesia yang modern, produktif, dan
                berkelanjutan.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[380px] lg:min-h-full rounded-[20px] overflow-hidden bg-sage-card">
              <ResilientImage
                src={IMAGES.aboutNursery}
                alt="Fasilitas pembibitan tanaman dan greenhouse modern Akar Kreasi Nuswantara"
                fallbackTitle="Pembibitan & Greenhouse Modern"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Misi — 6-Tile Quilted Pastel Grid */}
        <div className="mt-16 pt-12 border-t border-moss">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] font-medium tracking-[0.025em] text-pewter mb-2">
                Misi Kami · Enam Pilar Pergerakan
              </p>
              <h3 className="font-serif font-light text-[32px] sm:text-[37px] leading-[1.15] tracking-[-0.012em] text-charcoal">
                Langkah nyata membangun ekosistem agrikultur.
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MISSIONS.map((mission, index) => {
              const num = String(index + 1).padStart(2, '0');
              return (
                <div
                  key={num}
                  className={`rounded-[20px] p-[30px] flex flex-col justify-between gap-6 ${MISSION_PASTELS[index]}`}
                >
                  <span className="font-serif font-light text-[37px] leading-none text-forest-ink tabular-nums">
                    {num}
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-[1.52] text-charcoal">
                    {mission}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
