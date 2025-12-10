import { motion, Variants } from "framer-motion";
import { GitHub, LinkedIn, YouTube, Facebook } from "@mui/icons-material";
import { IconButton } from "@mui/material";

const HeroSection = () => {
  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <section className="min-h-screen bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 border border-hero-foreground/20 rounded-full" />
        <div className="absolute bottom-20 left-20 w-64 h-64 border border-hero-foreground/20 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div className="text-hero-foreground z-10">
            <motion.p
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="text-lg mb-4 text-hero-foreground/70"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-4 font-playfair"
            >
              Belal Mahmoud Fathy Mohamed
            </motion.h1>

            <motion.p
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-hero-foreground/70 mb-8"
            >
              Software Developer
            </motion.p>

            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.6 }}
              className="flex gap-4 mb-12"
            >
              {[
                { icon: <GitHub />, href: "https://github.com/Bela1mahmoud" },
                {
                  icon: <LinkedIn />,
                  href: "https://www.linkedin.com/in/belal-mahmoud-117427398/",
                },
                {
                  icon: <YouTube />,
                  href: "https://www.youtube.com/@digimaster-1122",
                },
                {
                  icon: <Facebook />,
                  href: "https://www.facebook.com/profile.php?id=61584548160028#",
                },
              ].map((social, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <IconButton
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: "white",
                      border: "1px solid rgba(255,255,255,0.3)",
                      "&:hover": {
                        backgroundColor: "white",
                        color: "black",
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                </motion.div>
              ))}
            </motion.div>

            {/* Experience Stats Section */}
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.7 }}
              className="grid grid-cols-3 gap-6 mb-12"
            >
              {[
                { number: "2+", label: "Years Experience" },
                { number: "10+", label: "Projects Completed" },
                { number: "10+", label: "Happy Clients" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.h3
                    className="text-3xl md:text-4xl font-bold text-hero-foreground mb-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {stat.number}
                  </motion.h3>
                  <p className="text-xs md:text-sm text-hero-foreground/60 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* IT Berries Section */}
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.8 }}
              className="border-t border-hero-foreground/20 pt-8"
            >
              <h3 className="text-sm font-semibold tracking-widest mb-4 text-hero-foreground/60">
                CODE & CREATIVITY
              </h3>
              <p className="text-hero-foreground/50 text-sm leading-relaxed max-w-md">
                Dedicated software developer specializing in building scalable,
                efficient applications. Transforming complex problems into
                elegant solutions through clean architecture, robust code, and
                cutting-edge technologies.
              </p>
              <motion.a
                href="#about"
                className="inline-block mt-4 text-sm text-hero-foreground/70 hover:text-hero-foreground underline underline-offset-4"
                whileHover={{ x: 5 }}
              >
                Read more →
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <motion.div
                className="absolute -top-4 -right-4 w-full h-full border-2 border-hero-foreground/30"
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
              <div className="relative bg-gradient-to-br from-gray-700 to-gray-900 aspect-[3/4] flex items-end justify-center overflow-hidden">
                <img
                  src="/1765312825730.png"
                  alt="Belal Mahmoud"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-hero via-transparent to-transparent opacity-60"
                  animate={{ opacity: [0.4, 0.6, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
              <motion.div
                className="absolute bottom-8 right-8 bg-hero-foreground text-hero px-4 py-2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <p className="text-xs font-medium">Available for work</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-hero-foreground/30 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 bg-hero-foreground/50 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
