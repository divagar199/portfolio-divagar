import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("Sending...");
        // API call logic remains same
    };

    return (
        <section id="contact" className="min-h-screen py-20 px-6 relative z-10 flex items-center justify-center">
            <div className="max-w-4xl w-full bg-secondary p-8 md:p-12 rounded-[2rem] border-4 border-primary shadow-[8px_8px_0_#00E5FF] relative overflow-hidden">

                {/* Background decoration */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent via-warning to-highlight"></div>

                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-display font-bold mb-8 text-center"
                >
                    Send a <span className="text-accent">Signal</span> 📡
                </motion.h2>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-accent font-bold mb-2 uppercase tracking-wider text-sm">Character Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-primary border-2 border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-warning transition-colors"
                                placeholder="Divagar"
                            />
                        </div>
                        <div>
                            <label className="block text-highlight font-bold mb-2 uppercase tracking-wider text-sm">Comms Channel</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full bg-primary border-2 border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-warning transition-colors"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-success font-bold mb-2 uppercase tracking-wider text-sm">Mission Briefing</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="5"
                            className="w-full bg-primary border-2 border-gray-700 rounded-xl p-4 text-white focus:outline-none focus:border-warning transition-colors resize-none"
                            placeholder="Describe your project..."
                        ></textarea>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-gradient-to-r from-accent to-highlight text-white font-bold py-4 rounded-xl shadow-lg border-2 border-white/20 hover:border-white transition-all uppercase tracking-widest text-xl"
                    >
                        Transmit Message
                    </motion.button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
