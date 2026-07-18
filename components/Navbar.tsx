'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MapPin, Mail, Phone, ChevronDown, ChevronUp, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // মোবাইল হ্যামবার্গার মেনু টগল
  const [isServicesOpen, setIsServicesOpen] = useState(false); // ডেক্সটপ সার্ভিস টগল
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false); // মোবাইল সার্ভিস অ্যাকোর্ডিয়ন টগল

  // সোশ্যাল মিডিয়া আইকনগুলোর লিস্ট
  const socialIcons = [
    { src: '/Facebook.png', alt: 'Facebook', link: '#' },
    { src: '/Twitter.png', alt: 'Twitter', link: '#' },
    { src: '/Youtube.png', alt: 'YouTube', link: '#' },
    { src: '/Instagram.png', alt: 'Instagram', link: '#' },
    { src: '/Linkedin.png', alt: 'LinkedIn', link: '#' },
  ];

  // সার্ভিসের লিস্ট
  const servicesList = [
    "Health Insurance",
    "Travel Insurance",
    "Accident Insurance",
    "Car Insurance",
    "Motorcycle Insurance",
    "Life Insurance",
    "Fire Insurance",
    "Marine Insurance",
    "Group Insurance For Employees"
  ];

  return (
    <header className="w-full relative z-50 bg-white">
      
      {/* ─── ১. TOP BAR (মোবাইলে হিডেন থাকবে, শুধু ল্যাপটপ/ডেক্সটপে দেখাবে) ─── */}
      <div className="hidden lg:flex w-full bg-purabi text-white text-[11px] md:text-xs py-3 px-6 sm:px-12 lg:px-16 justify-between items-center">
        {/* বাম পাশের ইনফো */}
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-1.5 opacity-95">
            <MapPin size={13} className="shrink-0" />
            <span>Sandhani Life Tower (2nd Floor), 34 Bangla Motor, Dhaka - 1000.</span>
          </div>
          <a href="mailto:purabiinsurance@gmail.com" className="flex items-center gap-1.5 hover:underline transition-all opacity-95">
            <Mail size={13} className="shrink-0" />
            <span>purabiinsurance@gmail.com</span>
          </a>
          <a href="tel:+8801714044146" className="flex items-center gap-1.5 hover:underline transition-all opacity-95">
            <Phone size={13} className="shrink-0" />
            <span>+880 1714-044146</span>
          </a>
        </div>
        
        {/* ডান পাশের পোর্টাল লিংক এবং সোশ্যাল আইকন */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 font-semibold tracking-wider text-[11px]">
            <a href="#" className="hover:opacity-80 transition-opacity uppercase">Client Portal</a>
            <span className="opacity-40">|</span>
            <a href="#" className="hover:opacity-80 transition-opacity uppercase">Agent Portal</a>
          </div>
          
          {/* সোশ্যাল আইকন রাউন্ডেড বক্স - ইমেজ ফুল ফিট করার জন্য অপ্টিমাইজড */}
          <div className="flex items-center gap-2">
            {socialIcons.map((icon, index) => (
              <a 
                key={index} 
                href={icon.link} 
                className="relative w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all overflow-hidden p-1"
              >
                <div className="relative w-full h-full">
                  <Image 
                    src={icon.src} 
                    alt={icon.alt} 
                    fill
                    priority
                    className="object-cover brightness-200"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ─── ২. MAIN NAVBAR (ফুল রেসপন্সিভ কন্টেইনার) ─── */}
      <nav className="w-full bg-white px-5 sm:px-10 lg:px-16 py-4 flex items-center justify-between border-b border-slate-100 relative">
        
        {/* মেইন লোগো - বক্সের উইডথ ও হাইট অনুযায়ী ফুল ফিট করার জন্য অপ্টিমাইজড */}
        <div className="relative w-44 h-11 sm:w-52 sm:h-12 md:w-56 md:h-14 cursor-pointer">
          <Image 
            src="/Mask group.png" 
            alt="Purabi General Insurance Logo" 
            fill
            priority
            className="object-contain object-left"
          />
        </div>

        {/* [ডেক্সটপ] নেভিগেশন মেনু */}
        <ul className="hidden lg:flex items-center gap-7 lg:gap-8 text-[15px] font-medium text-slate-800">
          <li className="relative py-2">
            <a href="#" className="hover:text-purabi transition-colors">Home</a>
          </li>
          <li><a href="#" className="hover:text-purabi transition-colors py-2 block">About Us</a></li>
          
          {/* Services Dropdown */}
          <li 
            className="relative py-2 cursor-pointer group"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <div className={`flex items-center gap-1 transition-colors duration-200 ${isServicesOpen ? 'text-purabi font-semibold' : 'text-slate-800'}`}>
              <span>Services</span>
              {isServicesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </div>
            {isServicesOpen && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-purabi"></span>}

            {/* গ্লাস মরফিজম ড্রপডাউন বক্স */}
            <div className={`absolute top-full left-0 mt-2 w-72 bg-[#4A3F3A]/90 backdrop-blur-md border border-white/10 shadow-2xl rounded py-2 text-white transition-all duration-200 z-50 ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
              {servicesList.map((service, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="flex items-center justify-between px-5 py-3 text-[14px] font-normal border-b border-white/5 last:border-0 hover:bg-white/10 transition-colors"
                >
                  <span>{service}</span>
                  <ArrowUpRight size={15} className="opacity-80" />
                </a>
              ))}
            </div>
          </li>

          {/* Claims Dropdown */}
          <li className="relative group cursor-pointer flex items-center gap-1 hover:text-purabi transition-colors py-2">
            <span>Claims</span>
            <ChevronDown size={16} className="text-slate-500 group-hover:text-purabi" />
            <div className="absolute top-full left-0 mt-2 w-52 bg-white border border-slate-100 shadow-xl rounded py-2 text-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <a href="#" className="block px-4 py-2.5 hover:bg-slate-50 hover:text-purabi text-sm">Submit Claim</a>
              <a href="#" className="block px-4 py-2.5 hover:bg-slate-50 hover:text-purabi text-sm">Claim Status</a>
            </div>
          </li>
          
          <li><a href="#" className="hover:text-purabi transition-colors py-2 block">Blogs</a></li>
          <li><a href="#" className="hover:text-purabi transition-colors py-2 block">Contact Us</a></li>
        </ul>

        {/* [ডেক্সটপ] Get A Quote বাটন */}
        <div className="hidden lg:block">
          <a 
            href="#quote" 
            className="bg-purabi hover:bg-purabi-dark text-white font-bold text-sm tracking-wider px-6 py-3.5 rounded flex items-center gap-2 transition-all duration-300 shadow-sm uppercase"
          >
            <span>Get A Quote</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* [মোবাইল ও ট্যাবলেট] হ্যামবার্গার আইকন বাটন */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* ─── ৩. MOBILE MENU OVERLAY (পুরোপুরি রেসপন্সিভ মোবাইল ড্রপডাউন) ─── */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl py-4 px-5 space-y-4 z-50 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
          <ul className="flex flex-col gap-3.5 text-[15px] font-medium text-slate-800">
            <li>
              <a href="#" className="hover:text-purabi block py-1.5" onClick={() => setIsOpen(false)}>Home</a>
            </li>
            <li>
              <a href="#" className="hover:text-purabi block py-1.5" onClick={() => setIsOpen(false)}>About Us</a>
            </li>
            
            {/* মোবাইল সার্ভিস অ্যাকোর্ডিয়ন */}
            <li className="border-b border-slate-50 pb-2">
              <button 
                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                className="w-full flex items-center justify-between py-1.5 text-slate-800 hover:text-purabi text-left font-medium cursor-pointer"
              >
                <span className={isMobileServicesOpen ? "text-purabi font-semibold" : ""}>Services</span>
                {isMobileServicesOpen ? <ChevronUp size={18} className="text-purabi" /> : <ChevronDown size={18} />}
              </button>
              
              {/* অ্যাকোর্ডিয়ন কন্টেন্ট */}
              <div className={`mt-2 pl-4 border-l-2 border-purabi/30 space-y-1 overflow-hidden transition-all duration-300 ${isMobileServicesOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
                {servicesList.map((service, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    className="flex items-center justify-between py-2 text-[13.5px] text-slate-600 hover:text-purabi border-b border-slate-50 last:border-0"
                    onClick={() => { setIsOpen(false); setIsMobileServicesOpen(false); }}
                  >
                    <span>{service}</span>
                    <ArrowUpRight size={14} className="opacity-60" />
                  </a>
                ))}
              </div>
            </li>

            <li>
              <a href="#" className="hover:text-purabi block py-1.5" onClick={() => setIsOpen(false)}>Claims</a>
            </li>
            <li>
              <a href="#" className="hover:text-purabi block py-1.5" onClick={() => setIsOpen(false)}>Blogs</a>
            </li>
            <li>
              <a href="#" className="hover:text-purabi block py-1.5" onClick={() => setIsOpen(false)}>Contact Us</a>
            </li>
          </ul>

          {/* মোবাইল অ্যাকশন ও পোর্টাল বাটন এবং মোবাইল সোশ্যাল আইকন */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            
            {/* মোবাইল মোডে সোশ্যাল আইকন শো করার জন্য ফিক্স */}
            <div className="flex items-center justify-center gap-3 py-1">
              {socialIcons.map((icon, index) => (
                <a 
                  key={index} 
                  href={icon.link} 
                  className="relative w-8 h-8 rounded-full bg-purabi flex items-center justify-center transition-all p-1.5"
                >
                  <div className="relative w-full h-full">
                    <Image 
                      src={icon.src} 
                      alt={icon.alt} 
                      fill
                      className="object-cover brightness-200"
                    />
                  </div>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-around text-xs font-semibold uppercase text-slate-600 px-2 py-1 bg-slate-50 rounded">
              <a href="#" onClick={() => setIsOpen(false)} className="hover:text-purabi py-1">Client Portal</a>
              <span className="text-slate-300">|</span>
              <a href="#" onClick={() => setIsOpen(false)} className="hover:text-purabi py-1">Agent Portal</a>
            </div>
            <a 
              href="#quote" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center flex items-center justify-center gap-2 bg-purabi hover:bg-purabi-dark text-white font-bold text-sm py-3.5 rounded uppercase transition-colors"
            >
              <span>Get A Quote</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}