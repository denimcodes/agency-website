"use client";

import { motion } from "framer-motion";
import ScrollReveal from "../components/ScrollReveal";

const team = [
  {
    name: "Cody Fisher",
    role: "Strategy Director",
    color: "bg-gradient-to-br from-blue-400 to-blue-600",
  },
  {
    name: "Ronald Richards",
    role: "Lead Designer",
    color: "bg-gradient-to-br from-purple-400 to-purple-600",
  },
  {
    name: "Eleanor Pena",
    role: "Marketing Manager",
    color: "bg-gradient-to-br from-pink-400 to-pink-600",
  },
  {
    name: "Darrel Steward",
    role: "Web Developer",
    color: "bg-gradient-to-br from-orange-400 to-orange-600",
  },
  {
    name: "Cameron Williamson",
    role: "SEO Specialist",
    color: "bg-gradient-to-br from-green-400 to-green-600",
  },
];

const Team = () => {
  return (
    <section id="team" className="section-padding bg-gray-50">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-12">
          <ScrollReveal>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 text-lg max-w-xl">
                Meet our team of passionate digital marketing experts, dedicated to crafting innovative solutions that fuel success.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Team Grid */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`w-full aspect-square rounded-2xl ${member.color} mb-4 overflow-hidden shadow-lg`}>
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <span className="text-4xl font-bold">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Team;
