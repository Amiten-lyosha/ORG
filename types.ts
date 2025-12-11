import { ReactNode } from 'react';

export interface SlideContent {
  id: number;
  title: string;
  subtitle?: string;
  layout: 'title' | 'standard' | 'columns';
  content: ReactNode;
}

export interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  goToSlide: (index: number) => void;
}
