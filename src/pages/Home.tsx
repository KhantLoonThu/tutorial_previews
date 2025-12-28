import React from "react";
import { motion, type Variants } from "motion/react";

const wordVariants: Variants = {
  hidden: { y: "50%", opacity: 0 },
  visible: { y: "0%", opacity: 1 },
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3, // reveal each word with delay
      delayChildren: 0, // no delay for first child
    },
  },
};

const buttonVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const text = "Khant Loon Thu's Tutorials";

function Home() {
  const words = text.split(" ");

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-screen bg-[#f8fafc] text-slate-800 space-y-16"
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5, staggerChildren: 1 }}
    >
      {/* H1 container controls word staggering */}
      <motion.h1
        className="text-lg md:text-xl lg:text-2xl font-bold"
        variants={containerVariants}
      >
        {words.map((word, index) => (
          <React.Fragment key={index}>
            <motion.span
              className="inline-block"
              variants={wordVariants}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {word}
            </motion.span>
            {index < words.length - 1 && " "}
          </React.Fragment>
        ))}
      </motion.h1>

      {/* Button appears *after* h1 finishes */}
      <motion.div
        variants={buttonVariants}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.a
          href="https://khantloonthu.vercel.app/articles"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-4 border border-[#080808] bg-[#080808] focus:outline-none focus:ring focus:ring-indigo-800 text-slate-200"
        >
          View Articles
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default Home;
