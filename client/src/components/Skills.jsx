import { motion } from "framer-motion";

const skills = [
    { name: "MongoDB", level: "Advanced", color: "#47A248", bg: "bg-green-900/20" },
    { name: "Express.js", level: "Advanced", color: "#ffffff", bg: "bg-gray-800/50" },
    { name: "React.js", level: "Expert", color: "#61DAFB", bg: "bg-blue-900/20" },
    { name: "Node.js", level: "Advanced", color: "#339933", bg: "bg-green-900/20" },
    { name: "Tailwind", level: "Expert", color: "#38B2AC", bg: "bg-teal-900/20" },
    { name: "JavaScript", level: "Expert", color: "#F7DF1E", bg: "bg-yellow-900/20" },
    { name: "Framer", level: "Intermediate", color: "#FF007F", bg: "bg-pink-900/20" },
    { name: "GitHub", level: "Advanced", color: "#F05032", bg: "bg-orange-900/20" },
];

const Skills = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0, scale: 0.8 },
        visible: { y: 0, opacity: 1, scale: 1, transition: { type: "spring" } }
    };

    return (
        <section id="skills" className="min-h-screen py-20 px-6 relative z-10">
            <div className="max-w-6xl w-full mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-display font-bold mb-16 text-center"
                >
                    Tech <span className="text-highlight">Arsenal</span> 🛠️
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, rotate: 2 }}
                            className={`relative overflow-hidden rounded-2xl border-2 border-transparent p-6 flex flex-col items-center gap-4 transition-all duration-300 group bg-secondary ${skill.bg}`}
                            style={{ boxShadow: `0 0 20px -10px ${skill.color}` }}
                        >
                            {/* Hover Border Effect */}
                            <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-2xl transition-colors"></div>

                            <div
                                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300"
                                style={{ backgroundColor: skill.color, color: skill.name === "Express.js" ? "#000" : "#fff" }}
                            >
                                {skill.name.substring(0, 1)}
                            </div>

                            <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">{skill.name}</h3>

                            {/* Anime Power Bar */}
                            <div className="w-full bg-black/50 h-3 rounded-full overflow-hidden border border-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "80%" }}
                                    transition={{ duration: 1, delay: 0.5, type: "spring" }}
                                    className="h-full relative"
                                    style={{ backgroundColor: skill.color }}
                                >
                                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse"></div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
