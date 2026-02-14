"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { useState } from "react";

const testimonials = [
  {
    name: "Robert Fox",
    role: "CEO, TechVentures",
    content: "The digital marketing team transformed our online presence, delivering exceptional results with their SEO and targeted ads. Highly recommend their professional approach.",
    initials: "RF",
    color: "bg-blue-500",
  },
  {
    name: "Leslie Alexander",
    role: "Marketing Director",
    content: "We&apos;ve seen incredible growth thanks to their tailored digital marketing strategies. The team&apos;s expertise in SEO and social media has been invaluable.",
    initials: "LA",
    color: "bg-purple-500",
  },
  {
    name: "Jenny Wilson",
    role: "Founder, UrbanStyle",
    content: "Byte Tech Solutions helped us establish our digital presence from scratch. Our online sales have increased by 200% since we started working with them.",
    initials: "JW",
    color: "bg-pink-500",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Client Says
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our clients&apos; feedback speaks volumes. Discover their stories of success, collaboration, and the impactful results we&apos;ve delivered together.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonial Card */}
        <ScrollReveal delay={0.2}>
          <div className="relative">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 rounded-3xl p-8 md:p-12"
            >
              <Quote className="w-12 h-12 text-purple-200 mb-6" />
              
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                &ldquo;{testimonials[currentIndex].content}&rdquo;
              </p>
              
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full ${testimonials[currentIndex].color} flex items-center justify-center text-white font-bold text-lg`}>
                  {testimonials[currentIndex].initials}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-500 text-sm">{testimonials[currentIndex].role}</p>
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <motion.button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-purple-600 hover:text-purple-600 transition-all shadow-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex ? "bg-purple-600 w-6" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>
              
              <motion.button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:border-purple-600 hover:text-purple-600 transition-all shadow-sm"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Testimonials;
