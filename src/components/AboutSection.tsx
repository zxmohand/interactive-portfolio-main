import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-24 bg-background" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <motion.div variants={itemVariants} className="mb-16">
            <span className="section-title">About Me</span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Hello there! My name is Belal and I specialize in developing robust,
            scalable software solutions. As a dedicated software developer, I'm
            passionate about solving complex problems and building efficient
            applications that make a difference.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-16"
          >
            <div className="w-px h-16 bg-foreground/20" />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-muted-foreground italic mb-16"
          >
            —— WHY? ——
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12 text-left">
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-4 tracking-wide">
                ARCHITECTURE
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I design scalable system architectures that stand the test of
                time. From database schemas to API design, I ensure every
                component is well-structured, maintainable, and built for
                growth.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold mb-4 tracking-wide">
                PROBLEM SOLVING
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I tackle complex challenges with analytical thinking and
                creative solutions. Whether optimizing algorithms or debugging
                critical issues, I thrive on turning obstacles into
                opportunities for innovation.
              </p>
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="mt-16">
            <p className="text-sm text-muted-foreground mb-4">MAIN INTERESTS</p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Software Architecture",
                "Algorithm Design",
                "Backend Development",
                "Open Source",
              ].map((interest, index) => (
                <motion.span
                  key={interest}
                  className="px-4 py-2 border border-border text-sm"
                  whileHover={{
                    scale: 1.05,
                    borderColor: "hsl(var(--foreground))",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
