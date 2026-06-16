import assets from "../../assets/assets";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <div
      id="hero"
      className="relative z-0 flex flex-col items-center gap-20 
      py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden
     text-gray-700
     dark:text-white"
    >
      <div
        className="inline-flex items-center
       gap-2 border
       border-gray-300 p-1.5 pr-4 rounded-full"
      >
        <img src={assets.group_profile} alt="" />
        <p className="text-xs font-medium">Trusted by 10K+ people</p>
      </div>
      <h1
        className="text-4xl sm:text-5xl
       md:text-6xl xl:text-[84px] font-medium
       xl:leading-[95px] max-w-5xl flex flex-wrap justify-center gap-x-4 gap-y-2"
      >
        {"Turning imagination digital impact.".split(" ").map((word, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            className={
              word === "digital"
                ? "bg-gradient-to-r from-[#5044E5] to-[#4d8cea] bg-clip-text text-transparent"
                : ""
            }
          >
            {word}
          </motion.span>
        ))}
      </h1>
      <p className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-4/5 sm:max-w-lg pb-3">
        Creating meaningful connections and turning big ideas into interactive
        digital experiences.
      </p>
      <div className="relative">
        <img src={assets.hero_img} alt="" className="w-full max-w-6xl" />
        <img src={assets.bgImage1} alt="" className="absolute -top-40 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:hidden" />
      </div>
    </div>
  );
};

export default Hero;
