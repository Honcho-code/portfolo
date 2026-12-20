import React from "react";

const About = () => {
  const aboutItems = [
    {
      label: "Project Completed",
      number: 25,
    },
    {
      label: "Years of experience",
      number: 5,
    },
  ];
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="bg-zinc-800/50 p-7 rounded-2xl md-p-12 reveal-up">
          <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[68ch]">
            I entered tech in 2021 as a graphics designer, moved into UI/UX
            product design, studied computer science, and specialised in
            frontend development. That path shapes how I work: I think about the
            user, the interface and the engineering together. Today I am a
            co-founder of Glamlens, a pre-launch e-commerce platform, where I
            lead frontend development and architecture decisions. I also work as
            a freelance full-stack developer, delivering client systems with
            authentication, payments, databases and real-time updates. I am
            seeking a full-time software engineering role as my primary
            commitment, with Glamlens continuing on the side.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
