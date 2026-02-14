"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Share2, 
  Mail, 
  Search, 
  PenTool, 
  Megaphone,
  ArrowRight 
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const services = [
  {
    icon: Code2,
    title: "Web & App Development",
    description: "We develop digital assets, such as website, e-commerce, and mobile apps, for your business growth.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "We help you to promote your brand on Facebook, Twitter, Instagram with best social strategies.",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "We help you to build your lists and send them newsletter regularly or simply an email blast.",
  },
  {
    icon: Search,
    title: "Search Engine Marketing",
    description: "With SEO, we can get you to the top of search results page to rank your business for targeted keywords.",
  },
  {
    icon: PenTool,
    title: "Creative & Content",
    description: "Our team develops engaging content that assists businesses in connecting with their target market.",
  },
  {
    icon: Megaphone,
    title: "Digital Advertising & PPC",
    description: "We help you to advertise your brand on Facebook Ads, Google Ads, TikTok and more PPC platforms.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding gradient-purple">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <ScrollReveal>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Our Service
              </h2>
              <p className="text-purple-200 text-lg max-w-xl">
                Our digital marketing services boost your online presence with SEO, social media, and targeted ads.
              </p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 text-white border-2 border-white/30 px-6 py-3 rounded-lg font-medium mt-6 md:mt-0 hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Discussion
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </ScrollReveal>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.title} delay={index * 0.1}>
                <motion.div
                  className="service-card group h-full"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-12 h-12 bg-purple-500/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-500/50 transition-all">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-purple-200 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Schedule Discussion
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
