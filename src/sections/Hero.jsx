
import { motion } from "framer-motion";
import SocialLinks from "../components/SocialLinks";
import Button from "../components/Button";
import heroImage from "../assets/images/hero_img.png";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050505] px-[7%] pb-10 pt-28"
    >
   <div
  className="pointer-events-none absolute left-1/2 top-18 -translate-x-1/2 select-none whitespace-nowrap
  bg-gold/20 bg-clip-text text-transparent
  text-[clamp(90px,14vw,220px)] font-black tracking-wider"
  style={{
    WebkitMaskImage:
      "linear-gradient(to bottom, black 0%, black 0%, rgba(0,0,0,0.5) 20%, transparent 75%)",
    maskImage:
      "linear-gradient(to bottom, black 0%, black 0%, rgba(0,0,0,0.5) 20%, transparent 75%)",
  }}
>
  PORTFOLIO
</div>

     <p className="absolute right-[7%] top-24 rounded-full  px-4 py-2 text-sm font-medium text-[#f6c65b] shadow-[0_0_15px_rgba(246,168,23,0.10)] backdrop-blur-md max-sm:left-[7%] max-sm:w-fit">
  <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#f6a817] shadow-[0_0_8px_rgba(246,168,23,0.7)]"></span>
  Available for opportunities
</p>

<div className="relative z-10 mx-auto grid w-full max-w-375 items-center gap-0 md:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="pt-20"
        >
          <h1 className="mb-4 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            Hi, I'm
            <br />

            <span className="bg-linear-to-r from-[#ffb900] to-[#ffe19a] bg-clip-text text-4xl text-transparent sm:text-6xl lg:text-7xl">
              Dipti Mestry
            </span>
          </h1>

          <h2 className="mb-4 text-2xl font-semibold text-white sm:text-3xl">
            Frontend Developer
          </h2>

          <p className="max-w-xl text-base leading-8 text-[#c5c5c5] sm:text-lg">
            I build responsive and user-friendly websites
            with clean code and modern design.
          </p>

          <SocialLinks />

          <div className="mt-9 flex flex-wrap gap-4">
           <Button href="#project" variant="primary" icon>
  View Work
</Button>

            <Button href="#Contact" variant="secondary">
  Let's Talk
</Button>
          </div>

          
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center justify-center md:-translate-x-12"
        >
          <img
            src={heroImage}
            alt="Developer illustration"
            className="w-full max-w-165 animate-[float_5s_ease-in-out_infinite] object-contain drop-shadow-[0_12px_25px_rgba(255,191,0,0.08)]"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
