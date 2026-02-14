"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const CTA = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container mx-auto">
        <ScrollReveal>
          <div className="gradient-purple rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready To Launch Your Digital Marketing Project?
              </h2>
              <p className="text-purple-200 text-lg mb-10">
                Ready to launch your digital marketing project? Let us craft strategies that drive results and growth.
              </p>
              
              <motion.a
                href="#"
                className="inline-flex items-center gap-3 bg-white text-purple-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5" />
                Let&apos;s Talk
              </motion.a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTA;
