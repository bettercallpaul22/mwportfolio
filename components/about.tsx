"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>
      <p className="mb-3">
        As an accomplished <span className="font-medium">full-stack developer</span> with 5
        years of experience, I specialize in delivering scalable, high-performance
        applications that elevate user experiences across web and mobile
        platforms. Transitioning from a certified telecommunications engineer to
        software development, I bring a unique blend of technical precision and
        problem-solving expertise to my work. Proficient in{" "}
        <span className="font-medium">JavaScript and TypeScript</span>, I excel
        in front-end development using{" "}
        <span className="font-medium">React.js</span> for dynamic, responsive
        interfaces and <span className="font-medium">React Native</span> for
        cross-platform mobile apps that deliver native-like performance on iOS
        and Android.
      </p>

      <p className="mb-3">
        On the back end, I leverage <span className="font-medium">Node.js</span>{" "}
        to build robust server-side solutions, integrating{" "}
        <span className="font-medium">Firebase</span> for real-time databases,
        authentication, and cloud functions, and{" "}
        <span className="font-medium">MongoDB</span> for efficient NoSQL data
        management. My approach emphasizes clean, modular code, adhering to best
        practices like <span className="font-medium">CI/CD pipelines</span>,{" "}
        <span className="font-medium">secure APIs</span>, and{" "}
        <span className="font-medium">MVVM architecture</span> to ensure
        reliability, testability, and scalability.
      </p>

      <p>
        With a proven track record in diverse projects—ranging from e-commerce
        platforms to logistics and real-time collaboration tools—I’m passionate
        about transforming complex challenges into intuitive, user-centric
        solutions. My telecom background fuels my ability to architect seamless,
        end-to-end systems, while my commitment to{" "}
        <span className="font-medium">
          agile methodologies
        </span> drives impactful results. I’m eager to collaborate on innovative
        projects that push the boundaries of modern technology.{" "}
        <span className="italic">Let’s build something transformative together!</span>
      </p>
    </motion.section>
  );
}
