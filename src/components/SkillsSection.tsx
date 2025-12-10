import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = {
  usingNow: [
    { name: "Python", color: "#3776AB" },
    { name: "Django", color: "#092E20" },
    { name: "HTML5", color: "#E34F26" },
    { name: "CSS3", color: "#1572B6" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "React", color: "#61DAFB" },
    { name: "Git", color: "#F05032" },
    { name: "MySQL", color: "#4479A1" },
  ],
  learning: [
    { name: "TypeScript", color: "#3178C6" },
    { name: "Node.js", color: "#339933" },
    { name: "MongoDB", color: "#47A248" },
    { name: "Docker", color: "#2496ED" },
  ],
  otherSkills: [
    { name: "MS Office", icon: "📊" },
    { name: "Photoshop", icon: "�" },
    { name: "Teamwork", icon: "🤝" },
    { name: "Time Mgmt", icon: "⏱️" },
  ],
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section id="skills" className="py-24 bg-secondary" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-title">Skills</span>
        </motion.div>

        {/* Using Now */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <h3 className="text-sm font-semibold tracking-widest mb-8 text-muted-foreground">
            USING NOW:
          </h3>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {skills.usingNow.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0 },
                }}
                className="skill-icon bg-background rounded-lg shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold"
                  style={{
                    backgroundColor: `${skill.color}20`,
                    color: skill.color,
                  }}
                >
                  {skill.name.charAt(0)}
                </div>
                <span className="text-xs text-muted-foreground">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Learning */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <h3 className="text-sm font-semibold tracking-widest mb-8 text-muted-foreground">
            LEARNING:
          </h3>
          <div className="grid grid-cols-4 gap-6 max-w-md">
            {skills.learning.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0 },
                }}
                className="skill-icon bg-background rounded-lg shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold"
                  style={{
                    backgroundColor: `${skill.color}20`,
                    color: skill.color,
                  }}
                >
                  {skill.name.charAt(0)}
                </div>
                <span className="text-xs text-muted-foreground">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Other Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h3 className="text-sm font-semibold tracking-widest mb-8 text-muted-foreground">
            OTHER SKILLS:
          </h3>
          <div className="grid grid-cols-4 gap-6 max-w-md">
            {skills.otherSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0 },
                }}
                className="skill-icon bg-background rounded-lg shadow-sm"
              >
                <span className="text-3xl">{skill.icon}</span>
                <span className="text-xs text-muted-foreground text-center">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
