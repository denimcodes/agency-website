"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const projects = [
  {
    category: "SEO Optimization",
    title: "TechCorp's Traffic Soars With SEO Optimization",
    description: "Boosted TechCorp's organic traffic by 150% through comprehensive on-page optimization, driving significant growth in search engine visibility.",
    result: "+50%",
    image: "bg-gradient-to-br from-blue-500 to-blue-700",
  },
  {
    category: "Social Media Management",
    title: "FashionWave's Engagement Soars With Creative Campaigns",
    description: "Increased FashionWave's engagement by 75% through the implementation of compelling content strategies that maximize brand awareness.",
    result: "+75%",
    image: "bg-gradient-to-br from-pink-500 to-purple-600",
  },
  {
    category: "Brand Strategy",
    title: "UrbanNest's Brand Revamp Boosts Recognition",
    description: "Revamped UrbanNest's brand identity, leading to a 50% increase in customer loyalty. The refreshed image strengthened market presence.",
    result: "+50%",
    image: "bg-gradient-to-br from-orange-500 to-red-600",
  },
];

const Work = () => {
  return (
    <section id="work" className="section-padding bg-white">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <ScrollReveal>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Our Work
              </h2>
              <p className="text-gray-600 text-lg max-w-xl">
                Our work combines creativity and data-driven strategies to deliver impactful digital marketing campaigns that drive growth.
              </p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <motion.a
              href="#work"
              className="inline-flex items-center gap-2 text-purple-700 border-2 border-purple-700 px-6 py-3 rounded-lg font-medium mt-6 md:mt-0 hover:bg-purple-700 hover:text-white transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Show More
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </ScrollReveal>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.15}>
              <motion.div
                className={`grid md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image/Placeholder */}
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className={`relative rounded-2xl overflow-hidden aspect-video ${project.image} shadow-xl`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white p-8">
                        <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-80" />
                        <p className="text-lg font-medium opacity-90">Project Case Study</p>
                      </div>
                    </div>
                    {/* Result badge */}
                    <div className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg">
                      <span className="text-gray-900 font-bold">{project.result}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <span className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                    {project.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 text-purple-700 font-medium hover:gap-4 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    View Case Study
                    <ArrowRight className="w-5 h-5" />
                  </motion.a>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
