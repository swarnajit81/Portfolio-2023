import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";

const Meta = ({
  title = "Swarnajit Bhowmick | Senior Front-end Engineer",
  keywords = "Swarnajit Bhowmick, senior front-end engineer, React developer, Next.js developer, TypeScript, AI integration, web performance, GSAP, Three.js, creative coding, portfolio, India",
  imgContent = "/images/logo.png",
}) => {
  const router = useRouter();
  const description =
    "Senior front-end engineer with 6+ years of experience in React, Next.js and TypeScript, building AI features, fast interfaces and playful web experiences. Artist, footballer and gym rat on the side.";
  return (
    <Head>
      <title>{title}</title>
      <meta name="AUTHOR" content={"swarnajit.com"} />
      <meta name="copyright" content={"swarnajit.com"} />

      <meta
        name="description"
        content={description}
      />
      <meta name="keywords" content={keywords} />

      {/* <!-- for Facebook -->           */}
      <meta property="og:title" content={title} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={"https://swarnajit.com" + imgContent} />

      <meta
        property="og:url"
        content={"https://swarnajit.com" + router.asPath}
      />
      <meta property="og:description" content={description} />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=1"
      />

      {/* <!-- for Twitter -->           */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={"https://swarnajit.com" + imgContent} />
      <link
        rel="canonical"
        href={"https://swarnajit.com" + router.asPath?.split("?")[0]}
      />
    </Head>
  );
};

export default Meta;
