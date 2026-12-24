import { ArrowRight, Star } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

export function PhilosophySection() {
  const { philosophy, media, brand } = portfolioConfig;

  return (
    <section id="philosophy" className="scroll-mt-[84px] py-20 sm:py-28 bg-[#f7f4ef] overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_minmax(0,1fr)] gap-12 lg:gap-16 items-center">
          {/* Left Crisp Framed Portrait Card */}
          <div className="flex flex-col items-center">
            <div className="relative w-[280px] sm:w-[350px] bg-white rounded-[28px] p-3.5 border border-[#141320]/10 shadow-[0_24px_54px_-16px_rgba(20,19,32,0.16)]">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-[20px] bg-[#141320]">
                <img
                  src={media.philosophyImageUrl}
                  alt={brand.displayName}
                  width={574}
                  height={768}
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Manifesto + 3-Card Stat Grid */}
          <div>
            <h2 className="text-[28px] sm:text-[38px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#141320]">
              {philosophy.headline}
            </h2>

            <div className="space-y-4 text-[16px] leading-[1.68] text-[#4b495f] mt-5">
              {philosophy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* 3-Card Stat Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
              {philosophy.stats.map((stat) => (
                <div
                  key={stat.value}
                  className={`rounded-[18px] p-5 border relative ${
                    stat.featured
                      ? 'border-[#7c3aed]/30 bg-gradient-to-b from-[#ede9fe] to-white'
                      : 'border-[#141320]/10 bg-white'
                  }`}
                >
                  {stat.featured && (
                    <Star className="w-4 h-4 text-[#7c3aed] fill-[#7c3aed] absolute top-4 right-4" />
                  )}
                  {!stat.featured && stat.value === '50+' && (
                    <ArrowRight className="w-4 h-4 text-[#7c3aed] absolute top-4 right-4" />
                  )}
                  <p className="font-display tabular-nums text-[28px] font-extrabold text-[#7c3aed] leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-[13px] text-[#4b495f] leading-snug mt-1.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
