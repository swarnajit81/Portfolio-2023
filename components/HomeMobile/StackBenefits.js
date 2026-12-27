import React from "react";
import { motion } from "framer-motion";

const StackBenefits = () => {
  return (
    <div id="stack-mobile" className="w-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="px-5   pb-[3rem] border-b-[1px] border-white text-[1.2rem] font-light"
      >
        React, Next.js and TypeScript are my starting eleven. GSAP and Three.js come on when a page needs flair. Node.js, PostgreSQL and AWS hold the back line, and Jest, Cypress and Playwright keep the clean sheet.
      </motion.div>
      <div className="flex flex-col font-light gap-[2rem] itmes-start">
        {skills?.map((el, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              delay: i * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full px-5  py-[3rem] border-[#fff]  last:border-[transparent] border-b-[1px]"
          >
            <div className="flex font-normal items-end text-royal-orange gap-[10px]">
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 + 0.2 }}
                className="text-[1rem]"
              >
                0{i + 1}.
              </motion.span>
              <p className="text-[1.2rem] font-normal text-white uppercase">
                {el.title}
              </p>
            </div>
            <p className="mt-[1.5rem] text-[1.2rem] ">{el.para}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StackBenefits;

const skills = [
  {
    title: "Interaction",
    para: "Motion should explain, guide or delight. I design animations and transitions that make a page easy to use and hard to forget.",
  },
  {
    title: "performance",
    para: "I trained for speed. Server rendering, code splitting, lazy loading and Web Workers keep pages quick, even when the documents are huge.",
  },
  {
    title: "AI features",
    para: "Streaming assistants and recommendations built on text embeddings, designed so the interface feels helpful rather than magical.",
  },
];
