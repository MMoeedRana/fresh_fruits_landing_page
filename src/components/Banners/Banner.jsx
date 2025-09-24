import React, { useState } from "react";
import BannerPng from "../../assets/fruits-splash.png";
import { motion } from "framer-motion";
import { FadeLeft, FadeUp } from "../../utility/animation";

const Banner = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="bg-secondary/10">
      <div className="container grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0 py-14">
        {/* Banner Image */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            viewport={{ once: true }}
            src={BannerPng}
            alt=""
            className="w-[300px] md:max-w-[400px] h-full object-cover drop-shadow"
          />
        </div>
        {/* Brand Info */}
        <div className="flex flex-col justify-center">
          <div className="text-center md:text-left space-y-4 lg:max-w-[400px]">
            <motion.h1
              variants={FadeUp(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl lg:text-6xl font-bold uppercase"
            >
              {" "}
              Brand Info
            </motion.h1>
            <motion.p
              variants={FadeUp(0.7)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid
              suscipit expedita nemo magnam asperiores autem, dolor optio
              blanditiis unde vel minus quaerat pariatur eligendi! Quo, dolorem.
              Laboriosam atque ad illo. Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Beatae accusantium repellat quos exercitationem.
              Debitis ipsam inventore explicabo velit cumque quisquam, magni
              necessitatibus incidunt doloribus aut tenetur placeat. Ad, a sed.
            </motion.p>
            <motion.p
              variants={FadeUp(0.9)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci
              atque saepe animi possimus autem eos perferendis aspernatur a
              eaque, cupiditate minima voluptate sit? Iusto quaerat labore
              cumque inventore natus enim.
            </motion.p>

            {expanded && (
              <>
                <motion.p
                  variants={FadeLeft(0.9)}
                  initial="hidden"
                  animate="visible"
                  viewport={{ once: true }}
                >
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Dolore, neque. Ex similique dolorem quidem nihil cum ipsam
                  vero eos atque eveniet sed. Ad nam aperiam repudiandae
                  laudantium obcaecati vitae repellat sit, unde exercitationem
                  maiores corrupti tempora optio illo voluptatibus. At.
                </motion.p>
              </>
            )}

            {/* Button section */}
            <motion.div
              variants={FadeLeft(0.9)}
              initial="hidden"
              animate="visible"
              className="flex justify-center md:justify-start"
            >
              <button
                className="primary-btn"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Learn Less" : "Learn More"}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
