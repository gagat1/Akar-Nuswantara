import {FormEvent, useEffect, useState} from 'react';
import {Check, CheckCircle2, Copy, Globe, Instagram, Mail, MapPin, Phone} from 'lucide-react';
import {SERVICES} from '../data/content';

interface ContactSectionProps {
  preselectedNeed: string;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  whatsapp: string;
  needType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  needType?: string;
  message?: string;
}

const NEED_OPTIONS = [
  ...SERVICES.map((s) => `${s.number}. ${s.title}`),
  'Greenhouse Development',
  'Plant Nursery & Propagation',
  'Smart Farming Implementation',
  'Agricultural Land Development',
  'Landscape Development',
  'Agricultural Equipment Support',
  'Kemitraan & Konsultasi Umum',
];

export function ContactSection({preselectedNeed}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    whatsapp: '',
    needType: preselectedNeed || NEED_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedNeed) {
      setForm((prev) => ({...prev, needType: preselectedNeed}));
      setSubmitted(false);
    }
  }, [preselectedNeed]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Mohon masukkan nama lengkap Anda.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Mohon masukkan alamat email yang valid.';
    }
    const digits = form.whatsapp.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.whatsapp = 'Mohon masukkan nomor WhatsApp aktif (minimal 9 digit).';
    }
    if (!form.needType) {
      nextErrors.needType = 'Pilih salah satu jenis kebutuhan.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Mohon jelaskan kebutuhan atau detail proyek Anda secara singkat.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopy = (label: string, value: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="kontak" className="w-full bg-bone py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[13px] font-medium tracking-[0.025em] text-pewter mb-3">
              <span>Kontak Kami</span>
              <span aria-hidden="true">·</span>
              <span>Wonosobo, Jawa Tengah</span>
            </div>

            <h2 className="font-serif font-light text-[37px] sm:text-[45px] leading-[1.08] tracking-[-0.015em] text-charcoal [text-wrap:balance]">
              Terhubung dan Mulai Kolaborasi.
            </h2>

            <p className="mt-4 text-[16px] leading-[1.58] text-graphite max-w-[46ch]">
              Kami selalu terbuka untuk berdiskusi, menjalin kemitraan, dan menghadirkan solusi bagi
              berbagai kebutuhan pengembangan pertanian Anda.
            </p>

            {/* Quilted Sage Contact Card */}
            <div className="mt-8 rounded-[20px] bg-sage-card p-[30px] space-y-5">
              <div>
                <p className="font-serif text-[22px] font-normal text-charcoal">
                  Akar Kreasi Nuswantara
                </p>
                <p className="text-[13px] text-forest-ink font-medium">
                  Growing Innovation, Cultivating Future.
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-charcoal/10 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-forest-ink shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-[12px] text-pewter">Lokasi</span>
                    <span className="font-medium text-charcoal">
                      Wonosobo, Jawa Tengah, Indonesia.
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-forest-ink shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-[12px] text-pewter">Email Resmi</span>
                      <a
                        href="mailto:halo@akarkreasinuswantara.id"
                        className="font-medium text-charcoal hover:text-forest-ink underline underline-offset-4"
                      >
                        halo@akarkreasinuswantara.id
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'halo@akarkreasinuswantara.id')}
                    aria-label="Salin alamat email"
                    className="p-2 rounded-full hover:bg-pure-white/60 text-forest-ink transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-forest-ink shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-[12px] text-pewter">WhatsApp Resmi</span>
                      <a
                        href="https://wa.me/6281128002026"
                        className="font-medium text-charcoal hover:text-forest-ink underline underline-offset-4 tabular-nums"
                      >
                        +62 811-2800-2026
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('wa', '+62 811-2800-2026')}
                    aria-label="Salin nomor WhatsApp"
                    className="p-2 rounded-full hover:bg-pure-white/60 text-forest-ink transition-colors"
                  >
                    {copiedField === 'wa' ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram
                    className="w-4 h-4 text-forest-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[12px] text-pewter">Instagram</span>
                    <span className="font-medium text-charcoal">@akarkreasinuswantara</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-forest-ink shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-[12px] text-pewter">Website</span>
                    <span className="font-medium text-charcoal">akarkreasinuswantara.id</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[20px] bg-pure-white p-[30px] sm:p-10 border border-moss/70">
              <h3 className="font-serif font-normal text-[28px] leading-[1.2] text-charcoal mb-2">
                Formulir Konsultasi Proyek
              </h3>
              <p className="text-[14px] text-pewter mb-7">
                Lengkapi informasi di bawah ini dan tim kami akan menanggapi rencana kebutuhan Anda.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="rounded-[20px] bg-sage-card p-[30px] text-charcoal space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-forest-ink shrink-0" aria-hidden="true" />
                    <h4 className="font-serif text-[26px] leading-tight text-charcoal">
                      Terima kasih, {form.fullName}.
                    </h4>
                  </div>
                  <p className="text-[15px] leading-[1.55] text-graphite">
                    Pesan Anda terkait kebutuhan <strong>{form.needType}</strong> telah tercatat.
                    Tim Akar Kreasi Nuswantara akan segera menghubungi Anda melalui email{' '}
                    <span className="underline">{form.email}</span> atau WhatsApp{' '}
                    <span className="tabular-nums">{form.whatsapp}</span>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          fullName: '',
                          company: '',
                          email: '',
                          whatsapp: '',
                          needType: NEED_OPTIONS[0],
                          message: '',
                        });
                      }}
                      className="inline-flex items-center justify-center rounded-[100px] bg-forest-ink text-pure-white px-6 py-2.5 text-[14px] font-medium hover:bg-[#096752] transition-colors"
                    >
                      Kirim Pesan Lainnya
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[13px] font-medium text-charcoal mb-2"
                      >
                        Nama Lengkap <span className="text-forest-ink">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({...form, fullName: e.target.value})}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full rounded-[33px] bg-pure-white border border-moss px-5 py-3 text-[15px] text-charcoal placeholder:text-pewter/70 focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-[13px] font-medium text-charcoal mb-2"
                      >
                        Nama Perusahaan atau Instansi
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({...form, company: e.target.value})}
                        placeholder="Opsional"
                        className="w-full rounded-[33px] bg-pure-white border border-moss px-5 py-3 text-[15px] text-charcoal placeholder:text-pewter/70 focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-medium text-charcoal mb-2"
                      >
                        Alamat Email <span className="text-forest-ink">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                        placeholder="nama@instansi.id"
                        className="w-full rounded-[33px] bg-pure-white border border-moss px-5 py-3 text-[15px] text-charcoal placeholder:text-pewter/70 focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-[13px] font-medium text-charcoal mb-2"
                      >
                        Nomor WhatsApp <span className="text-forest-ink">*</span>
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        required
                        value={form.whatsapp}
                        onChange={(e) => setForm({...form, whatsapp: e.target.value})}
                        placeholder="0812-3456-7890"
                        className="w-full rounded-[33px] bg-pure-white border border-moss px-5 py-3 text-[15px] text-charcoal placeholder:text-pewter/70 focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20"
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-[12px] text-red-700" role="alert">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="needType"
                      className="block text-[13px] font-medium text-charcoal mb-2"
                    >
                      Jenis Kebutuhan <span className="text-forest-ink">*</span>
                    </label>
                    <select
                      id="needType"
                      value={form.needType}
                      onChange={(e) => setForm({...form, needType: e.target.value})}
                      className="w-full rounded-[33px] bg-pure-white border border-moss px-5 py-3 text-[15px] text-charcoal focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20"
                    >
                      {NEED_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[13px] font-medium text-charcoal mb-2"
                    >
                      Pesan atau Detail Proyek <span className="text-forest-ink">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({...form, message: e.target.value})}
                      placeholder="Ceritakan kebutuhan lahan, rencana greenhouse, pembibitan, atau jadwal proyek Anda..."
                      className="w-full rounded-[24px] bg-pure-white border border-moss px-5 py-3.5 text-[15px] text-charcoal placeholder:text-pewter/70 focus:outline-none focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/20 resize-y"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-red-700" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-[100px] bg-forest-ink text-pure-white px-8 py-3.5 text-[15px] font-semibold tracking-[0.025em] whitespace-nowrap shrink-0 hover:bg-[#096752] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-ink"
                    >
                      Kirim Pesan
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
