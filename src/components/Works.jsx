import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, X, CheckCircle2 } from "lucide-react";
import { Tilt } from "react-tilt";

import { styles } from "../style";
import { offerings, projects } from "../constants/constatns";
import SectionWrapper from "../hoc/SectionWrapper";
import { fadeIn, textVariant } from "../utils/motion";
import { github } from "../assets";

const ServiceCard = ({ title, index, onClick }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="w-full sm:w-[350px] bg-tertiary rounded-[20px] p-8 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105"
      onClick={onClick}
    >
      <h3 className="text-white text-[24px] font-bold mb-6">{title}</h3>

      <button className="flex items-center gap-2 text-[#915EFF] hover:text-[#7c4ddb] transition-colors">
        <span className="text-sm font-medium">See More</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

const ServiceModal = ({ service, onClose }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-[#1a1a2e] rounded-[20px] p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <h2 className="text-[#915EFF] text-[28px] font-bold mb-4">
            {service.title}
          </h2>

          <p className="text-gray-300 text-[16px] leading-[28px] mb-6">
            {service.description}
          </p>

          <div className="space-y-4">
            {service.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#915EFF] shrink-0 mt-1" />
                <span className="text-gray-300 text-[15px]">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Works = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div id="works">
      <div className={`${styles.paddingX} max-w-7xl mx-auto `}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>My Services</p>
          <h2 className={styles.sectionHeadText}>What I Offer</h2>
        </motion.div>

        <div className=" flex md:flex-nowrap flex-wrap items-stretch gap-10 justify-center">
          {offerings.map((offering, index) => (
            <ServiceCard
              key={offering.title}
              title={offering.title}
              index={index}
              onClick={() => setSelectedService(offering)}
            />
          ))}
        </div>
      </div>

      <WorksProjects />

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
};

export default SectionWrapper(Works, "works");

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  onImageClick,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      className="h-full"
    >
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl sm:w-[360px]  w-full h-full flex flex-col"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt="project_image"
            className="w-full h-full object-cover rounded-2xl cursor-pointer hover:opacity-80 transition-opacity "
            onClick={onImageClick}
          />

          <div className="absolute  right-2 top-2 flex justify-end m-3 ">
            <div
              onClick={(e) => {
                e.stopPropagation();
                window.open(source_code_link, "_blank");
              }}
              className="black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-po inter"
            >
              <img
                src={github}
                alt="source code"
                className="w-1/2 h-1/2 object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 grow">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-secondary text-[14px]">{description}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const ImageLightbox = ({ image, name, onClose }) => {
  if (!image) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative max-w-7xl max-h-[95vh] w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <img
            src={image}
            alt={name}
            className="w-full h-full object-contain rounded-lg shadow-2xl"
          />

          {name && (
            <p className="text-white text-center mt-4 text-lg font-medium">
              {name}
            </p>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const WorksProjects = () => {
  const [fullscreenImage, setFullscreenImage] = useState(null);

  return (
    <>
      <div className="w-full flex mt-20  px-16">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] max-w-5xl leading-[30px]"
        >
          Following projects showcases my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </motion.p>
      </div>

      <div className="mt-8 flex flex-wrap gap-7 items-stretch">
        {projects.map((project, index) => (
          <div className="flex" key={`project-${index}`}>
            <ProjectCard
              index={index}
              {...project}
              onImageClick={() =>
                setFullscreenImage({ image: project.image, name: project.name })
              }
            />
          </div>
        ))}
      </div>

      {fullscreenImage && (
        <ImageLightbox
          image={fullscreenImage.image}
          name={fullscreenImage.name}
          onClose={() => setFullscreenImage(null)}
        />
      )}
    </>
  );
};
