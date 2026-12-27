import React from "react";
import { motion } from "framer-motion";

const AboutSectionMobile = () => {
  const presonalityTraits = [
    <p key={1}>I&apos;ve always been an artist, an admirer of mysticism and abstract art. These days my canvas is mostly the browser: interfaces that move, respond and, on a good day, make someone stop scrolling.</p>,
    <p key={2}>I have 6+ years of experience in React, Next.js and TypeScript. Right now I&apos;m a Senior Frontend Engineer at BCI IT INC, building AI features for Verisk&apos;s insurance platform, including a streaming research assistant and filing recommendations.</p>,
    <p key={3}>Off the clock I make art, play football and pick up heavy things for no practical reason. All three made me better at this job: taste, teamwork and showing up again tomorrow.</p>,
  ];

  const headingWords = [
    { text: "Hey!", italic: true },
    { text: "I" },
    { text: "am" },
    { text: "Swarnajit," },
    { text: "a" },
    { text: "senior", italic: true },
    { text: "front-end" },
    { text: "engineer." },
    { text: "Currently" },
    { text: "based" },
    { text: "in", italic: true },
    { text: "the gym", strike: true },
    { text: "India." },
  ];

  return (
    <div id="about-mobile" className="w-full px-5">
      {/* Observe the heading, not the words: they start clipped, so never intersect. */}
      <motion.h2
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        className="text-[12vw] leading-[1.05]"
      >
        {headingWords.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
              transition={{
                duration: 0.8,
                delay: i * 0.05,
                ease: [0.76, 0, 0.24, 1],
              }}
              className={`inline-block mr-[0.25em] ${
                w.italic ? "font-playfair italic" : ""
              } ${w.strike ? "line-through decoration-royal-orange" : ""}`}
            >
              {w.text}
            </motion.span>
          </span>
        ))}
      </motion.h2>
      <div
        style={{ textWrap: "balance" }}
        className="flex flex-col mt-[4rem] text-[1.2rem]  font-light gap-[3rem] "
      >
        {presonalityTraits.map((html, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.8,
              delay: i * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {html}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutSectionMobile;
