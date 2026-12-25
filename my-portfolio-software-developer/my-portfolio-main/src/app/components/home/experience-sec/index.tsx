"use client";
import { motion } from "framer-motion";
import { getDataPath } from "@/utils/image";
import { useEffect, useState } from "react";

const ExperienceSec = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [additional, setAdditional] = useState<string[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/work-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setProjects(data?.workData || []);
        setAdditional(data?.additionalProjects || []);
      } catch (error) {
        console.error("Error fetching work data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <section id="projects">
      <div className="bg-gradient-to-br from-black via-gray-900 to-black py-16 md:py-32">
        <div className="container">
          <motion.div
            className="flex items-center justify-between gap-2 border-b border-cyan-500 pb-7 mb-9 md:mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white">Projects</h2>
            <p className="text-xl text-cyan-400">( 02 )</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className={`flex flex-col gap-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-cyan-500/20 shadow-2xl hover:border-cyan-400/50 transition-all duration-300 ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <h5 className="text-white text-xl font-semibold">{project.title}</h5>
                <div className="flex flex-wrap gap-2">
                  {project.tech?.map((t: string) => (
                    <span
                      key={t}
                      className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm border border-cyan-500/30"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="list-disc pl-5 flex flex-col gap-2 text-gray-300 leading-relaxed marker:text-cyan-400">
                  {project.points?.map((p: string) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-5 text-cyan-400 font-medium">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="underline">Live demo</a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {additional.length > 0 && (
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-cyan-400 text-xl font-semibold mr-2">Additional Projects:</h3>
              {additional.map((a) => (
                <span
                  key={a}
                  className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 px-4 py-2 rounded-full border border-cyan-500/30"
                >
                  {a}
                </span>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSec;
