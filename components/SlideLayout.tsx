import React from 'react';
import { SlideContent } from '../types';
import { motion } from 'framer-motion';
import { MISIS_LOGO_URL } from '../constants';

interface SlideLayoutProps {
  data: SlideContent;
  totalSlides: number;
}

const SlideLayout: React.FC<SlideLayoutProps> = ({ data, totalSlides }) => {
  const isTitleSlide = data.layout === 'title';

  return (
    <div className="w-full h-full bg-brand-beige text-brand-dark relative flex flex-col overflow-hidden rounded-[2rem] shadow-2xl border-4 border-brand-surface/50">
      
      {/* Technical Grid Background (Subtle) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#0A1628 1px, transparent 1px), linear-gradient(90deg, #0A1628 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      {/* Sidebar Signature - Adjusted position */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[38%] rotate-90 origin-center z-20 pointer-events-none opacity-[0.08] select-none">
         <span className="font-display font-bold text-4xl uppercase tracking-[0.2em] whitespace-nowrap text-brand-dark">
            Долгополов А. • Блохин П. • БТМО-25-2
         </span>
      </div>

      {/* Header - Reduced padding */}
      <header className="px-8 py-5 flex justify-between items-start z-10 flex-shrink-0">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-brand-dark rounded-full flex items-center justify-center">
                 <img 
                    src={MISIS_LOGO_URL} 
                    alt="MISIS Logo" 
                    className="h-6 w-auto object-contain brightness-0 invert"
                />
            </div>
            <div className="flex flex-col">
                <span className="font-display font-bold text-base leading-none uppercase tracking-wide">НИТУ МИСИС</span>
                <span className="text-[0.6rem] font-sans font-medium tracking-[0.2em] opacity-60 uppercase mt-0.5">Национальный проект</span>
            </div>
        </div>

        <div className="flex items-center gap-2">
             <div className="px-3 py-1 rounded-full border border-brand-dark/20 bg-white/50 backdrop-blur-sm">
                <span className="font-sans text-[0.65rem] font-bold tracking-widest">{data.id.toString().padStart(2, '0')} — {totalSlides.toString().padStart(2, '0')}</span>
             </div>
        </div>
      </header>

      {/* Main Content Area - Reduced padding to minimize scrolling */}
      <motion.main 
        className={`flex-1 px-8 pb-6 relative z-0 flex flex-col min-h-0 ${isTitleSlide ? 'justify-center' : ''}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Slide Title - Compacted */}
        <div className={`mb-4 flex-shrink-0 ${isTitleSlide ? 'w-full' : 'w-full flex flex-col items-start'}`}>
          {!isTitleSlide && (
              <div className="inline-block px-2 py-0.5 mb-2 rounded bg-brand-blue/10 text-brand-blue text-[0.55rem] font-bold tracking-[0.2em] uppercase">
                Стратегия 2036
              </div>
          )}
          
          <h1 className={`${isTitleSlide ? 'text-5xl md:text-7xl leading-[0.9] mb-4' : 'text-4xl md:text-5xl leading-[0.9]'} font-display font-bold uppercase text-brand-dark tracking-tight`}>
            {data.title}
          </h1>
          
          {data.subtitle && (
            <p className={`${isTitleSlide ? 'text-lg max-w-2xl mt-2 font-sans text-brand-dark/70' : 'text-base mt-1 text-brand-dark/60'}`}>
              {data.subtitle}
            </p>
          )}
        </div>

        {/* Content Body - Removed padding-right to maximize space */}
        <div className="flex-1 overflow-hidden relative">
            <div className="h-full overflow-y-auto custom-scrollbar pr-2">
                {data.content}
            </div>
        </div>
      </motion.main>

      {/* Decorative Corner Element */}
      <div className="absolute bottom-6 right-6 pointer-events-none opacity-50">
          <svg width="40" height="40" viewBox="0 0 60 60" fill="none">
              <path d="M0 60H60V0" stroke="#0A1628" strokeWidth="2" />
          </svg>
      </div>
    </div>
  );
};

export default SlideLayout;