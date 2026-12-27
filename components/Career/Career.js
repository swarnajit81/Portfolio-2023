import React from "react";
import { career, academy } from "@data/career";

// Work history, told as a footballer's transfer history. Shared by desktop and mobile.
const Career = () => {
  return (
    <div className="w-full lg:h-full px-5 lg:px-[5vw] lg:pt-[8.5rem] lg:pb-[3rem] flex flex-col lg:justify-between gap-[3rem] font-montreal lg:border-r-[1px] border-r-white">
      <h2 className="text-[12vw] lg:text-[5vw] leading-[1] uppercase">
        Transfer <span className="font-playfair italic normal-case">history</span>
      </h2>

      <ol className="grid grid-cols-1 lg:grid-cols-4 list-none">
        {career.map((job) => (
          <li
            key={job.club}
            className="group border-t-[1px] border-white pt-[1.2rem] pb-[2.5rem] lg:pb-0 lg:pr-[2vw] transition-colors duration-300 hover:border-royal-orange"
          >
            <p className="text-[1rem] text-[#afafaf] tabular-nums">
              {job.from} - {job.to}
            </p>
            <h3 className="mt-[1rem] text-[1.9rem] lg:text-[2vw] leading-[1.1] font-[500] transition-colors duration-300 group-hover:text-royal-orange">
              {job.club}
            </h3>
            <p className="text-[1rem] text-[#afafaf] min-h-[1.2rem]">{job.note}</p>
            <p className="mt-[0.8rem] font-playfair italic text-[1.2rem]">
              {job.position}
            </p>
            <ul className="mt-[1.2rem] list-none flex flex-col gap-[0.6rem] font-light text-[1.1rem]">
              {job.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="flex flex-col lg:flex-row lg:items-baseline gap-[0.6rem] lg:gap-[2.5rem] text-[1rem] text-[#afafaf]">
        <p className="font-playfair italic text-[1.2rem] text-white">Youth academy</p>
        {academy.map((a) => (
          <p key={a.name}>
            {a.name}, {a.years}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Career;
