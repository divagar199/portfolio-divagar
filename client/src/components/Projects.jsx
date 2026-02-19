import { motion } from "framer-motion";

const projects = [
    {
        title: "Video Stream",
        description: "Netflix-style platform. Real-time content delivery.",
        tech: ["React", "Node", "Mongo"],
        link: "#",
        color: "from-[#FF007F] to-[#FF5E00]", // Pink to Orange
    },
    {
        title: "Image Gallery",
        description: "High-performance gallery with masonry layout.",
        tech: ["React", "Firebase"],
        link: "#",
        color: "from-[#00E5FF] to-[#0055FF]", // Cyan to Blue
    },
    {
        title: "Admin Dash",
        description: "Data viz dashboard for user analytics.",
        tech: ["MERN", "Charts"],
        link: "#",
        color: "from-[#FFD700] to-[#FF8800]", // Gold to Orange
    },
    {
        title: "Eco API",
        description: "Robust REST API for e-commerce.",
        tech: ["Node", "Express"],
        link: "#",
        color: "from-[#00FF9F] to-[#00A859]", // Green
    }
];

const Projects = () => {
    return (
        <section id="projects" className="min-h-screen py-20 px-6 relative z-10">
            <div className="max-w-6xl w-full mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-display font-bold mb-16 text-center"
                >
                    Featured <span className="text-warning">Missions</span> 🚩
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            className="anime-card group bg-secondary rounded-2xl relative"
                        >
                            {/* Image Header with Gradient */}
                            <div className={`h-56 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                                {/* Speed lines effect */}
                                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9InB1cnBsZSIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3N2Zz4=')] opacity-20 hover:opacity-10 transition-opacity"></div>

                                <h3 className="text-4xl font-display font-bold text-white drop-shadow-md transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                                    {project.title}
                                </h3>
                            </div>

                            <div className="p-8 relative">
                                {/* Cut corner decoration */}
                                <div className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] border-t-transparent border-r-white/10"></div>

                                <p className="text-gray-300 mb-6 leading-relaxed font-medium">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="px-3 py-1 bg-primary text-xs font-bold text-white rounded border border-white/20 uppercase tracking-wider">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <a href={project.link} className="inline-block w-full text-center py-3 bg-white text-primary font-bold rounded-lg hover:bg-accent hover:text-white transition-colors uppercase tracking-widest text-sm shadow-[4px_4px_0_#000000]">
                                    Access Data
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
