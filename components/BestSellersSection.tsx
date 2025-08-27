
import React from 'react';
import { mockTestimonials } from '../data/testimonials';
import { TestimonialCard } from './TestimonialCard';
import { useTranslation } from '../context/i18n';

export const TestimonialsSection: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section id="testimonials" className="my-16">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">{t('testimonials.title')}</h2>
      <p className="text-center text-gray-500 mb-8">{t('testimonials.subtitle')}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockTestimonials.map(testimonial => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
};
