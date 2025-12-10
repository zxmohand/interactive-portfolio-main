import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { OpenInNew, GitHub } from "@mui/icons-material";
import { IconButton, Tabs, Tab } from "@mui/material";

const projects = [
  {
    id: 1,
    title: 'Welcome App',
    category: 'Web App',
    description: 'A beautiful welcome page with animations',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    tags: ['React', 'Tailwind'],
    color: '#6366f1',
  },  
  {
    id: 2,
    title: 'Neon Portal',
    category: 'Creative',
    description: 'Interactive neon-styled portal experience',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop',
    tags: ['Three.js', 'WebGL'],
    color: '#ec4899',
  },
  {
    id: 3,
    title: 'Mountain Explorer',
    category: 'Travel',
    description: 'Travel destination discovery platform',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
    tags: ['Next.js', 'API'],
    color: '#10b981',
  },
  {
    id: 4,
    title: 'Tech Dashboard',
    category: 'Dashboard',
    description: 'Analytics dashboard with real-time data',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    tags: ['React', 'D3.js'],
    color: '#f59e0b',
  },
];

const categories = ['All', 'Web App', 'Creative', 'Travel', 'Dashboard'];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    activeTab === 0
      ? projects
      : projects.filter((p) => p.category === categories[activeTab]);

  return (
    <section id="portfolio" className="py-24 bg-hero" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-title text-hero-foreground border-hero-foreground">
            Portfolio
          </span>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <Tabs
            value={activeTab}
            onChange={(_, newValue) => setActiveTab(newValue)}
            sx={{
              '& .MuiTab-root': {
                color: 'rgba(255,255,255,0.5)',
                fontSize: '0.75rem',
                letterSpacing: '0.1em',
                minWidth: 'auto',
                padding: '8px 16px',
              },
              '& .Mui-selected': {
                color: 'white !important',
              },
              '& .MuiTabs-indicator': {
                backgroundColor: 'white',
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat} label={cat} />
            ))}
          </Tabs>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: index * 0.1 }}
              className="portfolio-card aspect-video rounded-lg group"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                className="absolute inset-0 bg-portfolio-overlay/80 z-20 flex flex-col items-center justify-center p-6"
              >
                <motion.h3
                  initial={{ y: 20 }}
                  animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                  className="text-hero-foreground text-2xl font-bold mb-2"
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ y: 20 }}
                  animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                  transition={{ delay: 0.1 }}
                  className="text-hero-foreground/70 text-sm mb-4 text-center"
                >
                  {project.description}
                </motion.p>
                <motion.div
                  initial={{ y: 20 }}
                  animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-2 mb-4"
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs border border-hero-foreground/30 text-hero-foreground/80 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
                <motion.div
                  initial={{ y: 20 }}
                  animate={{ y: hoveredProject === project.id ? 0 : 20 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-2"
                >
                  <IconButton
                    size="small"
                    sx={{ color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}
                  >
                    <GitHub fontSize="small" />
                  </IconButton>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center text-hero-foreground/50 text-sm mt-12 italic"
        >
          And many more to come!
        </motion.p>
      </div>
    </section>
  );
};

export default PortfolioSection;
