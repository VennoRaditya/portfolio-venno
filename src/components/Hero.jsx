import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const Hero = () => {
  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">
      
      {/* CONTENT */}
      <div
        className={`${styles.paddingX} absolute inset-0 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between`}
      >
        
        {/* LEFT SIDE */}
        <div className="flex items-start gap-5 mt-32 md:mt-0 z-10">
          
          {/* LINE */}
          <div className="flex flex-col justify-center items-center mt-2">
            <div className="w-5 h-5 rounded-full bg-[#915eff]" />
            <div className="w-1 h-40 sm:h-80 violet-gradient" />
          </div>

          {/* TEXT */}
          <div>
            <h1
              className={`${styles.heroHeadText} text-white leading-tight`}
            >
              Hi, I'm{" "}
              <span className="text-[#915eff]">
                Venno Raditya
              </span>
            </h1>

            <p
              className={`${styles.heroSubText} mt-4 text-gray-300 max-w-xl`}
            >
              I create modern web applications,
              interactive 3D experiences, and
              beautiful user interfaces using
              React & Three.js.
            </p>
          </div>
        </div>
      </div>

      {/* 3D CANVAS */}
      <ComputersCanvas />

    </section>
  );
};

export default Hero;