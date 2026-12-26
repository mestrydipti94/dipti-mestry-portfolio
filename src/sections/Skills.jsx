
import { motion } from "framer-motion";

import {
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
} from "react-icons/fa";

import { VscVscode } from "react-icons/vsc";

import {
  LayoutGrid,
  Monitor,
} from "lucide-react";

import {
  SiTailwindcss,
  SiVite,
  SiFramer,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building the structure and functionality of websites.",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "React", icon: FaReact },
    ],
  },
  {
    title: "Styling & UI",
    description: "Creating responsive layouts and modern interfaces.",
    skills: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "CSS Grid & Flexbox", icon: LayoutGrid },
      { name: "Responsive Design", icon: Monitor },
    ],
  },
  {
    title: "Development Tools",
    description: "Tools I use for coding and version control.",
    skills: [
      { name: "VS Code", icon: VscVscode },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Vite", icon: SiVite },
    ],
  },
  {
    title: "Libraries & Animation",
    description: "Enhancing user experiences with interactive animations.",
    skills: [
      { name: "Framer Motion", icon: SiFramer },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-dark px-[5%] py-24 text-white"
    >
<div className="mx-auto w-full max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-accent">
            WHAT I WORK WITH
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            My <span className="text-accent">Skills.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-400">
            Technologies and tools I use to build responsive,
            interactive, and user-friendly web experiences.
          </p>
        </div>

        <div className="space-y-10">
          {skillCategories.map((category, categoryIndex) => (
            <div key={category.title}>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
               className="mb-7 text-center"
              >
                <h3 className="text-xl font-bold sm:text-2xl">
                  {category.title}
                  <span className="ml-3 text-sm font-normal text-accent">
                    0{categoryIndex + 1}
                  </span>
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {category.description}
                </p>
              </motion.div>

              <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-y-5">
                {category.skills.map((skill, index) => {
          const Icon = skill.icon;

       return (
      <motion.div
        key={skill.name}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          delay: index * 0.08,
        }}
     className={`flex items-center gap-2 px-6 ${
  index !== 0 ? "border-l border-white/20" : ""
}`}
      >
        <Icon
          size={19}
          className="text-accent transition-transform duration-300 hover:scale-125"
        />

        <span className="text-sm font-medium text-gray-300">
          {skill.name}
        </span>
      </motion.div>
    );
  })}
</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
