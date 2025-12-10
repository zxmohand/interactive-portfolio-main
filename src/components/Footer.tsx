import { motion } from "framer-motion";
import {
  GitHub,
  LinkedIn,
  YouTube,
  Facebook,
  Email,
  KeyboardArrowUp,
} from "@mui/icons-material";
import { IconButton } from "@mui/material";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: <GitHub />,
      href: "https://github.com/Bela1mahmoud",
      label: "GitHub",
    },
    {
      icon: <LinkedIn />,
      href: "https://www.linkedin.com/in/belal-mahmoud-117427398/",
      label: "LinkedIn",
    },
    {
      icon: <Facebook />,
      href: "https://www.facebook.com/profile.php?id=61584548160028#",
      label: "Facebook",
    },
    {
      icon: <YouTube />,
      href: "https://www.youtube.com/@digimaster-1122",
      label: "YouTube",
    },
    {
      icon: <Email />,
      href: "mailto:belalelmegawer11.0@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="bg-hero py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Back to Top */}
        <motion.div className="flex justify-center mb-8" whileHover={{ y: -5 }}>
          <button
            onClick={scrollToTop}
            className="flex flex-col items-center text-hero-foreground/50 hover:text-hero-foreground transition-colors"
          >
            <KeyboardArrowUp />
            <span className="text-xs tracking-widest uppercase">
              Back to top
            </span>
          </button>
        </motion.div>

        {/* Divider */}
        <div className="w-px h-8 bg-hero-foreground/20 mx-auto mb-8" />

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((social, index) => (
            <motion.div
              key={social.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, y: -3 }}
            >
              <IconButton
                href={social.href}
                aria-label={social.label}
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  "&:hover": {
                    backgroundColor: "white",
                    color: "black",
                    borderColor: "white",
                  },
                }}
              >
                {social.icon}
              </IconButton>
            </motion.div>
          ))}
        </div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-hero-foreground/50 text-sm"
        >
          © {new Date().getFullYear()} Belal Mahmoud. All rights reserved.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-hero-foreground/30 text-xs mt-2"
        >
          Developed by Mohanad Attia
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;
