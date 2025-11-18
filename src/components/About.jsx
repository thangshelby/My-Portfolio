import React from "react";
// import Tilt from "react-tilt";
import { motion } from "framer-motion";
import { Lightbulb, Briefcase, Headset } from "lucide-react";
import { styles } from "../style";
import SectionWrapper from "../hoc/SectionWrapper";
import me from "../assets/me.jpeg";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <div className="xs:w-[250px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col"
      >
        <img
          src={icon}
          alt="web-development"
          className="w-16 h-16 object-contain"
        />

        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </div>
);

const About = () => {
  return (
    <div>
      <motion.div variants={textVariant()} className="text-center">
        <p className={styles.sectionSubText}>My Intro</p>
        <h2 className={styles.sectionHeadText}>About Me</h2>
      </motion.div>

      <div className="mt-20 flex flex-col lg:flex-row gap-10 items-stretch">
        {/* Left side - Image */}
        <motion.div
          variants={fadeIn("right", "spring", 0.2, 0.75)}
          className="w-full lg:w-1/3 flex justify-center items-center"
        >
          <div className="relative w-full max-w-[400px] mx-auto flex justify-center items-center">
            <img
              src={me}
              alt="Profile"
              className="max-w-[400px]  max-h-[400px] rounded-[20px] object-cover"
            />
          </div>
        </motion.div>

        {/* Right side - Info */}
        <motion.div
          variants={fadeIn("left", "spring", 0.2, 0.75)}
          className="w-full lg:w-2/3 h-full flex flex-col justify-between"
        >
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-tertiary rounded-[20px] py-6 px-6 text-center border border-secondary/20">
              <div className=" mb-2 flex items-center justify-center ">
                <Lightbulb className="w-6 h-6 text-[#a395e9]" />
              </div>

              <h3 className="text-white text-[18px] font-bold mb-1">
                Experience
              </h3>
              <p className="text-secondary text-[14px]">2 Years Coding</p>
            </div>
            <div className="bg-tertiary rounded-[20px] py-6 px-6 text-center border border-secondary/20">
              <div className=" mb-2 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#a395e9]" />
              </div>
              <h3 className="text-white text-[18px] font-bold mb-1">
                Completed
              </h3>
              <p className="text-secondary text-[14px]">10+ Projects</p>
            </div>
            <div className="bg-tertiary rounded-[20px] py-6 px-6 text-center border border-secondary/20">
              <div className=" mb-2 flex items-center justify-center">
                <Headset className="w-6 h-6 text-[#a395e9]" />
              </div>
              <h3 className="text-white text-[18px] font-bold mb-1">Support</h3>
              <p className="text-secondary text-[14px]">Online 24/7</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-secondary text-[17px] leading-[30px] mb-8">
            Passionate Frontend Developer. I create web pages with intuitive
            UI/UX interfaces. Driven by a constant thirst for knowledge and a
            commitment to learning new technologies, I deliver high-quality
            work.
          </p>

          {/* Contact Button */}
          <a href="#contact">
            <button className="bg-[#915EFF] hover:bg-[#7a4fd8] cursor-pointer text-white font-medium py-3 px-8 rounded-[10px] transition-colors duration-200">
              Contact Me
            </button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");
