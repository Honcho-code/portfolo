import React from "react";
import { ButtonPrimary, ButtonOutline } from "./Button";

const Hero = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/path-to-your-image.jpg"; // Replace with the correct image path or URL
    link.download = "your-image.jpg"; // Set the file name
    link.click();
  };
  return (
    <section id="home" className="pt-28 lg:pt-36">
      <div className="container items-center lg:grid lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-lg">
              <img
                src="./images/avatar-1.jpg"
                width={40}
                height={40}
                alt="Rapheal clinton portrait"
                className="img-cover"
              />
            </figure>
            <div className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping"></span>
              </span>
              Available for work
            </div>
          </div>
          <div className="mt-5 mb-8 lg:mb-10 border-l-2 md:border-l-4  border-red-500 pl-5">
            <h2 className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch]">
              Frontend Engineer | Co-founder & Lead Frontend Engineer, Glamlens
            </h2>
            <p className="text-lg text-zinc-400 mt-5">
              I build production web products with React, Next.js and
              TypeScript. Based in Ibadan, Nigeria, with a background in UI/UX
              product design.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <ButtonPrimary
              label="Download CV"
              icon="download"
              href="./images/rapheal-clinton-cv-software-engineer.pdf"
            />

            <ButtonOutline
              href="#about"
              label="Scroll down"
              icon="arrow_downward"
            />
          </div>
        </div>

        <div className="hidden lg:block">
          <figure className="w-full max-w-[480px] ml-auto bg-gradient-to-t from-red-600 via-25% via-red-400/40 to-65% rounded-[60px] overflow-hidden">
            <img
              src="./images/mypic.jpg"
              width={656}
              height={800}
              alt="Rapheal CLinton"
              className="w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
