"use client";
import { motion } from "framer-motion";

const LatestWork = () => {
  const achievements = [
    { title: "1st Place, Paper Presentation - TechXplore 2026", organization: "Dept. of CSE, SKP Engineering College", date: "2026", icon: "🥇" },
    { title: "Best Manager Award - Freshers Day Induction", organization: "HR Khans Academy", date: "Award", icon: "⭐" },
    { title: "AWS Cloud Club Technical Quiz", organization: "Certificate of Appreciation", date: "March 2026", icon: "☁️" },
    { title: "AWS Student Community Day", organization: "Certificate of Appreciation", date: "2026", icon: "☁️" },
    { title: "AI Driven Cyber Security, INCETAIBCT'26", organization: "Surya Group of Institutions, Certificate of Appreciation", date: "April 2026", icon: "📜" },
    { title: "CodeCrafters 25", organization: "Hackathon", date: "Sept 2025", icon: "🏆" },
    { title: "Nimirndhu Nil Ideation Camp", organization: "EDII-TN, TNYIEDP", date: "June 2026", icon: "💡" },
  ];

  return (
    <section>
      <div className="bg-gradient-to-br from-black via-gray-900 to-black py-16 md:py-32">
        <div className="container">
          <motion.div
            className="flex items-center justify-between gap-2 border-b border-cyan-500 pb-7 mb-9 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white">Achievements, Certifications & Hackathons</h2>
            <p className="text-xl text-cyan-400">(05)</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-cyan-500/20 shadow-2xl hover:border-cyan-400/50 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(34, 211, 238, 0.2)" }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{achievement.icon}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white text-lg font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-cyan-400 text-sm font-medium mb-1">{achievement.organization}</p>
                    <p className="text-gray-400 text-sm mb-3">{achievement.date}</p>
                  </div>
                </div>

                {/* Glowing accent */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestWork;
