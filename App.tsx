import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SLIDES } from './constants';
import SlideLayout from './components/SlideLayout';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
        containerRef.current?.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable full-screen mode: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          nextSlide();
          break;
        case 'ArrowLeft':
          prevSlide();
          break;
        case 'Home':
          setCurrentSlideIndex(0);
          break;
        case 'End':
          setCurrentSlideIndex(SLIDES.length - 1);
          break;
        case 'f':
            toggleFullscreen();
            break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div 
        ref={containerRef}
        className="relative w-screen h-screen bg-[#050A14] flex items-center justify-center overflow-hidden font-sans group/app"
    >
        {/* Background Ambient Effect */}
        <div className="absolute inset-0 bg-[#050A14]">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-brand-blue/10 rounded-full blur-[150px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-brand-beige/5 rounded-full blur-[150px]" />
        </div>

        {/* Small Top Navigation Control */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 bg-[#050A14]/80 backdrop-blur-md border border-white/10 rounded-full p-1.5 shadow-xl transition-opacity hover:bg-[#050A14]">
            <button
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all disabled:opacity-20 disabled:hover:bg-transparent"
                title="Назад"
            >
                <ChevronLeft className="w-4 h-4" />
            </button>
            
            <div className="w-px h-3 bg-white/10 mx-1"></div>

            <button
                onClick={nextSlide}
                disabled={currentSlideIndex === SLIDES.length - 1}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all disabled:opacity-20 disabled:hover:bg-transparent"
                title="Вперед"
            >
                <ChevronRight className="w-4 h-4" />
            </button>
        </div>

        {/* Slide Container (Aspect Ratio 16:9) - Reduced padding to p-2 for maximum size */}
        <div className="relative z-10 w-full max-w-[1920px] aspect-video max-h-screen p-2 transition-all duration-300">
            <AnimatePresence mode="wait">
                <SlideLayout 
                    key={currentSlideIndex}
                    data={SLIDES[currentSlideIndex]} 
                    totalSlides={SLIDES.length}
                />
            </AnimatePresence>
        </div>
    </div>
  );
};

export default App;