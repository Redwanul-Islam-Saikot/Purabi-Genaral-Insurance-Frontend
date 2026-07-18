import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

interface HeroDataProps {
  sliderTagline?: string;
  mainTitle?: string;
  mainDescription?: string;
  backgroundImageFile?: string;
  ctaButtonText?: string;
  ctaRedirectLink?: string;
  watchVideoUrl?: string;
}

async function getHeroData(): Promise<HeroDataProps | null> {
  try {
    const res = await fetch('http://localhost:3000/api/hero-banner', { 
      cache: 'no-store' 
    });
    
    if (!res.ok) return null;

    const json = await res.json();
    
    // এপিআই যদি কোনো নেস্টেড অবজেক্ট (যেমন: { data: [...] } বা { result: {...} }) পাঠায়
    let rawData = json.data || json.result || json.hero || json;
    
    if (Array.isArray(rawData)) {
      rawData = rawData[0];
    }

    if (!rawData) return null;

    // ─── অ্যাডমিন প্যানেলের সম্ভাব্য সব ধরণের প্রোপার্টি নেম অটো-ম্যাপিং ───
    return {
      sliderTagline: rawData.sliderTagline || rawData.tagline || rawData.subTitle || rawData.subtitle,
      mainTitle: rawData.mainTitle || rawData.title || rawData.heading,
      mainDescription: rawData.mainDescription || rawData.description || rawData.paragraph || rawData.text,
      backgroundImageFile: rawData.backgroundImageFile || rawData.imageUrl || rawData.image || rawData.backgroundImage,
      ctaButtonText: rawData.ctaButtonText || rawData.ctaText || rawData.buttonText,
      ctaRedirectLink: rawData.ctaRedirectLink || rawData.ctaLink || rawData.buttonLink,
      watchVideoUrl: rawData.watchVideoUrl || rawData.videoUrl || rawData.videoLink
    };
  } catch (error) {
    console.error("🔴 Dynamic Mapping Fetch Error:", error);
    return null;
  }
}

export default async function HeroSection() {
  const data = await getHeroData();

  // যদি এপিআই একদমই ব্ল্যাঙ্ক থাকে বা কানেক্ট না হয়, তবেই কেবল এটি দেখাবে
  if (!data || (!data.mainTitle && !data.mainDescription)) {
    return (
      <section className="w-full min-h-[400px] bg-[#0a0f1d] flex items-center justify-center text-white">
        <div className="text-center space-y-2">
          <p className="text-sm opacity-60">No live data found in Admin Banner API.</p>
          <p className="text-xs text-red-400">Please check if 'http://localhost:3000/api/hero-banner' is active.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-[600px] sm:min-h-[700px] lg:min-h-screen flex items-center bg-[#0a0f1d] overflow-hidden">
      
      {/* ─── ব্যাকগ্রাউন্ড ইমেজ লেয়ার (Fade Out Effect) ─── */}
      <div className="absolute inset-0 z-0 flex justify-end">
        {data.backgroundImageFile && (
          <div className="relative w-full lg:w-[55%] h-full opacity-40 lg:opacity-80">
            <Image
              src={data.backgroundImageFile}
              alt={data.mainTitle || "Hero Background"}
              fill
              priority
              className="object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1d] via-[#0a0f1d]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 lg:bg-transparent z-[1]" />
      </div>

      {/* ─── কন্টেন্ট লেয়ার ─── */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 lg:px-24 w-full text-white z-10 py-20 sm:py-28">
        <div className="max-w-[95%] sm:max-w-3xl md:max-w-4xl space-y-4 sm:space-y-6 md:space-y-7">
          
          {/* ১. স্লাইডার ট্যাগলাইন */}
          {data.sliderTagline && (
            <div className="flex items-center gap-3">
              <span className="w-10 h-[1.5px] bg-neutral-400 block shrink-0" />
              <p className="text-sm sm:text-base font-medium tracking-wide text-neutral-200">
                {data.sliderTagline}
              </p>
            </div>
          )}

          {/* ২. মেইন হেডলাইন */}
          {data.mainTitle && (
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.15] sm:leading-[1.12] text-white max-w-3xl">
              {data.mainTitle}
            </h1>
          )}

          {/* ৩. প্যারাগ্রাফ ডেসক্রিপশন */}
          {data.mainDescription && (
            <p className="text-sm sm:text-base md:text-[17px] text-neutral-300 font-normal max-w-2xl sm:max-w-3xl leading-relaxed opacity-95">
              {data.mainDescription}
            </p>
          )}

          {/* ৪. বাটন গ্রুপ */}
          <div className="flex flex-row items-center gap-6 sm:gap-8 pt-4 sm:pt-6">
            
            {/* বাটন ১: CTA Button */}
            {data.ctaButtonText && (
              <a 
                href={data.ctaRedirectLink || '#'}
                className="inline-block text-center bg-[#A53A26] hover:bg-[#8e2f1e] text-white font-semibold text-xs sm:text-sm tracking-wider px-6 sm:px-8 py-3.5 rounded transition-all duration-300 uppercase shadow-lg active:scale-98"
              >
                {data.ctaButtonText}
              </a>
            )}

            {/* বাটন ২: WATCH VIDEO */}
            {data.watchVideoUrl && (
              <a 
                href={data.watchVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 font-semibold text-xs sm:text-sm tracking-wider text-white hover:text-neutral-200 transition-colors uppercase py-2 cursor-pointer"
              >
                <div className="w-11 h-11 border-2 border-white rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300 bg-black/10">
                  <Play size={14} className="fill-white text-white translate-x-[1px]" />
                </div>
                <span className="tracking-widest font-bold text-xs sm:text-sm">
                  WATCH VIDEO
                </span>
              </a>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}