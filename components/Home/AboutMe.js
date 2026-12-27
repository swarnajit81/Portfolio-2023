import React from "react";

const AboutMe = () => {
  return (
    <div className="w-full h-full border-r-[2px] border-r-white">
      <div className="w-[80%] mx-auto text-[1.4rem] h-full">
        <div className="w-full max-w-[50rem] pt-[20%]">
          <p>I&apos;ve always been an artist, an admirer of mysticism and abstract art. These days my canvas is mostly the browser: interfaces that move, respond and, on a good day, make someone stop scrolling.</p>
        </div>
        <div className="max-w-[30rem] ml-auto mt-auto flex items-end h-[60svh]">
          <p>
            I have 6+ years of experience in React, Next.js and TypeScript. Right now I&apos;m a Senior Frontend Engineer at BCI IT INC, building AI features for Verisk&apos;s insurance platform, including a streaming research assistant and filing recommendations.
            <br />
            <br />
            Off the clock I make art, play football and pick up heavy things for no practical reason. All three made me better at this job: taste, teamwork and showing up again tomorrow.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
