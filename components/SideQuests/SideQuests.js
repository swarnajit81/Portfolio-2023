import React from "react";
import Doodle from "./Doodle";
import KeepyUppy from "./KeepyUppy";
import Barbell from "./Barbell";

const quests = [
  { title: "Artist", hint: "Draw something. Nobody is grading it.", Toy: Doodle },
  { title: "Footballer", hint: "Tap the ball. Don't let it drop.", Toy: KeepyUppy },
  { title: "Gym rat", hint: "Tap the bar for a rep. Every five adds a plate.", Toy: Barbell },
];

const SideQuests = () => {
  return (
    <div className="w-full lg:h-full lg:px-[5vw] lg:pt-[8.5rem] lg:pb-[3rem] flex flex-col gap-[2.5rem] font-montreal">
      <h2 className="text-[12vw] lg:text-[5vw] leading-[1] uppercase">
        Side <span className="font-playfair italic normal-case">quests</span>
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-[3rem] lg:gap-[2vw] lg:flex-1 lg:min-h-0">
        {quests.map(({ title, hint, Toy }) => (
          <div key={title} className="flex flex-col min-h-0">
            <h3 className="text-[1.6rem] font-[500]">{title}</h3>
            <p className="mt-[0.3rem] mb-[1rem] text-[1.1rem] font-light text-[#afafaf]">{hint}</p>
            <div className="relative h-[320px] lg:h-auto lg:flex-1 lg:min-h-0 border-[1px] border-white overflow-hidden">
              <Toy />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideQuests;
