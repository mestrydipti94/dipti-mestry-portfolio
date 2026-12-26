
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/images/logo.png";

import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  Code2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import projects from "../data/projects";

const ProjectDetails = () => {
  const { projectId } = useParams();

  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-5 text-center text-white">
        <h1 className="text-4xl font-bold">
          Project Not Found
        </h1>

        <p className="mt-4 text-gray-400">
          Sorry, this project doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 rounded-full bg-accent px-7 py-3 font-semibold text-black"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#050505] px-5 py-8 text-white sm:px-[7%] sm:py-12">

      <div className="mx-auto max-w-300">

        <div className="mb-12 flex items-center justify-between">
            <img
                           src={logo}
                           alt="Dipti Mestry Logo"
                           className="h-15 w-15 object-contain"
                         />

          <Link
            to="/#project"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-gray-300 transition hover:border-accent hover:text-accent sm:px-5"
          >
            <ArrowLeft size={17} />
            <span>All Projects</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-accent sm:text-sm">
            {project.category}
          </p>

          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            {project.title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            {project.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#111]"
        >
          <img
            src={project.detailImage}
            alt={`${project.title} preview`}
            className="max-h-150 min-h-55 w-full object-cover sm:min-h-87.5"
          />
        </motion.div>

        <div className="mt-7 flex flex-wrap gap-3 sm:gap-5">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-gold sm:px-7"
          >
            Live Demo
            <ExternalLink size={17} />
          </a>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:border-accent hover:text-accent sm:px-7"
          >
            <FaGithub size={18} />
            Source Code
          </a>
        </div>

        <section className="mt-16 border-t border-white/10 pt-12 sm:mt-20">
          <div className="mb-6 flex items-center gap-3">
            <Code2 className="text-accent" size={25} />

            <h2 className="text-2xl font-bold sm:text-3xl">
              Project Overview
            </h2>
          </div>

          <p className="max-w-4xl text-sm leading-8 text-gray-400 sm:text-base">
            {project.overview}
          </p>
        </section>

        <section className="mt-16">
          <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
            Key <span className="text-accent">Features.</span>
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#111] p-5"
              >
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-accent"
                />

                <p className="text-sm leading-6 text-gray-300 sm:text-base">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-8 text-2xl font-bold sm:text-3xl">
            Technologies <span className="text-accent">Used.</span>
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm text-[#f5c76a]"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-accent/20 bg-linear-to-br from-project/60 to-[#111]/80 p-6 sm:p-10">
          <div className="mb-7 flex items-center gap-3">
            <Lightbulb className="text-accent" size={27} />

            <h2 className="text-2xl font-bold sm:text-3xl">
              What I <span className="text-accent">Learned.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {project.learning.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-sm text-gray-300 sm:text-base"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 py-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-gray-500">
              Want to explore more?
            </p>
            <h3 className="mt-1 text-xl font-bold">
              Check out my other projects.
            </h3>
          </div>

          <Link
            to="/#project"
            className="inline-flex items-center gap-2 font-semibold text-accent transition hover:text-gold"
          >
            Explore Projects
            <ArrowUpRight size={19} />
          </Link>
        </div>

      </div>
    </main>
  );
};

export default ProjectDetails;
