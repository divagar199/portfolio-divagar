import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20 px-6 relative z-10">
            <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-4 py-1 rounded-full bg-highlight/10 text-highlight font-bold mb-2 border border-highlight/50">
                        MY STORY
                    </div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                        About <span className="text-accent underline decoration-wavy decoration-warning">Me</span>
                    </h2>
                    <div className="bg-secondary/50 backdrop-blur-md p-6 rounded-3xl border-2 border-dashed border-gray-700 hover:border-accent transition-colors">
                        <p className="text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                            I am a passionate <span className="text-highlight font-bold">MERN Stack Developer</span> with a strong background in Computer Science.
                            With a unique blend of technical expertise and management experience, I build scalable, user-centric web applications.
                        </p>

                        <div className="space-y-4 mb-4">
                            <div className="flex items-center gap-4 p-3 bg-primary rounded-xl border border-gray-800">
                                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-xl">🎓</div>
                                <div>
                                    <span className="block font-bold text-white">MSc. Computer Science</span>
                                    <span className="text-sm text-gray-400">Master's Degree</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-3 bg-primary rounded-xl border border-gray-800">
                                <div className="w-10 h-10 bg-highlight rounded-full flex items-center justify-center text-xl">🏫</div>
                                <div>
                                    <span className="block font-bold text-white">BCA</span>
                                    <span className="text-sm text-gray-400">Bachelor of Computer Applications</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-muted italic border-l-4 border-warning pl-4">
                            "Leveraging years of management and customer-focused experience, I ensure that every line of code adds value to the end-user experience."
                        </p>
                    </div>
                </motion.div>

                {/* Visual/Image Side */}
                <motion.div
                    initial={{ opacity: 0, rotate: 5 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    {/* Decorative Elements */}
                    <div className="absolute -top-10 -right-10 text-9xl opacity-20 text-accent rotate-12">XP</div>

                    <div className="bg-gradient-to-br from-secondary to-primary p-8 rounded-[3rem] border-4 border-white shadow-[8px_8px_0_#FF007F] relative overflow-hidden group">
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-warning rounded-full blur-2xl opacity-50 group-hover:scale-150 transition-transform duration-500"></div>

                        <h3 className="text-3xl font-display font-bold mb-4 relative z-10 text-white">My Philosophy 💡</h3>
                        <blockquote className="text-gray-300 relative z-10 text-lg leading-loose">
                            "Technology should not just function; it should <span className="text-highlight font-bold">captivate</span>.
                            I strive to bridge the gap between complex logic and <span className="text-warning font-bold">intuitive design</span>."
                        </blockquote>

                        <div className="mt-6 flex gap-2">
                            <span className="px-3 py-1 bg-black rounded text-xs font-mono text-success">SUCCESS</span>
                            <span className="px-3 py-1 bg-black rounded text-xs font-mono text-warning">CREATIVITY</span>
                            <span className="px-3 py-1 bg-black rounded text-xs font-mono text-accent">LOGIC</span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default About;
