"use client";
import { getDataPath } from "@/utils/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EducationSkills = () => {
  const [educationData, setEductionData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data/page-data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setEductionData(data?.educationData);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section>
      <div className="border-t border-cyan-500/20 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="container relative z-10">
          {/* Background Effects */}
          <div className="absolute top-10 right-10 w-24 h-24 bg-cyan-500 rounded-full blur-3xl opacity-10"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-10"></div>

          <div className="relative z-10 py-16 md:py-32">
            <motion.div
              className="flex items-center justify-between gap-2 border-b border-cyan-500 pb-7 mb-9 xl:mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-white">Education & Skills</h2>
              <p className="text-xl text-cyan-400">( 04 )</p>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-20">
              {/* Education Timeline */}
              <motion.div
                className="w-full lg:max-w-md flex flex-col gap-0 xl:gap-8"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-cyan-400 text-2xl font-semibold mb-8">Education</h3>
                {educationData?.education?.map((value: any, index: any) => {
                  return (
                    <motion.div
                      key={index}
                      className="flex items-start gap-6 relative"
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    >
                      <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-2 bg-black flex items-center justify-center border-cyan-400 shadow-lg shadow-cyan-400/50">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                      </div>
                      {index < educationData.education.length - 1 && (
                        <div className="absolute left-1.5 top-8 w-0.5 h-20 bg-gradient-to-b from-cyan-400 to-transparent"></div>
                      )}
                      <div className="flex-1 flex flex-col gap-2 bg-gradient-to-r from-gray-800/50 to-gray-900/50 p-4 rounded-lg border border-cyan-500/20">
                        <h5 className="text-white text-lg font-semibold">{value?.title}</h5>
                        <p className="text-cyan-400 text-sm font-medium">{value?.institution}</p>
                        <div className="flex flex-wrap gap-2 text-sm">
                          {value?.period && <span className="text-gray-400">{value.period}</span>}
                          {value?.score && (
                            <span className="bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/30">
                              {value.score}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                {educationData?.coursework && (
                  <div className="mt-6">
                    <h4 className="text-cyan-400 text-lg font-semibold mb-3">Relevant Coursework</h4>
                    <div className="flex flex-wrap gap-2">
                      {educationData.coursework.map((c: string) => (
                        <span key={c} className="bg-cyan-500/10 text-gray-200 px-3 py-1 rounded-full text-sm border border-cyan-500/30">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Skills Grid */}
              <motion.div
                className="w-full"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-cyan-400 text-2xl font-semibold mb-8">Technical Skills</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {educationData?.skillGroups?.map((group: { name: string; items: string[] }) => (
                    <div key={group.name} className="p-5 border border-cyan-500/20 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900">
                      <h4 className="!text-lg font-semibold mb-3">{group.name}</h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className="bg-cyan-500/10 text-gray-200 px-3 py-1 rounded-full text-sm border border-cyan-500/30">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Soft Skills */}
                <motion.div
                  className="mt-12"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-cyan-400 text-2xl font-semibold mb-6">Soft Skills</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Communication", "Analytical Thinking", "Teamwork", "Adaptability", "Quick Learning"].map((skill, index) => (
                      <motion.span
                        key={skill}
                        className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 px-4 py-2 rounded-full border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
