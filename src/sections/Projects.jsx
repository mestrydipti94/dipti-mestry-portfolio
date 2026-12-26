
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../components/Button";

import projects from "../data/projects";


const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="group w-full"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#15100A]">

        <img
          src={project.homeImage}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <Button
  to={`/project/${project.id}`}
  variant="card"
  icon="arrow"
  className="absolute left-4 top-4"
>
  View Details
</Button>
      </div>

      <div className="mt-5">
        <h3 className="text-xl font-semibold text-white transition group-hover:text-gold">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          {project.technologies.join(" · ")}
        </p>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1, 4);

  return (
    <section
      id="project"
      className="bg-[#050505] px-[7%] py-24 text-white"
    >
      <div className="mx-auto max-w-350">

        <div className="grid items-center gap-14 md:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-xs font-medium tracking-[0.35em] text-gold">
              MY CREATIVE JOURNEY
            </p>

            <h2 className="font-serif text-5xl font-bold uppercase leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              What I've
              <br />
              Created<span className="text-gold">.</span>
            </h2>

            <div className="mt-6 h-1 w-16 rounded-full bg-linear-to-r from-gold to-[#b76b18]" />

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-400 sm:text-base">
              Every project starts with an idea. I enjoy
              transforming those ideas into meaningful web
              experiences through clean code, creative layouts,
              and interactive features. Here is a collection of
              my work and my journey in frontend development.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-gold/40 pb-2 text-xs font-medium tracking-[0.15em] text-gold transition hover:border-gold hover:text-white"
            >
              HAVE A PROJECT IN MIND? LET'S TALK
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

         {featuredProject && (
  <div className="w-full max-w-130">
    <ProjectCard
      project={featuredProject}
      index={0}
    />
  </div>
)}

        </div>

        <div className="mt-24 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">

          {otherProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index + 1}
            />
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;
