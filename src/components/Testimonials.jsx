import { memo } from 'react';
import { Quote, Star } from 'lucide-react';
import AOS from 'aos';
import { useEffect } from 'react';
import { testimonialsData } from '../data/portfolioData';

const StarRating = memo(() => (
  <div className="flex gap-1 mb-3">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className="w-4 h-4 text-yellow-400 fill-yellow-400"
      />
    ))}
  </div>
));
StarRating.displayName = 'StarRating';

const TestimonialCard = memo(({ testimonial, index }) => (
  <div
    className="relative flex flex-col gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/8 hover:border-indigo-500/30 hover:-translate-y-1 transition-all duration-300 group"
    data-aos="fade-up"
    data-aos-delay={index * 100}
    data-aos-duration="800"
  >
    {/* Glow on hover */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    {/* Quote icon */}
    <div className="relative">
      <div className="p-2 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20">
        <Quote className="w-4 h-4 text-indigo-400" />
      </div>
    </div>

    {/* Stars */}
    <StarRating />

    {/* Content */}
    <p className="relative text-gray-300 text-sm leading-relaxed flex-grow">
      "{testimonial.content}"
    </p>

    {/* Author */}
    <div className="relative flex items-center gap-3 pt-3 border-t border-white/10">
      <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br from-indigo-500 to-purple-600 flex-shrink-0">
        {testimonial.avatar}
      </div>
      <div>
        <h4 className="text-white font-semibold text-sm">{testimonial.name}</h4>
        <p className="text-indigo-400 text-xs">{testimonial.role}</p>
      </div>
    </div>
  </div>
));
TestimonialCard.displayName = 'TestimonialCard';

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ once: false, duration: 800 });
  }, []);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div
        className="flex items-center gap-3 mb-6"
        data-aos="fade-down"
        data-aos-duration="800"
      >
        <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/20">
          <Quote className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">
            O que dizem sobre mim
          </h3>
          <p className="text-gray-400 text-sm">Feedback de colegas e clientes</p>
        </div>
      </div>

      {/* Scrollable cards */}
      <div className="flex-grow overflow-y-auto pr-1 space-y-4 custom-testimonial-scroll">
        {testimonialsData.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
            index={index}
          />
        ))}
      </div>

      <style>{`
        .custom-testimonial-scroll::-webkit-scrollbar { width: 4px; }
        .custom-testimonial-scroll::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); border-radius: 4px; }
        .custom-testimonial-scroll::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.4); border-radius: 4px; }
        .custom-testimonial-scroll::-webkit-scrollbar-thumb:hover { background: rgba(99,102,241,0.6); }
      `}</style>
    </div>
  );
};

export default Testimonials;
