"use client";
import { motion } from "framer-motion";
import { getDataPath } from "@/utils/image";
import { useEffect, useState } from "react";

const WorkExperience = () => {
  const [experience, setExperience] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setExperience(data?.experienceData || []);
      } catch (error) {
        console.error("Error fetching experience:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="experience">
      <div className="border-t border-cyan-500/20 bg-gradient-to-br from-gray-900 via-black to-gray-900 py-16 md:py-32">
        <div className="container">
          <motion.div
            className="flex items-center justify-between gap-2 border-b border-cyan-500 pb-7 mb-9 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white">Experience</h2>
            <p className="text-xl text-cyan-400">( 03 )</p>
          </motion.div>

          <div className="flex flex-col gap-6">
            {experience.map((job, index) => (
              <motion.div
                key={job.role + job.company}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border border-cyan-500/20 shadow-2xl hover:border-cyan-400/50 transition-all duration-300"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-white text-xl font-semibold">{job.role}</h3>
                    <p className="text-cyan-400 font-medium">{job.company}</p>
                  </div>
                  <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm border border-cyan-500/30">
                    {job.duration}
                  </span>
                </div>
                <ul className="list-disc pl-5 flex flex-col gap-2 text-gray-300 leading-relaxed marker:text-cyan-400">
                  {job.points?.map((p: string) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
