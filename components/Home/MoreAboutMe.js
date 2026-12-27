import React from "react";

const MoreAboutMe = ({ bottomMaqueeRef, MAMSection }) => {
  const getMaqueeText = (text) => {
    const textArr = [];
    for (let i = 0; i < 50; i++) {
      textArr.push(text);
    }
    return textArr;
  };
  const bottomMaquee = (
    <div className="w-full border-t-[1px] border-t-white absolute bottom-0 ">
      <div
        ref={bottomMaqueeRef}
        className="w-full py-[1rem] flex flex-nowrap whitespace-nowrap font-montreal"
      >
        {getMaqueeText("Benefits Stack &").map((el ,i) => (
          <div key={i} className="text-[4vw] flex gap-[1vw]">
            <span className="pl-[1.5vw]">{el?.split(" ")[0]}</span>
            <span className="font font-playfair italic">
              {el?.split(" ")[1]}
            </span>
            <span className="font font-playfair italic">
              {el?.split(" ")[2]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div
      ref={MAMSection}
      className="w-full h-full relative overflow-hidden border-r-[1px] border-r-white
    "
    >
      <div className="w-[80%] relative  mx-auto h-full py-[15%] font-light flex flex-col justify-between">
        <p className="text-[1.4rem] max-w-[50rem] ">
          React, Next.js and TypeScript are my starting eleven. GSAP and Three.js come on when a page needs flair. Node.js, PostgreSQL and AWS hold the back line, and Jest, Cypress and Playwright keep the clean sheet.
        </p>
        <div className="flex flex-wrap gap-[2rem] itmes-start">
          {skills?.map((el, i) => (
            <div key={i} className="max-w-[25rem]">
              <div className="flex items-end text-royal-orange gap-[10px]">
                <span className="text-[1.2rem]">0{i + 1}.</span>
                <p className="text-[1.6rem] text-white uppercase">{el.title}</p>
              </div>
              <p className="mt-[1.5rem] text-[1.2rem] ">{el.para}</p>
            </div>
          ))}
        </div>
      </div>
      {bottomMaquee}
    </div>
  );
};

export default MoreAboutMe;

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
