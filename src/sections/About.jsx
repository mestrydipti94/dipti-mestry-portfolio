
import { motion } from "framer-motion";
import { GraduationCap, Code2 } from "lucide-react";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Responsive Design",
  "Git & GitHub",
];

const About = () => {
  return (
    <section
      id="about"
      className="bg-dark px-[7%] py-24 text-white"
    >
      <div className="mx-auto grid max-w-350 items-center gap-14 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#111] shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-3 text-sm text-gray-400">
              about-me.js
            </span>
          </div>

          <div className="overflow-x-auto p-6 font-mono text-sm leading-8 sm:p-8 sm:text-base">
            <p>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-blue-300">developer</span>{" "}
              <span className="text-white">= {"{"}</span>
            </p>

            <div className="pl-6">
              <p>
                <span className="text-blue-300">name</span>:{" "}
                <span className="text-green-300">"Dipti Mestry"</span>,
              </p>
              <p>
                <span className="text-blue-300">role</span>:{" "}
                <span className="text-green-300">"Frontend Developer"</span>,
              </p>
              <p>
                <span className="text-blue-300">education</span>:{" "}
                <span className="text-green-300">"BCA Graduate"</span>,
              </p>
              <p>
                <span className="text-blue-300">skills</span>: [
              </p>

              <div className="pl-6">
                <p className="text-green-300">"HTML", "CSS",</p>
                <p className="text-green-300">"JavaScript"</p>
              </div>

              <p>],</p>
              <p>
                <span className="text-blue-300">mindset</span>:{" "}
                <span className="text-green-300">"Always Learning"</span>
              </p>
            </div>

            <p className="text-white">{"};"}</p>

            <p className="mt-4">
              <span className="text-blue-300">console</span>.
              <span className="text-yellow-300">log</span>(
              <span className="text-green-300">"Hello World!"</span>);
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-accent">
            GET TO KNOW ME
          </p>

          <h2 className="mb-7 text-4xl font-bold sm:text-5xl">
            About <span className="text-accent">Me.</span>
          </h2>

          <div className="space-y-2 text-base leading-8 text-gray-400">
            <p className="indent-18">
              Hello! I'm Dipti Mestry, a BCA graduate and an aspiring
              Frontend Developer from Maharashtra, India. I'm passionate
              about creating modern, responsive, and user-friendly websites.
              I enjoy transforming ideas into interactive web experiences
              using HTML, CSS, and JavaScript.
            </p>

            <p className="indent-18">
              I believe in learning by building. Through hands-on projects,
              I continuously improve my coding skills, explore new
              technologies, and challenge myself to solve problems.
            </p>

            <p className="indent-18">
              Currently, I'm focused on strengthening my frontend
              development skills and learning modern web technologies.
              My goal is to grow as a developer and contribute to
              real-world projects.
            </p>
          </div>

          <div className="my-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/3 p-4">
              <GraduationCap className="mt-1 text-accent" size={23} />
              <div>
                <h3 className="font-semibold text-white">Education</h3>
                <p className="mt-1 text-sm text-gray-400">
                  Bachelor of Computer Applications
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/3 p-4">
              <Code2 className="mt-1 text-accent" size={23} />
              <div>
                <h3 className="font-semibold text-white">Focus</h3>
                <p className="mt-1 text-sm text-gray-400">
                  Frontend Web Development
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm text-[#f5c76a] transition hover:bg-accent/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
