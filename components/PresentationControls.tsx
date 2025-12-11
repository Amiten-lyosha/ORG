import React from 'react';
import { NavigationProps } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PresentationControls: React.FC<NavigationProps & { toggleFullscreen: () => void }> = ({ 
  currentSlide, 
  totalSlides, 
  onNext, 
  onPrev,
  goToSlide,
  toggleFullscreen
}) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4">
      
      {/* Slide Indicators */}
      <div className="flex gap-2 bg-[#0A1628] px-4 py-2.5 rounded-full shadow-2xl border border-white/10">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === idx 
                ? 'bg-brand-blue scale-150' 
                : 'bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Main Controls */}
      <div className="flex items-center gap-6">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="w-14 h-14 rounded-full bg-brand-beige text-brand-dark flex items-center justify-center hover:bg-white hover:scale-105 transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg border-2 border-brand-dark/10"
          title="Предыдущий слайд"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="bg-[#0A1628] px-6 py-2 rounded-full border border-white/10">
             <span className="text-white text-xs font-display font-bold tracking-[0.2em]">
                НАВИГАЦИЯ
            </span>
        </div>

        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="w-14 h-14 rounded-full bg-brand-dark text-white flex items-center justify-center hover:bg-brand-blue hover:scale-105 transition-all disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg"
          title="Следующий слайд"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default PresentationControls;