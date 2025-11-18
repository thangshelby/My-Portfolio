import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { styles } from "../style";
import { skills } from "../constants/constatns";
import SectionWrapper from "../hoc/SectionWrapper";
import { fadeIn, textVariant } from "../utils/motion";

const SkillCard = ({ title, skillsList, index }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.3, 0.75)}
      className="w-full sm:w-[48%] bg-tertiary rounded-[20px] p-8 shadow-card"
    >
      <h3 className="text-white text-[24px] font-bold text-center mb-8">
        {title}
      </h3>

      <div className="grid grid-cols-2 gap-6">
        {skillsList.map((skill, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#915EFF]" />
              <span className="text-white font-medium">{skill.name}</span>
            </div>
            <span className="text-secondary text-sm ml-7">{skill.level}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <div className={`${styles.paddingX} max-w-7xl mx-auto`}>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>My Abilities</p>
        <h2 className={styles.sectionHeadText}>My Experience And Tech Stack</h2>
      </motion.div>

      <div className="mt-20 flex md:flex-nowrap flex-wrap items-stretch gap-10 justify-center">
        {skills.map((category, index) => (
          <SkillCard
            key={category.title}
            title={category.title}
            skillsList={category.skills}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Experience, "experience");
