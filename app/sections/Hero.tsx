"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-purple-50">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <ScrollReveal delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-8">
              <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
              <span className="text-purple-700 font-medium text-sm">Digital Solutions Agency</span>
            </div>
          </ScrollReveal>

          {/* Main heading */}
          <ScrollReveal delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
              Transforming
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-900">
                Offline Businesses
              </span>
              Online
            </h1>
          </ScrollReveal>

          {/* Subheading */}
          <ScrollReveal delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              We help traditional businesses establish their digital presence, 
              reach new customers, and grow their revenue through cutting-edge 
              web development and digital marketing strategies.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#about"
                className="btn-secondary inline-flex items-center gap-2 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-5 h-5" />
                Learn More
              </motion.a>
            </div>
          </ScrollReveal>

          {/* Hero image placeholder */}
          <ScrollReveal delay={0.4} className="mt-16">
            <div className="relative">
              <motion.div
                className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-800 to-gray-900"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <div className="aspect-[16/9] flex items-center justify-center bg-gradient-to-br from-purple-900 to-purple-700">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                      <Play className="w-10 h-10 text-white ml-1" />
                    </div>
                    <p className="text-white/80 text-lg">Team collaboration showcase</p>
                  </div>
                </div>
                {/* Overlay badge */}
                <div className="absolute top-6 left-6 flex items-center gap-3 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">BT</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">We help you</p>
                    <p className="text-sm font-bold text-gray-900">GROW ONLINE</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-purple-600 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
