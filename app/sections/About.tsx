"use client";

import { useEffect, useState, useRef } from "react";
import ScrollReveal from "../components/ScrollReveal";

interface StatProps {
  label: string;
  value: number;
  suffix?: string;
}

const StatBar = ({ label, value, suffix = "%" }: StatProps) => {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWidth(value);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-600 font-medium text-sm">{label}</span>
        <span className="text-purple-700 font-bold">
          {width}{suffix}
        </span>
      </div>
      <div className="stat-bar">
        <div
          className="stat-bar-fill"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

const About = () => {
  const stats = [
    { label: "Client Retention", value: 90 },
    { label: "Business Growth", value: 56 },
    { label: "ROI", value: 82 },
    { label: "Service Demand", value: 79 },
    { label: "Revenue Increase", value: 65 },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left side - Heading */}
          <div>
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Us
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={0.1}>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                At <span className="font-bold text-purple-700">BYTE TECH SOLUTIONS</span>, we specialize in innovative 
                digital transformation strategies that drive real results. Our team is dedicated to helping 
                traditional businesses grow and succeed in the digital landscape.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                With tailored solutions and a focus on measurable outcomes, we empower brands to connect 
                with their audience and achieve their goals in the modern marketplace.
              </p>
            </ScrollReveal>
          </div>

          {/* Right side - Stats */}
          <div className="lg:pt-4">
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {stats.map((stat) => (
                  <StatBar
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    suffix="%"
                  />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
