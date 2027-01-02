
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Flower2,
} from 'lucide-react';

import { services, site } from '../data/site';
import { SEO, baseSchema } from '../seo/SEO';

export default function Services() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'उज्जैन में वैदिक पूजा सेवाएं',
    url: `${site.url}/pujas`,
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F2E9] text-[#210A12]">

      <SEO
        title="उज्जैन में वैदिक पूजा सेवाएं | पंडित सौरभ जी"
        description="उज्जैन में कालसर्प दोष, मंगल दोष, नवग्रह शांति, रुद्राभिषेक, पितृ दोष और कुंडली परामर्श सहित वैदिक पूजा सेवाओं की जानकारी।"
        path="/pujas"
        schema={{ ...baseSchema, ...schema }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#210A12] px-5 pb-24 pt-32 text-center sm:pb-32 sm:pt-40">

        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#C6A15B]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#8E3945]/20 blur-[100px]" />

        <div className="relative mx-auto max-w-4xl">

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/30 px-5 py-2">
            <Sparkles size={14} className="text-[#C6A15B]" />
            <span className="text-[10px] font-medium tracking-[0.28em] text-[#D6B477] sm:text-xs">
              उज्जैन · वैदिक परंपरा
            </span>
            <Sparkles size={14} className="text-[#C6A15B]" />
          </div>

          <p className="mb-4 text-sm tracking-[0.18em] text-[#D6B477]">
            श्रद्धा • साधना • सनातन परंपरा
          </p>

          <h1 className="text-5xl font-medium leading-[1.2] text-[#F7F2E9] sm:text-6xl md:text-7xl">
            पूजा एवं
            <br />
            <em className="font-serif font-normal text-[#C6A15B]">
              परामर्श सेवाएं
            </em>
          </h1>

          <div className="mx-auto my-8 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#C6A15B]/50" />
            <Flower2 size={20} className="text-[#C6A15B]" />
            <span className="h-px w-12 bg-[#C6A15B]/50" />
          </div>

          <p className="mx-auto max-w-2xl text-sm leading-8 text-[#F7F2E9]/65 sm:text-base">
            उज्जैन की पावन धार्मिक परंपराओं से जुड़ी विभिन्न वैदिक
            पूजाओं और आध्यात्मिक परामर्श सेवाओं की जानकारी प्राप्त करें।
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3 text-xs text-[#D6B477]/80">
            <span className="rounded-full border border-[#C6A15B]/20 px-4 py-2">
              वैदिक पूजा
            </span>
            <span className="rounded-full border border-[#C6A15B]/20 px-4 py-2">
              धार्मिक अनुष्ठान
            </span>
            <span className="rounded-full border border-[#C6A15B]/20 px-4 py-2">
              कुंडली परामर्श
            </span>
          </div>

        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent" />
      </section>

      {/* SERVICES */}
      <section className="relative px-5 py-20 sm:py-28">

        <div className="mx-auto max-w-7xl">

          {/* SECTION HEADING */}
          <div className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">

            <div>
              <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#A77B3D]">
                OUR PUJA SERVICES
              </p>

              <h2 className="text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
                हमारी प्रमुख
                <span className="font-serif italic text-[#A77B3D]">
                  {' '}पूजा सेवाएं
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#210A12]/60">
              प्रत्येक पूजा का अपना धार्मिक महत्व और पारंपरिक विधान है।
              अपनी आवश्यकता के अनुसार संबंधित पूजा के बारे में विस्तार से जानें।
            </p>

          </div>

          {/* SERVICE GRID */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <Link
                to={`/${service.slug}`}
                key={service.slug}
                className="group relative overflow-hidden rounded-sm border border-[#C6A15B]/20 bg-[#FFFCF6] transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A15B]/70 hover:shadow-[0_20px_55px_rgba(33,10,18,0.10)]"
              >

                {/* IMAGE */}
                <div className="relative aspect-[5/4] overflow-hidden bg-[#210A12]">

                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    width="640"
                    height="512"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#210A12]/85 via-[#210A12]/10 to-transparent" />

                  <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B477]/50 bg-[#210A12]/60 font-serif text-sm text-[#D6B477] backdrop-blur-sm">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="absolute bottom-5 left-5 text-[10px] tracking-[0.25em] text-[#F7F2E9]/80">
                    वैदिक पूजा एवं अनुष्ठान
                  </span>

                  <span className="absolute bottom-4 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B477]/50 bg-[#210A12]/60 text-[#D6B477] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#C6A15B] group-hover:text-[#210A12]">
                    <ArrowUpRight size={19} />
                  </span>

                </div>

                {/* CONTENT */}
                <div className="relative p-6 sm:p-7">

                  <div className="mb-4 h-px w-10 bg-[#C6A15B] transition-all duration-500 group-hover:w-20" />

                  <h3 className="mb-3 text-xl font-medium text-[#210A12] sm:text-2xl">
                    {service.name}
                  </h3>

                  <p className="min-h-[72px] text-sm leading-7 text-[#210A12]/65">
                    {service.short}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#C6A15B]/20 pt-5">

                    <span className="text-xs font-medium tracking-wider text-[#A77B3D]">
                      पूजा के बारे में जानें
                    </span>

                    <span className="text-[#A77B3D] transition-transform duration-300 group-hover:translate-x-2">
                      <ArrowRight size={19} />
                    </span>

                  </div>

                </div>

              </Link>
            ))}

          </div>

          {/* BOTTOM NOTE */}
          <div className="mt-16 border border-[#C6A15B]/30 bg-[#210A12] px-6 py-8 text-center sm:px-10">

            <Flower2 className="mx-auto mb-4 text-[#C6A15B]" size={25} />

            <h3 className="mb-3 font-serif text-2xl text-[#F7F2E9]">
              श्रद्धा से जुड़ें, परंपरा को समझें
            </h3>

            <p className="mx-auto max-w-2xl text-sm leading-7 text-[#F7F2E9]/65">
              किसी भी पूजा का चयन करने से पहले उसकी विधि, धार्मिक महत्व
              और आवश्यक तैयारियों की जानकारी अवश्य प्राप्त करें।
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
