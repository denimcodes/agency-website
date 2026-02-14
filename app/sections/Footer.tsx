"use client";

import { motion } from "framer-motion";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const Footer = () => {
  const menuLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "About Us", href: "#about" },
  ];

  const serviceLinks = [
    { label: "Web & App Development", href: "#services" },
    { label: "Social Media Marketing", href: "#services" },
    { label: "Email Marketing", href: "#services" },
    { label: "SEO", href: "#services" },
    { label: "Creative & Content", href: "#services" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="gradient-purple pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-purple-700 font-bold text-xl">B</span>
                </div>
                <span className="text-white font-bold text-xl">BYTE TECH</span>
              </div>
              <p className="text-purple-200 text-sm leading-relaxed">
                Specialize in innovative digital marketing strategies, blending creativity and data-driven insights to elevate your brand&apos;s online presence and drive measurable growth.
              </p>
            </div>

            {/* Menu */}
            <div>
              <h4 className="text-white font-bold mb-6">MENU</h4>
              <ul className="space-y-3">
                {menuLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold mb-6">SERVICES</h4>
              <ul className="space-y-3">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-purple-200 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-white font-bold mb-6">SOCIAL MEDIA</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-white hover:text-purple-700 transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <ScrollReveal delay={0.2}>
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-purple-200 text-sm">
              © 2026 BYTE TECH. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="text-purple-200 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};

export default Footer;
